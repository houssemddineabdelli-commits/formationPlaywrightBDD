import { Before, BeforeAll, Given, Then, When } from "@cucumber/cucumber";
import { APIRequestContext, APIResponse, expect, request } from "@playwright/test";
import { CompteAPI } from "../../api/compteAPI";

//declarer les variables et les objets partagées entre les steps du scénario
let apiContext: APIRequestContext;
let compteAPI: CompteAPI;
let reponse: APIResponse;
let testEmail: string;
let testPassword: string = '123456789'
let testData: {
    name: string;
    email: string;
    password: string;
    title: string;
    birth_date: string;
    birth_month: string;
    birth_year: string;
    firstname: string;
    lastname: string;
    company: string;
    address1: string;
    city: string;
    state: string;
    zipcode: string;
    country: string;
    mobile_number: string;
};

//Before: initialisation avant chaque scenario API
Before(async function () {
    apiContext = await request.newContext();
    compteAPI = new CompteAPI(apiContext);
})

Given('l\'API automation exercice est disponible', async function () {

    const reponse = await apiContext.get('https://automationexercise.com/api')
    expect(reponse.status()).toBe(200)
});

Given('un email unique est genere par ce testeur', async function () {

    testEmail = `test.${Date.now()}@gmail.com`;
    testData = {
        name: 'houssem',
        email: testEmail,
        password: testPassword,
        title: 'Mr',
        birth_date: '19',
        birth_month: 'November',
        birth_year: '1900',
        firstname: 'housssssss',
        lastname: 'houhou',
        company: 'amazone',
        address1: 'Tunis',
        city: 'Tunis',
        state: 'Tunis',
        zipcode: '2074',
        country: 'Canada',
        mobile_number: '99252522'
    }
    console.log('email géneré: ' + testEmail);

});

When('je cree un compte avec les donnees generees', async function () {
    reponse = await compteAPI.createAccount(testData);
    console.log(reponse.status())
    console.log(reponse)
});

Then('le code de reponse devrait etre {int}', async function (expectedCode: number) {
    const BODY = await compteAPI.parseReponse(reponse);
    console.log(BODY)
    expect(BODY.codeReponse).toBe(expectedCode)
});

Then('le message de reponse devrait contenir {string}', async function (expectedMessage) {
    const BODY = await compteAPI.parseReponse(reponse);
    expect(BODY.messageReponse).toContain(expectedMessage);

});

//scenario 2

When('je recupere les details du compte par email', async function () {
    reponse = await compteAPI.getUserByEmail(testEmail, testPassword);
    console.log('statut GET' + reponse.status())


});

Then('les details devraient contenir le nom de l\'utilisateur', async function () {
    const BODY = await compteAPI.parseReponse(reponse);
    //verifier que l'objet user existe dans la repone
    expect(BODY.userResponse).toBeDefined();
    //verifier que le champ name existe dans l'objet user
    expect((BODY.userResponse).name).toBeDefined();
    //verifier que 'email retourné correspond a l'email de test
    expect((BODY.userResponse).email).toContain(testEmail);
});
// scenario 3
When('je mets a jour les donns du compte avec {string}', async function (newName) {
    const UPDATEDATA = {
        ...testData,
        name: newName,
        firsname: newName
    }
    reponse = await compteAPI.updateAccount(UPDATEDATA);
    console.log(reponse.status())
});
//scnario 4
When('je supprime le compte', async function () {
    reponse =  await compteAPI.deleteAccount(testEmail,testPassword);
});

import { APIRequestContext, APIResponse } from "@playwright/test";


//URL de base de l'API
const API_BASE_URL = 'https://automationexercise.com/api';

export class CompteAPI {

    private readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    //create account : POST
    async createAccount(data: {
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

    }): Promise<APIResponse> {
        return await this.request.post(`${API_BASE_URL}/createAccount`, { form: data })
    }

    //read ; GET
    async getUserByEmail(email: string, password: string): Promise<APIResponse> {
        return await this.request.get(`${API_BASE_URL}/getUserDetailByEmail`, {
            params: {
                email, password
            }
        })
    }
    //Update : PUT

    async updateAccount(data: {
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

    }): Promise<APIResponse> {
        return await this.request.put(`${API_BASE_URL}/updateAccount`, { form: data })
    }
    //supprimer : delete
    async deleteAccount(email: string, password: string): Promise<APIResponse> {
        return await this.request.delete(`${API_BASE_URL}/deleteAccount`, {
            form: {
                email, password
            }
        })
    }

    // une methode pour parser la reponse
    async parseReponse(reponse: APIResponse): Promise<{
        codeReponse: number;
        messageReponse: string;
        userResponse: Record<string, unknown>;
    }> {
        const BODY = await reponse.json();
        //json() pour parser le body en objet javascript
        return {
            codeReponse: BODY.responseCode,
            messageReponse: BODY.message,
            userResponse: BODY.user
        }
    }





}
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml'

interface PaymentConfig {
    cardName: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
}

export interface AppConfig {
    payment: PaymentConfig;
}

//focntion de chargement
function loadConfig(): AppConfig {
    //construire le chemin vers config.yaml
    const configPath = path.resolve(__dirname, 'config.yaml');
    //lire le fichier yaml
    const fileContent = fs.readFileSync(configPath, 'utf-8');
    //parse le fichier yaml
    const yamlData = yaml.load(fileContent) as any;
    return {
        payment: yamlData.payment
    }
}

export const config = loadConfig();

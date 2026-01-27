export interface Environment {
    production: boolean;
    googleMapsApiKey: string;
    firebase?: {
        projectId: string;
        appId: string;
        storageBucket: string;
        apiKey: string;
        authDomain: string;
        messagingSenderId: string;
    };
}

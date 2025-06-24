import RoutingApiService from "./routingApi";


export interface Consultant {
    id: string;
    dn: string;
    accountId: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
}

export interface ConsultantInfo {
    consultant: Consultant;
    scheduleDates: string[];
}

// Instancie uma única vez, igual aos outros services:
const routingApi = new RoutingApiService();

/**
 * Busca todos os consultores no backend.
 * Retorna array de ConsultantInfo conforme model do backend.
 */
export const getConsultants = async (): Promise<ConsultantInfo[]> => {
    try {
        // Usa o método .get do RoutingApiService, já autenticado
        const response = await routingApi.get<ConsultantInfo[]>("/users/consultants");
        return response.data;
    } catch (error) {
        console.error("Erro ao buscar consultores:", error);
        return [];
    }
};

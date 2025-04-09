import { IHistory } from "../hooks/useHistory";
import ApiService from "../services/api";

import { MechanicalAssistanceDto } from "../dtos/mechanicalAssistanceDto";
import { ticketDto } from "../dtos/ticketDto";
import { SchedulingDto } from "../dtos/schedulingDto";

export const fetchHistory = async (page?: number, sortDirection?: string, queryChassis?: string, date?: string): Promise<IHistory[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any[]>(
            `/maintenance/history?limit=20&page=${page || 1}&sortDirection=${sortDirection || "asc"}&queryChassis=${queryChassis || ""}&date=${date || ""}`
        );
        if (response.status === 200) {
            return response.data.map(history => {
                let data;
                if(history.type === "TICKET") data = ticketDto(history.ticket);
                if(history.type === "ASSISTANCE") data = MechanicalAssistanceDto(history.assistance);

                const scheduling = history?.scheduling ? SchedulingDto(history.scheduling) : undefined;

                return { id: crypto.randomUUID(), type: history.type, date: new Date(history.date), data, scheduling };
            });
        } else {
            console.warn("Unexpected status code:", response.status);
            return [];
        }
    } catch (error) {
        console.error("Error fetching schedule list:", error);
        return [];
    }
};
import { Ticket } from "../models/ticket";
import ApiService from "../services/api";

export const fetchTickets = async (): Promise<Ticket[]> => {
  const apiService = new ApiService();
  try {
    const response = await apiService.get<any[]>(
      `/maintenance/ticket/manager-account`
    );
    if (response.status < 400) {
      return response.data;
    } else {
      console.warn("Unexpected status code:", response.status);
      return [];
    }
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return [];
  }
};

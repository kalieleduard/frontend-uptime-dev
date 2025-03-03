import { Ticket } from "../models/ticket";
import ApiService from "../services/api";

export const fetchTickets = async ({
  consultantUser,
}: {
  consultantUser: boolean;
}): Promise<Ticket[]> => {
  const apiService = new ApiService();
  try {
    const route = consultantUser ? "consultant-user" : "manager-account";
    const response = await apiService.get<any[]>(
      `/maintenance/ticket/${route}`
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

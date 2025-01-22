import ApiService from "../../services/api";

export interface IOpenTicketRequest {
    schedulingId: string;
    date: Date;
}

export const openTicket = async (request: IOpenTicketRequest): Promise<boolean> => {
    const apiService = new ApiService();
  try {
    return true;
    const response = await apiService.post<void>(
      `/maintenance/ticket`,
      {
        maintenanceScheduleId: request.schedulingId,
        ticketDate: request.date.toISOString(),
      }
    );
    if (response.status === 200) {
      return true;
    } else {
      console.warn("Unexpected status code:", response.status);
      return false;
    }
  } catch (error) {
    console.error("Error post ticket:", error);
    return false;
  }
}
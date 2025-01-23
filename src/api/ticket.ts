import { ticketDto } from "../dtos/ticketDto";
import { Ticket, TicketScreening } from "../models/ticket";
import ApiService from "../services/api";

export const fetchTickets = async (): Promise<Ticket[]> => {
  const apiService = new ApiService();
  try {
    const response = await apiService.get<any[]>("/maintenance/ticket");
    if (response.status === 200) {
      return response.data.map(ticketDto);
    } else {
      console.warn("Unexpected status code:", response.status);
      return [];
    }
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return [];
  }
}

export const openTicket = async ({ schedulingId, date }: { schedulingId: string, date: Date }): Promise<boolean> => {
  const apiService = new ApiService();
  try {
    const response = await apiService.post<void>(
      `/maintenance/ticket`,
      {
        maintenanceScheduleId: schedulingId,
        checkInDate: date.toISOString().split('T')[0],
        checkInHour: date.getHours().toString().padStart(2, '0') + ':' + date.getMinutes().toString().padStart(2, '0')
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

export const postCheckoutTicket = async ({ ticketId, date }: { ticketId: string, date: Date }): Promise<boolean> => {
  const apiService = new ApiService();
  try {
    const response = await apiService.post<void>(
      `/maintenance/ticket/${ticketId}/ticket/checkout`,
      {
        checkOutDate: date.toISOString().split('T')[0],
        checkOutHour: date.getHours().toString().padStart(2, '0') + ':' + date.getMinutes().toString().padStart(2, '0')
      }
    );
    if (response.status === 200) {
      return true;
    } else {
      console.warn("Unexpected status code:", response.status);
      return false;
    }
  } catch (error) {
    console.error("Error post checkout ticket:", error);
    return false;
  }
}

export const putScreening = async (
  {ticketId, screening}:
  {ticketId: string, screening: TicketScreening}
) => {
  const apiService = new ApiService();
  try {
    const response = await apiService.post<void>(
      `/maintenance/ticket/${ticketId}/screening`,
      {
      ...screening,
        checkInDate: screening.checkIn ? screening.checkIn.toISOString().split('T')[0] : undefined,
        checkInHour: screening.checkIn ? screening.checkIn.getHours().toString().padStart(2, '0') + ':' + screening.checkIn.getMinutes().toString().padStart(2, '0') : undefined,
        checkOutDate: screening.checkOut ? screening.checkOut.toISOString().split('T')[0] : undefined,
        checkOutHour: screening.checkOut ? screening.checkOut.getHours().toString().padStart(2, '0') + ':' + screening.checkOut.getMinutes().toString().padStart(2, '0') : undefined,
      }
    );
    if (response.status === 200) {
      return true;
    } else {
      console.warn("Unexpected status code:", response.status);
      return false;
    }
  } catch (error) {
    console.error("Error put screening:", error);
    return false;
  }
}
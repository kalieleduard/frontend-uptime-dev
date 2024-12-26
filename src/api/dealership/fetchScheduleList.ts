import { SchedulingDto } from "../../dtos/dealership/schedulingDto";
import { Scheduling } from "../../models/dealership/schedule";
import ApiService from "../../services/api";

export const fetchScheduleList = async (): Promise<any> => {
  const apiService = new ApiService();
  try {
    const response = await apiService.get<any[]>(
      `/schedules/checkups/schedules-by-account`
    );
    if (response.status === 200) {
      return response.data.map(SchedulingDto);
    } else return [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

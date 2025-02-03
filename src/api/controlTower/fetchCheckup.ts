import { CheckupDto } from "../../dtos/controlTower/checkupDto";
import { Checkup } from "../../models/controlTower/checkup";
import ApiService from "../../services/api";

export const fetchCheckup = async (
  checkupId: string
): Promise<Checkup | undefined> => {
  const apiService = new ApiService();

  try {
    const response = await apiService.get<any>(`/checkups/${checkupId}`);
    if (response.status === 200) {
      console.log("Checkup fetched", response.data);
      return CheckupDto(response.data);
    } else return undefined;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export const fetchCheckupByMetric = async (
  odometer: number,
  hourmeter: number
): Promise<Checkup | undefined> => {
  const apiService = new ApiService();

  try {
    const responseByMetric = await apiService.get<any>(
      `/checkups/metric?odometer=${odometer}&hourMeter=${hourmeter}`
    );
    return await fetchCheckup(responseByMetric.data.id);
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

import { MaintenancePart } from "../models/checkup";
import ApiService from "../services/api";

export const fetchParts = async (modelId: string, odometer: number): Promise<MaintenancePart[]> => {
    const apiService = new ApiService();

  try {
    const kmStart = odometer - 3000 < 0 ? 0 : odometer - 3000;
    const kmEnd = odometer + 3000;
    const response = await apiService.get<MaintenancePart[]>(`/maintenance/parts`, { params: { modelUuid: modelId, kmStart, kmEnd } });
    if (response.status === 200) {
      return response.data;
    } else {
      return [];
    }
  } catch (error: any) {
    console.error(error);
    return [];
  }
}
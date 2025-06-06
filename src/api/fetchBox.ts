import { BoxDto, ScheduleBoxDto } from "../dtos/boxDto";
import { Box, ScheduleBox } from "../models/box";
import ApiService from "../services/api";

export const fetchBox = async (boxId: string): Promise<Box | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/boxes/${boxId}`);
        if (response.status === 200) {
            return BoxDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const fetchBoxList = async (): Promise<Box[] | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/boxes`);
        if (response.status === 200) {
            return response.data.map(BoxDto);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const fetchScheduleBoxList = async (startDate: Date, endDate: Date): Promise<ScheduleBox[] | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/schedule-boxes?startDate=${startDate}&endDate=${endDate}`);
        if (response.status === 200) {
            return response.data.map(ScheduleBoxDto);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}
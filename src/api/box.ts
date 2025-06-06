import { BoxDto, ScheduleBoxDto } from "../dtos/boxDto";
import { Box, ScheduleBox } from "../models/box";
import ApiService from "../services/api";

export const createBox = async (box: Box): Promise<Box | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post<any>(`/boxes`, box);
        if (response.status === 200) {
            return BoxDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const updateBox = async (box: Box): Promise<Box | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.put<any>(`/boxes/${box.id}`, box);
        if (response.status === 200) {
            return BoxDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const deleteBox = async (boxId: string): Promise<boolean> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.delete<any>(`/boxes/${boxId}`);
        return response.status === 200;
    } catch (error) {
        console.error(error);
        return false;
    }
}

export const createScheduleBox = async (scheduleBox: ScheduleBox): Promise<ScheduleBox | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.post<any>(`/schedule-boxes`, scheduleBox);
        if (response.status === 200) {
            return ScheduleBoxDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const updateScheduleBox = async (scheduleBox: ScheduleBox): Promise<ScheduleBox | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.put<any>(`/schedule-boxes/${scheduleBox.id}`, scheduleBox);
        if (response.status === 200) {
            return ScheduleBoxDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const deleteScheduleBox = async (scheduleBoxId: string): Promise<boolean> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.delete<any>(`/schedule-boxes/${scheduleBoxId}`);
        return response.status === 200;
    } catch (error) {
        console.error(error);
        return false;
    }
}
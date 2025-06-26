import { ServiceBayDto, ServiceBayScheduleDto } from "../dtos/serviceBayDto";
import { ServiceBay, ServiceBaySchedule } from "../models/serviceBay";
import ApiService from "../services/api";

export const fetchServiceBay = async (serviceBayId: string): Promise<ServiceBay | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/service-bay/${serviceBayId}`);
        if (response.status === 200) {
            return ServiceBayDto(response.data);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const fetchServiceBayList = async (): Promise<ServiceBay[] | undefined> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/service-bay`);
        if (response.status === 200) {
            return response.data.map(ServiceBayDto);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const fetchServiceBayScheduleList = async (startDate: Date, endDate: Date, serviceBayIds: string[]): Promise<ServiceBaySchedule[] | undefined> => {
    const apiService = new ApiService();
    try {
        const startDateString = startDate.toISOString().split('.')[0];
        const endDateString = endDate.toISOString().split('.')[0];
        const serviceBayIdsString = serviceBayIds.join('&serviceBayIds=');
        
        const response = await apiService.get<any>(`/service-bay-schedule?startDate=${startDateString}&endDate=${endDateString}&serviceBayIds=${serviceBayIdsString}`);
        if (response.status === 200) {
            return response.data.map(ServiceBayScheduleDto);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export const fetchServiceBayScheduleByOccurrence = async (occurrenceId: string): Promise<ServiceBaySchedule | undefined> => {
    const apiService = new ApiService();
    
    
    try {
        // const response = await apiService.get<any>(`/service-bay-schedule/occurrence/${occurrenceId}`);
        // const serviceBaySchedule = response.data;
        
        const startDateString = new Date(new Date().getFullYear(), 0, 1).toISOString().split('.')[0];
        const endDateString = new Date(new Date().getFullYear(), 11, 31).toISOString().split('.')[0];
        const response = await apiService.get<any>(`/service-bay-schedule?startDate=${startDateString}&endDate=${endDateString}`);
        const serviceBaySchedule = response.data.find((schedule: any) => schedule.occurrence.uuid === occurrenceId);
        
        if (response.status === 200) {
            return ServiceBayScheduleDto(serviceBaySchedule);
        } else return undefined;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}
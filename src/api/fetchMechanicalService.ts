import ApiService from "../services/api";
import { MechanicalService, MechanicalServiceStep } from "../models/mechanicalService";
import { MechanicalServiceDto, MechanicalServiceStepDto } from "../dtos/mechanicalServiceDto";
import { mechanicalServiceMocks } from "../pages/controlTower/maintenanceMonitoring/kanban/mocks/mechanicalServiceMocks";

export const fetchMechanicalServiceList = async (lastKey?: string | null, sortDirection?: string, queryChassis?: string, date?: string, finished?: boolean): Promise<{lastKey?: string | null, items: MechanicalService[]}> => {
    return {
        lastKey: null,
        items: mechanicalServiceMocks.map((service: MechanicalService) => MechanicalServiceDto(service)),
    }
    // const apiService = new ApiService();
    // try {
    //     const response = await apiService.get<any>(`/service?limit=20&lastKey=${lastKey || ''}&sortDirection=${sortDirection || "asc"}&queryChassis=${queryChassis || ""}&date=${date || ""}&state=${finished ? 'FN': 'PD'}`);
    //     if (response.status === 200) {
    //         return {items: response.data.items.map((el: any) => MechanicalServiceDto(el)), lastKey: response.data.lastKey};
    //     } else return {lastKey: null, items: []};
    // } catch (error) {
    //     console.error(error);
    //     return {lastKey: null, items: []};
    // }
}

export const fetchMechanicalService = async (serviceId: string): Promise<MechanicalService | undefined> => {
    return mechanicalServiceMocks.find((service: MechanicalService) => service.id === serviceId);
    // const apiService = new ApiService();
    // try {
    //     const response = await apiService.get(`/service/${serviceId}`);
    //     if (response.status === 200) {
    //         return MechanicalServiceDto(response.data);
    //     } else return undefined;
    // } catch (error) {
    //     console.error(error);
    //     return undefined;
    // }
}


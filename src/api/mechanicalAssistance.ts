import { ActivationStep, MechanicalAssistance, MechanicalAssistanceActivation } from "../models/mechanicalAssistance";
import ApiService from "../services/api";
import { fetchUser } from "./fetchUser";

export const openMechanicalAssistance = async (mechanicalAssistance: MechanicalAssistance, userProfile: any): Promise<void> => {
    const apiService = new ApiService();

    let user;
    const userId = userProfile?.sub?.split(":")[1];
    if (userId) user = await fetchUser(userId);

    try {
        await apiService.post<any>(
            `/assistance`,
            {
                "assetId": mechanicalAssistance.asset?.id,
                "chassis": mechanicalAssistance.asset?.chassis,
                "scheduledBy": user?.name,
                "vehicle": {
                    "customer": mechanicalAssistance.occurrence?.customer,
                    "vehicleType": mechanicalAssistance.asset?.type,
                    "contactType": mechanicalAssistance.occurrence?.contactType,
                    "requestedCountry": mechanicalAssistance.occurrence?.requestedCountry,
                    "vehiclePlate": mechanicalAssistance.asset?.licensePlate || '-',
                    "vehicleModel": mechanicalAssistance.asset?.model,
                    "vehicleYear": mechanicalAssistance.asset?.year,
                    "odometer": mechanicalAssistance.asset?.odometer,
                    "hourMeter": mechanicalAssistance.asset?.hourmeter,
                },
                "driver": {
                    "name": mechanicalAssistance.driver?.name,
                    "cnh": mechanicalAssistance.driver?.license,
                    "email": mechanicalAssistance.driver?.email,
                    "phone": mechanicalAssistance.driver?.phone,
                },
                "occurrence": {
                    "hasBound": mechanicalAssistance.occurrence?.hasBound,
                    "origin": mechanicalAssistance.occurrence?.origin,
                    "subject": mechanicalAssistance.occurrence?.subject,
                    "mainOccurrence": mechanicalAssistance.occurrence?.mainOccurrence,
                    "customerRequest": mechanicalAssistance.occurrence?.customerRequest,
                    "dtcs": mechanicalAssistance.occurrence?.dtcs?.map((el) => ({
                        "module": el.module,
                        "dtcName": el.dtcName,
                        "fmi": el.fmi,
                    })),
                    "diagnosis": mechanicalAssistance.occurrence?.diagnosis,
                    "partsCode": mechanicalAssistance.occurrence?.partsCode,
                    "givenSolution": mechanicalAssistance.occurrence?.givenSolution,
                    "load": mechanicalAssistance.occurrence?.load,
                    "loadWeight": mechanicalAssistance.occurrence?.loadWeight,
                    "criticalLoad": mechanicalAssistance.occurrence?.criticalLoad ?? false,
                },
                "priority": mechanicalAssistance.priority,
                "dispatch": mechanicalAssistance.activation ? {
                    "dealershipId": mechanicalAssistance.activation?.dealership.id,
                    "vehicleLocation": {
                        "street": mechanicalAssistance.activation?.vehicleLocation.street,
                        "neighbourhood": mechanicalAssistance.activation?.vehicleLocation.neighbourhood,
                        "city": mechanicalAssistance.activation?.vehicleLocation.city,
                        "state": mechanicalAssistance.activation?.vehicleLocation.state,
                        "latitude": mechanicalAssistance.activation?.vehicleLocation.latitude ?? mechanicalAssistance.asset?.geoLocation?.lat,
                        "longitude": mechanicalAssistance.activation?.vehicleLocation.longitude ?? mechanicalAssistance.asset?.geoLocation?.lng,
                    },
                    "refund": {
                        "city": mechanicalAssistance.activation?.vehicleLocation.city,
                        "state": mechanicalAssistance.activation?.vehicleLocation.state,
                    }
                } : null
            },
        );
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const updateMechanicalAssistance = async (id: string, mechanicalAssistance: MechanicalAssistance): Promise<void> => {
    const apiService = new ApiService();

    try {
        await apiService.put<any>(
            `/assistance/${id}`,
            {
                "vehicle": {
                    "customer": mechanicalAssistance.occurrence?.customer,
                    "vehicleType": mechanicalAssistance.asset?.type,
                    "contactType": mechanicalAssistance.occurrence?.contactType,
                    "requestedCountry": mechanicalAssistance.occurrence?.requestedCountry,
                    "vehiclePlate": mechanicalAssistance.asset?.licensePlate || '-',
                    "vehicleModel": mechanicalAssistance.asset?.model,
                    "vehicleYear": mechanicalAssistance.asset?.year,
                    "odometer": mechanicalAssistance.asset?.odometer,
                    "hourMeter": mechanicalAssistance.asset?.hourmeter,
                },
                "driver": {
                    "name": mechanicalAssistance.driver?.name,
                    "cnh": mechanicalAssistance.driver?.license,
                    "email": mechanicalAssistance.driver?.email,
                    "phone": mechanicalAssistance.driver?.phone,
                },
                "occurrence": {
                    "hasBound": mechanicalAssistance.occurrence?.hasBound,
                    "origin": mechanicalAssistance.occurrence?.origin,
                    "subject": mechanicalAssistance.occurrence?.subject,
                    "mainOccurrence": mechanicalAssistance.occurrence?.mainOccurrence,
                    "customerRequest": mechanicalAssistance.occurrence?.customerRequest,
                    "dtcs": mechanicalAssistance.occurrence?.dtcs?.map((el) => ({
                        "module": el.module,
                        "dtcName": el.dtcName,
                        "fmi": el.fmi,
                    })),
                    "diagnosis": mechanicalAssistance.occurrence?.diagnosis,
                    "partsCode": mechanicalAssistance.occurrence?.partsCode,
                    "givenSolution": mechanicalAssistance.occurrence?.givenSolution,
                    "load": mechanicalAssistance.occurrence?.load,
                    "loadWeight": mechanicalAssistance.occurrence?.loadWeight,
                    "criticalLoad": mechanicalAssistance.occurrence?.criticalLoad ?? false,
                },
                "priority": mechanicalAssistance.priority,
            },
        );
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const updateMechanicalAssistanceActivation = async (
    mechanicalAssistanceId: string,
    mechanicalAssistanceActivation: MechanicalAssistanceActivation
): Promise<void> => {
    const apiService = new ApiService();

    try {
        await apiService.put<any>(`/assistance/${mechanicalAssistanceId}/activation`, mechanicalAssistanceActivation);
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const addMechanicalAssistanceActivationStep = async (mechanicalAssistanceId: string, step: ActivationStep, index: number): Promise<string> => {
    const apiService = new ApiService();

    try {
        const response = await apiService.post<any>(
            `/assistance/${mechanicalAssistanceId}/dispatch/create-step`,
            {
                name: step.step,
                updateAt: step.date?.toISOString().split("T")[0],
                done: step.done,
                assignedTo: step.responsible,
                indexAt: index,
            }
        )
        return response.data.id;
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const updateMechanicalAssistanceActivationStep = async (mechanicalAssistanceId: string, step: ActivationStep, index: number) => {
    const apiService = new ApiService();

    try {
        const updatedDate = new Date(step.date!);
        updatedDate.setHours(updatedDate.getHours() - 3);

        await apiService.put<any>(
            `/assistance/${mechanicalAssistanceId}/dispatch/${step.id}`,
            {
                name: step.step,
                updateAt: updatedDate.toISOString(),
                done: step.done,
                assignedTo: step.responsible,
                index
            }
        )
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const deleteMechanicalAssistanceActivationStep = async (mechanicalAssistanceId: string, step: ActivationStep) => {
    const apiService = new ApiService();

    try {
        await apiService.delete<any>(`/assistance/${mechanicalAssistanceId}/dispatch/${step.id}`)
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}

export const finishAssistance = async (id: string) => {
    const apiService = new ApiService();

    try {
        await apiService.post<any>(`/assistance/${id}/finished`, {});
    } catch (error: any) {
        throw new Error(error.response?.data?.message ?? 'Verifique os dados e tente novamente');
    }
}
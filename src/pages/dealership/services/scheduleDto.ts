import { DaySchedule } from "../models/schedule";
import { assetDto } from "./assetDto";
import { dealershipDto } from "./dealershipDto";
import { driverDto } from "./driverDto";

export const dayScheduleDto = (data: any): DaySchedule => {
    return {
        date: new Date(data.date),
        schedulings: data.schedulings.map((scheduling: any) => ({
            type: scheduling.type,
            asset: assetDto(scheduling.asset),
            driver: driverDto(scheduling.driver),
            itens: scheduling.itens,
            observation: scheduling.observation,
            consultant: scheduling.consultant,
            dealership: dealershipDto(scheduling.dealership),
            scheduleTime: new Date(scheduling.scheduleTime),
            description: scheduling.description
        }))
    };
}
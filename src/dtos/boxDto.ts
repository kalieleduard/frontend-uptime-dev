import { Box, ScheduleBox } from "../models/box";
import { OccurrenceDto } from "./occurrenceDto";

export const BoxDto = (data: any): Box => {
  return {
    id: data.id,
    name: data.name,
  };
};

export const ScheduleBoxDto = (data: any): ScheduleBox => {
  return {
    id: data.id,
    occurrence: OccurrenceDto(data.occurrence),
    box: BoxDto(data.box),
    startDate: data.startDate ? new Date(data.startDate) : undefined,
    startHour: data.startHour ? new Date(data.startHour) : undefined,
    endDate: data.endDate ? new Date(data.endDate) : undefined,
    endHour: data.endHour ? new Date(data.endHour) : undefined,
  };
};
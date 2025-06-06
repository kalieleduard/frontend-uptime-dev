import { Occurrence } from "./occurrence";

export interface ServiceBay {
    id?: string;
    name?: string;
}

export interface ServiceBaySchedule {
  id?: string;
  occurrence?: Occurrence;
  serviceBay?: ServiceBay;
  startDate?: Date;
  startHour?: Date;
  endDate?: Date;
  endHour?: Date;
}
import { Occurrence } from "./occurrence";

export interface Box {
    id?: string;
    name?: string;
}

export interface ScheduleBox {
  id?: string;
  occurrence?: Occurrence;
  box?: Box;
  startDate?: Date;
  startHour?: Date;
  endDate?: Date;
  endHour?: Date;
}
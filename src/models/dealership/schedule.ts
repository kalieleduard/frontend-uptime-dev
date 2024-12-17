import { SchedulingType } from "../../enums/dealership/taskType";
import { Asset } from "./asset";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface Scheduling {
	type: SchedulingType;
	description: string;
	shortDescription: string;
	asset: Asset;
	driver: Driver;
	scheduleTime: Date;
	services: string[];
	itens: string[];
	observation: string;
	consultant: string;
	dealership: Dealership;
	totalPrice: string;
}

export interface DaySchedule {
	date: Date;
	schedulings: Scheduling[];
}

export interface WeekSchedule {
	firstWeekDay: Date;
	lastWeekDay: Date;
	days: DaySchedule[];
}
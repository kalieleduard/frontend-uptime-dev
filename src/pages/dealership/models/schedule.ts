import { TaskType } from "../enums/taskType";
import { Asset } from "./asset";
import { Dealership } from "./dealership";
import { Driver } from "./driver";

export interface Scheduling {
	type: TaskType;
	asset: Asset;
	driver: Driver;
	scheduleTime: Date;
	description: string;
	itens: string[];
	observation: string;
	consultant: string;
	dealership: Dealership;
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
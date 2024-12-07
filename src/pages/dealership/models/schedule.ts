import { TaskType } from "../enums/taskType";
import { Asset } from "./asset";

export interface Task {
	type: TaskType;
	asset: Asset;
	scheduleTime: Date;
	description: string;
}

export interface DaySchedule {
	date: Date;
	tasks: Task[];
}

export interface WeekSchedule {
	firstWeekDay: Date;
	lastWeekDay: Date;
	days: DaySchedule[];
}
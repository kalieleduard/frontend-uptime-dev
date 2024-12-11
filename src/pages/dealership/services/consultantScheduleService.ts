import { DaySchedule, Scheduling, WeekSchedule } from '../models/schedule';
import { addDays } from '../utils/dateUtils';

export const getMaintenanceDaySchedule = async (date: Date, monthSchedulings: Scheduling[]): Promise<DaySchedule | undefined> => {
	return {
		date,
		schedulings: monthSchedulings
			.filter((scheduling: Scheduling) => 
				scheduling.scheduleTime.getDate() === date.getDate()
			)
	};
};

export const getMaintenanceWeekSchedule = async (date: Date, monthSchedulings: Scheduling[]): Promise<WeekSchedule> => {
	const weekSchedule: WeekSchedule = {
		firstWeekDay: date,
		lastWeekDay: addDays(date, 6),
		days: []
	};
	
	for (let i = 0; i < 7; i++) {
		const currentDate = new Date(date);
		currentDate.setDate(date.getDate() + i);
		const schedule = await getMaintenanceDaySchedule(currentDate, monthSchedulings);
		if (schedule) {
			weekSchedule.days.push(schedule);
		}
	}
	return weekSchedule;
}
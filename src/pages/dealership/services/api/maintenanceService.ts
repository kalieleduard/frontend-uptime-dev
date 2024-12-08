import { DaySchedule, WeekSchedule } from '../../models/schedule';
import { addDays } from '../../utils/dateUtils';
import { dayScheduleDto } from '../scheduleDto';
import { scheduleMock } from './mocks/scheduleMock';

export const getMaintenanceDaySchedule = async (date: Date): Promise<DaySchedule | undefined> => {
	const schedule = scheduleMock.days
		.find((entry) => {
			const entryDate = new Date(entry.date);
			return entryDate.getFullYear() === date.getFullYear() &&
				entryDate.getMonth() === date.getMonth() &&
				entryDate.getDate() === date.getDate();
		});
	return schedule && dayScheduleDto(schedule);
};

export const getMaintenanceWeekSchedule = async (date: Date): Promise<WeekSchedule> => {
	const weekSchedule: WeekSchedule = {
		firstWeekDay: date,
		lastWeekDay: addDays(date, 6),
		days: []
	};
	
	for (let i = 0; i < 7; i++) {
		const currentDate = new Date(date);
		currentDate.setDate(date.getDate() + i);
		const schedule = await getMaintenanceDaySchedule(currentDate);
		if (schedule) {
			weekSchedule.days.push(schedule);
		}
	}
	return weekSchedule;
}
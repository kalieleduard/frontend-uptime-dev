import { DaySchedule } from '../../models/schedule';
import { dayScheduleDto } from '../scheduleDto';
import { scheduleMock } from './mocks/scheduleMock';

export const getMaintenanceSchedule = async (date: Date): Promise<DaySchedule | undefined> => {
	const schedule = scheduleMock.days
		.find((entry) => {
			const entryDate = new Date(entry.date);
			return entryDate.getFullYear() === date.getFullYear() &&
				entryDate.getMonth() === date.getMonth() &&
				entryDate.getDate() === date.getDate();
		});
	return schedule && dayScheduleDto(schedule);
};
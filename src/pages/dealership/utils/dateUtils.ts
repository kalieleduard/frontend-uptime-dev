export const getCurrentMonthDays = () => {
	const now = new Date();
	const year = now.getFullYear();
	const month = now.getMonth();
	const firstDayOfMonth = new Date(year, month, 1).getDay();

	const daysInMonth = new Date(year, month + 1, 0).getDate();
	const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

	return [
		...previousMonthDays(month, year, firstDayOfMonth),
		...days,
		...nextMonthDays(firstDayOfMonth, daysInMonth)
	];
};

export const previousMonthDays = (month: number, year: number, firstDayOfMonth: number) => {
	const lastDayOfPreviousMonth = new Date(year, month, 0).getDate();
	return Array.from({ length: firstDayOfMonth }, (_, i) => -1 * (lastDayOfPreviousMonth - firstDayOfMonth + i + 1));
};

export const nextMonthDays = (firstDayOfMonth: number, daysInMonth: number) => {
	const nextMonthStartDay = (firstDayOfMonth + daysInMonth) % 7;
	const emptyDays = 7 - nextMonthStartDay;
	return Array.from({ length: emptyDays }, (_, i) => -1 * (i + 1));
};

export const isDayInMonth = (day: number | string) => typeof day === 'number' && day > 0;
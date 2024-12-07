import Calendar from "./Calendar";

export interface IMonthCalendarProps {
	dayChoosed: Date;
	changeDate: (date: Date) => void;
}

const MonthCalendar = (props: IMonthCalendarProps) => {
	return <Calendar {...props} />
};

export default MonthCalendar;
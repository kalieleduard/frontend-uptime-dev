import CalendarTitle from "./CalendarTitle";

interface IWeekCalendarProps {
    firstWeekDay: Date;
    lastWeekDay: Date;
}

const WeekCalendar = (props: IWeekCalendarProps) => {
    return (
        <div>
            <CalendarTitle {...props} />
        </div>
    );
}

export default WeekCalendar;
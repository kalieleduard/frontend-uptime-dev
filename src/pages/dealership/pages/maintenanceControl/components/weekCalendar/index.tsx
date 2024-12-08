import Schedule from "./Schedule";
import Title from "./Title";

interface IWeekCalendarProps {
    firstWeekDay: Date;
    lastWeekDay: Date;
    currentDate: Date;
}

const WeekCalendar = (props: IWeekCalendarProps) => {
    return (
        <div>
            <Title {...props} />
            <Schedule {...props} />
        </div>
    );
}

export default WeekCalendar;
import { useEffect, useState } from "react";
import {
  addDays,
  getStringWeekDaysStartingFromDate,
} from "../../../../../../utils/dateUtils";
import SchedulingCard from "./SchedulingCard";
import { getMaintenanceWeekSchedule } from "../../../../../../services/consultantScheduleService";
import {
  Scheduling,
  WeekSchedule,
  DaySchedule,
} from "../../../../../../models/schedule";
import { useNavigate } from "react-router-dom";

interface IWeekProps {
  firstWeekDay: Date;
  currentDate: Date;
  consultantMonthSchedule: Scheduling[];
  handleScheduling: (scheduling: Scheduling) => void;
}

const Week = ({
  firstWeekDay,
  currentDate,
  consultantMonthSchedule,
  handleScheduling,
}: IWeekProps) => {
  const navigate = useNavigate();

  const [weekSchedule, setWeekSchedule] = useState<WeekSchedule | undefined>(
    undefined
  );

  useEffect(() => {
    const fetchWeekSchedule = async () => {
      const weekSchedule = await getMaintenanceWeekSchedule(
        firstWeekDay,
        consultantMonthSchedule
      );
      setWeekSchedule(weekSchedule);
    };
    fetchWeekSchedule();
  }, [firstWeekDay, consultantMonthSchedule]);

  const getDaySchedule = (date: Date): DaySchedule | undefined =>
    weekSchedule?.days.find((daySchedule) => {
      const day = new Date(daySchedule.date);
      return (
        day.getFullYear() === date.getFullYear() &&
        day.getMonth() === date.getMonth() &&
        day.getDate() === date.getDate()
      );
    });

  const getScheduleTask = (
    date: Date,
    hour: number
  ): JSX.Element | undefined => {
    const daySchedule = getDaySchedule(date);
    if (!daySchedule) return undefined;

    const task = daySchedule.schedulings.find((task) => {
      const taskDate = new Date(task.date);
      return taskDate.getHours() === hour;
    });
    return task ? (
      <SchedulingCard
        task={task}
        handleScheduling={handleScheduling}
      />
    ) : (
      <div
        className="width-100pct height-100pct cursor-pointer"
        onClick={() => navigate(`/dealership/appointments/appointment?date=${new Date(date.setHours(hour - 3, 0, 0, 0)).toISOString()}`)}
      />
    );
  };

  return (
    <table className="width-100pct table-fixed">
      <thead>
        <tr>
          <th className="width-60 height-20"></th>
          {getStringWeekDaysStartingFromDate(firstWeekDay).map((day, index) => (
            <th
              className={`height-20 text-size-12 text-medium ${currentDate.getDate() === firstWeekDay.getDate() + index ? "bg-highlight-lighter border" : ""}`}
              key={index}
            >
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 11 }).map((_, hour) => (
          <tr key={hour + 8}>
            <td className="display-flex justify-content-center align-items-center">{`${hour + 8
              }:00`}</td>
            {Array.from({ length: 7 }).map((_, day) => {
              const availableDateTime = !(day === 6 || (day === 5 && (hour + 8) > 12));
              return <td
                style={{ height: 121, width: 100 }}
                className={`border ${!availableDateTime ? 'bg-lighter' :
                    currentDate.getDate() === firstWeekDay.getDate() + day
                      ? "bg-highlight-decent"
                      : ""
                  }`}
                key={day}
              >
                {availableDateTime ? getScheduleTask(addDays(firstWeekDay, day), hour + 8) : null}
              </td>
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Week;

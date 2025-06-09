import {
  addDays,
  getStringWeekDaysStartingFromDate,
} from "../../../../../../utils/dateUtils";
import { ServiceBaySchedule } from "../../../../../../models/serviceBay";

import SchedulingCard from "./SchedulingCard";

interface IWeekProps {
  firstWeekDay: Date;
  currentDate: Date;
  consultantMonthSchedule: ServiceBaySchedule[];
  openScheduleModal: (schedule: ServiceBaySchedule) => void;
}

const Week = ({
  firstWeekDay,
  currentDate,
  consultantMonthSchedule,
  openScheduleModal,
}: IWeekProps) => {
  const getServiceBaySchedule = (
    date: Date,
    hour: number
  ): ServiceBaySchedule | undefined => {
    return consultantMonthSchedule.find(
      (schedule) =>
        schedule.startDate?.getDate() === date.getDate() &&
        schedule.startDate?.getMonth() === date.getMonth() &&
        schedule.startDate?.getFullYear() === date.getFullYear() &&
        schedule.startHour?.getHours() === hour
    );
  };

  return (
    <table className="width-100pct table-fixed">
      <thead>
        <tr>
          <th className="width-60 height-20"></th>
          {getStringWeekDaysStartingFromDate(firstWeekDay).map((day, index) => (
            <th
              className={`height-20 text-size-12 text-medium ${
                currentDate.getDate() === firstWeekDay.getDate() + index
                  ? "bg-highlight-lighter border"
                  : ""
              }`}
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
            <td className="display-flex justify-content-center align-items-center">{`${
              hour + 8
            }:00`}</td>
            {Array.from({ length: 7 }).map((_, day) => {
              const availableDateTime = !(
                day === 6 ||
                (day === 5 && hour + 8 > 12)
              );

              return (
                <td
                  style={{ height: 121, width: 100 }}
                  className={`border ${
                    !availableDateTime
                      ? ""
                      : currentDate.getDate() === firstWeekDay.getDate() + day
                      ? "bg-highlight-decent"
                      : ""
                  }`}
                  key={day}
                >
                  {getServiceBaySchedule(
                    addDays(firstWeekDay, day),
                    hour + 8
                  ) && (
                    <SchedulingCard
                      serviceBaySchedule={
                        getServiceBaySchedule(
                          addDays(firstWeekDay, day),
                          hour + 8
                        )!
                      }
                      openScheduleModal={openScheduleModal}
                    />
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Week;

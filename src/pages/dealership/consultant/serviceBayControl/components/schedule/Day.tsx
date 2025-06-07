import { ServiceBaySchedule } from "../../../../../../models/serviceBay";
import SchedulingCard from "./SchedulingCard";

interface IDayProps {
  firstWeekDay: Date;
  currentDate: Date;
  consultantMonthSchedule: ServiceBaySchedule[];
  handleScheduling: (serviceBaySchedule: ServiceBaySchedule) => void;
}

const Day = ({
  currentDate,
  consultantMonthSchedule,
  handleScheduling,
}: IDayProps) => {

  const getServiceBaySchedule = (date: Date, hour: number): ServiceBaySchedule | undefined => {
    return consultantMonthSchedule.find(schedule => schedule.startDate?.getDate() === date.getDate() && schedule.startDate?.getMonth() === date.getMonth() && schedule.startDate?.getFullYear() === date.getFullYear() && schedule.startHour?.getHours() === hour);
  }

  return (
    <table className="width-100pct table-fixed">
      <thead>
        <tr>
          <th className="width-10 height-20"></th>
          <th style={{ width: 100 }} />
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 11 }).map((_, hour) => {
          const availableDateTime = !(
            currentDate.getDay() === 0 ||
            (currentDate.getDay() === 6 && hour + 8 > 12)
          );
          return (
            <tr key={hour + 8}>
              <td className="display-flex justify-content-center align-items-center">{`${
                hour + 8
              }:00`}</td>
              <td
                style={{ height: 121, width: 100 }}
                className={`border ${
                  !availableDateTime ? "bg-lighter" : "bg-highlight-decent"
                }`}
              >
                {getServiceBaySchedule(currentDate, hour + 8) && (
                  <SchedulingCard
                    serviceBaySchedule={getServiceBaySchedule(currentDate, hour + 8)!}
                    handleScheduling={(serviceBaySchedule) => handleScheduling(serviceBaySchedule)}
                  />
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Day;

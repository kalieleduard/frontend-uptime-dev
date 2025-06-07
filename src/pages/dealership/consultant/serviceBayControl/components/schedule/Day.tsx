import { Scheduling } from "../../../../../../models/schedule";
import { useDealershipConsultantDaySchedule } from "../../../../../../hooks/useDealershipConsultantSchedule";

interface IDayProps {
  firstWeekDay: Date;
  currentDate: Date;
  consultantMonthSchedule: Scheduling[];
  handleScheduling: (scheduling: Scheduling) => void;
}

const Day = ({
  firstWeekDay,
  currentDate,
  consultantMonthSchedule,
  handleScheduling,
}: IDayProps) => {
  const { getScheduleTask } = useDealershipConsultantDaySchedule(
    firstWeekDay,
    consultantMonthSchedule,
    handleScheduling
  );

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
                {availableDateTime
                  ? getScheduleTask(currentDate, hour + 8)
                  : null}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Day;

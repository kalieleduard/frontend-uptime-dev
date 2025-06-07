import { getCurrentMonthDays } from "../../../../../../utils/dateUtils";
import { ScheduleViewType } from "../..";
import { ServiceBaySchedule } from "../../../../../../models/serviceBay";

interface IMonthProps {
  currentDate: Date;
  consultantMonthSchedule: ServiceBaySchedule[];
  setCurrentDate: (date: Date) => void;
  setScheduleViewType: (scheduleViewType: ScheduleViewType) => void;
}

const Month = ({
  currentDate,
  consultantMonthSchedule,
  setCurrentDate,
  setScheduleViewType,
}: IMonthProps) => {
  const weekdays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const days = getCurrentMonthDays(currentDate);

  return (
    <table className="width-100pct table-fixed">
      <thead>
        <tr>
          {weekdays.map((weekday, index) => (
            <th className="height-20 text-size-12 text-medium" key={index}>
              {weekday}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: Math.ceil(days.length / 7) }).map(
          (_, weekIndex) => (
            <tr key={weekIndex}>
              {Array.from({ length: 7 }).map((_, dayIndex) => {
                let hasScheduling = false;
                const day = days[weekIndex * 7 + dayIndex];

                if (day > 0) {
                  const date = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    day
                  );
                  hasScheduling = !!consultantMonthSchedule.find(
                    (scheduling: ServiceBaySchedule) =>
                      scheduling.startDate?.getDate() === date.getDate() &&
                      scheduling.startDate?.getMonth() === date.getMonth()
                  );
                }
                return (
                  <td
                    style={{ height: 121, width: 100 }}
                    className={`
                                            text-center text-size-18 border 
                                            ${
                                              hasScheduling
                                                ? "bg-highlight-decent"
                                                : ""
                                            }
                                            ${
                                              day < 0
                                                ? "text-color-gray cursor-text bg-lightest"
                                                : "cursor-pointer"
                                            }
                                        `}
                    onClick={() =>
                      day > 0 && [
                        setCurrentDate(
                          new Date(
                            currentDate.getFullYear(),
                            currentDate.getMonth(),
                            day
                          )
                        ),
                        setScheduleViewType("day"),
                      ]
                    }
                    key={`${weekIndex}_${dayIndex}`}
                  >
                    {day < 0 ? day * -1 : day}
                  </td>
                );
              })}
            </tr>
          )
        )}
      </tbody>
    </table>
  );
};

export default Month;

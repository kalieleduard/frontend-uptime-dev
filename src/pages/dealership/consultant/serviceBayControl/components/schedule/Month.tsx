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
                let schedulings: string | any[] = [];
                const day = days[weekIndex * 7 + dayIndex];

                let isCurrentDay = false;
                if (day > 0) {
                  const date = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    day
                  );

                  isCurrentDay =
                    date.getDate() === currentDate.getDate() &&
                    date.getMonth() === currentDate.getMonth() &&
                    date.getFullYear() === currentDate.getFullYear();

                  schedulings = consultantMonthSchedule.filter(
                    (scheduling: ServiceBaySchedule) => {
                      if (
                        !scheduling.startDate ||
                        !scheduling.endDate ||
                        scheduling.startDate.getMonth() !== date.getMonth() ||
                        scheduling.startDate.getFullYear() !==
                          date.getFullYear()
                      )
                        return false;
                      return (
                        scheduling.startDate.getDate() === date.getDate() ||
                        scheduling.endDate.getDate() === date.getDate() ||
                        (scheduling.startDate.getDate() < date.getDate() &&
                          scheduling.endDate.getDate() > date.getDate())
                      );
                    }
                  );
                  console.log("Days in month:", consultantMonthSchedule);
                }
                return (
                  <td
                    style={{ height: 121, width: 100 }}
                    className={`
                                            text-center text-size-18 border 
                                            ${
                                              isCurrentDay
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
                    <div className="h-[100%]">
                      <div className="w-full text-left p-4 h-[50%] text-size-16">
                        {day < 0
                          ? day * -1 < 10
                            ? `0${day * -1}`
                            : day * -1
                          : day < 10
                          ? `0${day}`
                          : day}
                      </div>
                      <div className="w-full text-left relative h-[50%]">
                        <span className="absolute bottom-4 left-4 text-size-14 font-bold text-color-highlight truncate max-w-[80px]">
                          {schedulings.length === 0
                            ? ""
                            : schedulings.length === 1
                            ? schedulings[0].occurrence.vehicleName === "-"
                              ? "-"
                              : schedulings[0].occurrence.vehicleName
                            : `+${schedulings.length} veículos`}
                        </span>
                      </div>
                    </div>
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

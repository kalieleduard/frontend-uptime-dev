import { useState } from "react";
import Week from "./Week";
import Title from "./Title";
import CreateSchedulingDialog from "./dialogs/CreateSchedulingDialog";
import { Scheduling } from "../../../../../models/schedule";
import Day from "./Day";
import Month from "./Month";

interface IWeekCalendarProps {
  boxes: string[];
  firstWeekDay: Date;
  lastWeekDay: Date;
  consultantMonthSchedule: Scheduling[];
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  handleScheduleSidebar: () => void;
  scheduleViewType: string;
  setScheduleViewType: (type: string) => void;
  onCreateSchedule: () => void; // ✅ NOVA PROP
}

const Schedule = (props: IWeekCalendarProps) => {
  const [scheduling, setScheduling] = useState<Scheduling | undefined>();
  const handleScheduling = (schedulingData: Scheduling | undefined) =>
    setScheduling(schedulingData);

  const boxCount = props.boxes.length;

  const getBoxWidthClass = () => {
    if (boxCount === 1) return "w-full";
    return "w-1/2";
  };

  return (
    <div>
      <Title {...props} onCreateSchedule={props.onCreateSchedule} />

      <div className="flex gap-2 flex-nowrap overflow-x-auto w-full">
        {props.boxes.map((boxLabel, index) => (
          <div
            key={index}
            className={`${getBoxWidthClass()} flex-shrink-0 flex flex-col border-t-2 border-r-8 p-8`}
          >
            <span>{boxLabel}</span>

            {props.scheduleViewType === "month" && (
              <Month
                {...props}
                setCurrentDate={props.setCurrentDate}
                setScheduleViewType={props.setScheduleViewType}
              />
            )}

            {props.scheduleViewType === "week" && (
              <Week {...props} handleScheduling={handleScheduling} />
            )}

            {props.scheduleViewType === "day" && (
              <Day {...props} handleScheduling={handleScheduling} />
            )}
          </div>
        ))}
      </div>

      <CreateSchedulingDialog
        show={!!scheduling}
        onClose={() => setScheduling(undefined)}
      />
    </div>
  );
};

export default Schedule;

import { useState } from "react";

import { ServiceBay, ServiceBaySchedule } from "../../../../../../models/serviceBay";

import { ScheduleViewType } from "../..";
import Title from "./Title";
import Day from "./Day";
import Week from "./Week";
import Month from "./Month";

import CreateSchedulingDialog from "./dialogs/CreateSchedulingDialog";

interface IServiceBayScheduleProps {
  serviceBays: ServiceBay[];
  firstWeekDay: Date;
  lastWeekDay: Date;
  consultantMonthSchedule: ServiceBaySchedule[];
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
  handleScheduleSidebar: () => void;
  scheduleViewType: ScheduleViewType;
  setScheduleViewType: (type: ScheduleViewType) => void;
  onCreateSchedule: () => void; // ✅ NOVA PROP
}

const Schedule = (props: IServiceBayScheduleProps) => {
  const [scheduling, setScheduling] = useState<ServiceBaySchedule | undefined>();
  const handleScheduling = (serviceBaySchedule: ServiceBaySchedule) =>
    setScheduling(serviceBaySchedule);

  const boxCount = props.serviceBays.length;

  const getBoxWidthClass = () => {
    if (boxCount === 1) return "w-full";
    return "w-1/2";
  };

  return (
    <div>
      <Title {...props} onCreateSchedule={props.onCreateSchedule} />

      <div className="flex gap-2 flex-nowrap overflow-x-auto w-full">
        {props.serviceBays.map((serviceBay, index) => (
          <div
            key={index}
            className={`${getBoxWidthClass()} flex-shrink-0 flex flex-col border-t-2 border-r-8 p-8`}
          >
            <span>{serviceBay.name}</span>

            {props.scheduleViewType === "month" && (
              <Month
                {...props}
                consultantMonthSchedule={props.consultantMonthSchedule.filter(schedule => schedule.serviceBay?.id === serviceBay.id)}
                setCurrentDate={props.setCurrentDate}
                setScheduleViewType={props.setScheduleViewType}
              />
            )}

            {props.scheduleViewType === "week" && (
              <Week 
                {...props} 
                consultantMonthSchedule={props.consultantMonthSchedule.filter(schedule => schedule.serviceBay?.id === serviceBay.id)}
                handleScheduling={handleScheduling} 
              />
            )}

            {props.scheduleViewType === "day" && (
              <Day 
                {...props} 
                consultantMonthSchedule={props.consultantMonthSchedule.filter(schedule => schedule.serviceBay?.id === serviceBay.id)}
                handleScheduling={handleScheduling} 
              />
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

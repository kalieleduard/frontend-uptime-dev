import { useState } from "react";
import Week from "./Week";
import Title from "./Title";
import CreateSchedulingDialog from "./dialogs/CreateSchedulingDialog";
import SchedulingDetailDialog from "./dialogs/SchedulingDetailDialog";
import { Scheduling } from "../../../../../../models/dealership/schedule";
import Day from "./Day";
import Month from "./Month";

interface IWeekCalendarProps {
    firstWeekDay: Date;
    lastWeekDay: Date;
    consultantMonthSchedule: Scheduling[];
    currentDate: Date;
    setCurrentDate: (date: Date) => void;
    handleScheduleSidebar: () => void;
    scheduleViewType: string;
    setScheduleViewType: (type: string) => void;
}

const Schedule = (props: IWeekCalendarProps) => {
    const [createSchedulingDialog, setCreateSchedulingDialog] = useState(false);
    const handleCreateSchedulingDialog = () => setCreateSchedulingDialog(!createSchedulingDialog)

    const [scheduling, setScheduling] = useState<Scheduling | undefined>();
    const handleScheduling = (schedulingData: Scheduling | undefined) => setScheduling(schedulingData)

    return (
        <div>
            <Title
                {...props} 
                handleCreateSchedulingDialog={handleCreateSchedulingDialog} 
                scheduleViewType={props.scheduleViewType}
                setScheduleViewType={props.setScheduleViewType}
                />
            
            {props.scheduleViewType === 'month' && <Month
                {...props} 
                setCurrentDate={props.setCurrentDate}
                setScheduleViewType={props.setScheduleViewType}
                
            />}

            {props.scheduleViewType === 'week' && <Week 
                {...props} 
                handleCreateSchedulingDialog={handleCreateSchedulingDialog} 
                handleScheduling={handleScheduling}
            />}
            
            {props.scheduleViewType === 'day' && <Day
                {...props} 
                handleCreateSchedulingDialog={handleCreateSchedulingDialog} 
                handleScheduling={handleScheduling}
            />}

            <CreateSchedulingDialog 
                show={createSchedulingDialog} 
                onClose={() => setCreateSchedulingDialog(false)}
            />

            <SchedulingDetailDialog
                show={!!scheduling}
                onClose={() => setScheduling(undefined)}
                scheduling={scheduling}
            />
        </div>
    );
}

export default Schedule;
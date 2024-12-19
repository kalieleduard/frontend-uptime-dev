import { useState } from "react";
import Week from "./Week";
import Title from "./Title";
import CreateSchedulingDialog from "./dialogs/CreateSchedulingDialog";
import SchedulingDetailDialog from "./dialogs/SchedulingDetailDialog";
import { Scheduling } from "../../../../../../models/dealership/schedule";
import Day from "./Day";

interface IWeekCalendarProps {
    firstWeekDay: Date;
    lastWeekDay: Date;
    consultantMonthSchedule: Scheduling[];
    currentDate: Date;
    handleScheduleSidebar: () => void;
}

const Schedule = (props: IWeekCalendarProps) => {
    const [createSchedulingDialog, setCreateSchedulingDialog] = useState(false);
    const handleCreateSchedulingDialog = () => setCreateSchedulingDialog(!createSchedulingDialog)
    const [scheduleViewType, setScheduleViewType] = useState('week');

    const [scheduling, setScheduling] = useState<Scheduling | undefined>();
    const handleScheduling = (schedulingData: Scheduling | undefined) => setScheduling(schedulingData)

    return (
        <div>
            <Title
                {...props} 
                handleCreateSchedulingDialog={handleCreateSchedulingDialog} 
                scheduleViewType={scheduleViewType}
                setScheduleViewType={setScheduleViewType}
            />
            
            {scheduleViewType === 'week' && <Week 
                {...props} 
                handleCreateSchedulingDialog={handleCreateSchedulingDialog} 
                handleScheduling={handleScheduling}
            />}
            
            {scheduleViewType === 'day' && <Day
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
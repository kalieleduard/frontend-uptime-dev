import { useEffect, useState } from "react";
import { addDays, getStringWeekDaysStartingFromDate } from "../../../../../../utils/dateUtils";
import SchedulingCard from "./SchedulingCard";
import { getMaintenanceWeekSchedule } from "../../../../../../services/dealership/consultantScheduleService";
import { Scheduling, WeekSchedule, DaySchedule } from "../../../../../../models/dealership/schedule";

interface IDayProps {
    firstWeekDay: Date;
    currentDate: Date;
    consultantMonthSchedule: Scheduling[];
    handleCreateSchedulingDialog: () => void;
    handleScheduling: (scheduling: Scheduling) => void;
}

const Day = ({ firstWeekDay, currentDate, consultantMonthSchedule, handleCreateSchedulingDialog, handleScheduling }: IDayProps) => {
    const [weekSchedule, setWeekSchedule] = useState<WeekSchedule | undefined>(undefined);

    useEffect(() => {
        const fetchWeekSchedule = async () => {
            const weekSchedule = await getMaintenanceWeekSchedule(firstWeekDay, consultantMonthSchedule);
            setWeekSchedule(weekSchedule);
        }
        fetchWeekSchedule();
    }, [firstWeekDay, consultantMonthSchedule]);

    const getDaySchedule = (date: Date): DaySchedule | undefined => weekSchedule?.days.find((daySchedule) => {
        const day = new Date(daySchedule.date);
        return day.getFullYear() === date.getFullYear() &&
            day.getMonth() === date.getMonth() &&
            day.getDate() === date.getDate();
    });

    const getScheduleTask = (date: Date, hour: number): JSX.Element | undefined => {
        const daySchedule = getDaySchedule(date);
        if (!daySchedule) return undefined;

        const task = daySchedule.schedulings.find((task) => {
            const taskDate = new Date(task.scheduleTime);
            return taskDate.getHours() === hour;
        });
        return task ? 
            <SchedulingCard task={task} handleScheduling={handleScheduling} /> : 
            <div className="cursor-pointer width-100pct height-100pct" onClick={handleCreateSchedulingDialog} />;
    }

    return (
        <table className="width-100pct">
            <thead>
                <tr>
                    <th className="width-10 height-20"></th>
                    <th style={{ width: 100 }} />
                </tr>
            </thead>
            <tbody>
                {
                    Array.from({ length: 12 }).map((_, hour) => (
                        <tr key={hour + 7}>
                            <td className="display-flex justify-content-center align-items-center">{`${hour + 7}:00`}</td>
                            <td
                                style={{ height: 121, width: 100 }}
                                className='border bg-highlight-decent'
                            >{getScheduleTask(currentDate, hour + 7)}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    );
}

export default Day;
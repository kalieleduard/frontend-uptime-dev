import { useEffect, useState } from "react";
import DaySchedule from "./DaySchedule";
import { Task } from "../../../../models/schedule";
import { getMaintenanceSchedule } from "../../../../services/api/maintenanceService";

interface IScheduleProps {
	now: Date;
}

const Schedule = ({ now }: IScheduleProps) => {

	const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

	const [todayTasks, setTodayTasks] = useState<Task[]>([]);
	const [tomorrowTasks, setTomorrowTasks] = useState<Task[]>([]);

	useEffect(() => {
		const fetchDateTasks = async () => {
			const todaySchedule = await getMaintenanceSchedule(now);
			const tomorrowSchedule = await getMaintenanceSchedule(tomorrow);
			
			setTodayTasks(todaySchedule?.tasks || []);
			setTomorrowTasks(tomorrowSchedule?.tasks || []);
		}
		
		fetchDateTasks();
	}, []);

	return (
		<div>
			<DaySchedule dayTitle="Hoje" tasks={todayTasks} />
			<DaySchedule dayTitle="Amanhã" tasks={tomorrowTasks} />
		</div>
	);
}

export default Schedule;
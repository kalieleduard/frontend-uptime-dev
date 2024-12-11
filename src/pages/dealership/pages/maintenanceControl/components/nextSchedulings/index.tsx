import { useEffect, useState } from "react";
import DaySchedulings from "./DaySchedulings";
import { Scheduling } from "../../../../models/schedule";
import { getMaintenanceDaySchedule } from "../../../../services/consultantScheduleService";
import { fetchConsultantSchedule } from "../../../../services/api/fetchConsultantSchedule";

interface INextSchedulingsProps {
	now: Date;
}

const NextSchedulings = ({ now }: INextSchedulingsProps) => {

	const [tomorrow, ] = useState<Date>(new Date(now.getTime() + 24 * 60 * 60 * 1000));

	const [todayTasks, setTodayTasks] = useState<Scheduling[]>([]);
	const [tomorrowTasks, setTomorrowTasks] = useState<Scheduling[]>([]);

	useEffect(() => {
		const fetchDateTasks = async () => {
			const consultantMonthSchedule = await fetchConsultantSchedule(now.getMonth() + 1, now.getFullYear());
			const todaySchedule = await getMaintenanceDaySchedule(now, consultantMonthSchedule);
			const tomorrowSchedule = await getMaintenanceDaySchedule(tomorrow, consultantMonthSchedule);
			
			setTodayTasks(todaySchedule?.schedulings || []);
			setTomorrowTasks(tomorrowSchedule?.schedulings || []);
		}
		
		fetchDateTasks();
	}, [now, tomorrow]);

	return (
		<div>
			<DaySchedulings dayTitle="Hoje" tasks={todayTasks} />
			<DaySchedulings dayTitle="Amanhã" tasks={tomorrowTasks} />
		</div>
	);
}

export default NextSchedulings;
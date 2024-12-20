import { useEffect, useState } from "react";
import Page from "../Page";
import MonthCalendar from "./components/monthCalendar";
import NextSchedulings from "./components/nextSchedulings";
import Schedule from "./components/schedule";
import { getFirstDayOfWeek, getLastDayOfWeek } from "../../../../utils/dateUtils";
import { Scheduling } from "../../../../models/dealership/schedule";
import { fetchConsultantSchedule } from "../../../../api/dealership/fetchConsultantSchedule";
import BigNumbers from "./components/bigNumbers";

const MaintenanceControlContainer = () => {
	const [currentDate, setCurrentDate] = useState(new Date());
	const [scheduleSidebar, setScheduleSidebar] = useState(true);
	const [consultantMonthSchedule, setConsultantMonthSchedule] = useState<Scheduling[]>([]);
	const [scheduleViewType, setScheduleViewType] = useState('week');

	useEffect(() => {
		const fetchSchedule = async () => {
			const consultantMonthSchedule = await fetchConsultantSchedule(
				currentDate.getMonth() + 1, 
				currentDate.getFullYear()
			);
			setConsultantMonthSchedule(consultantMonthSchedule);
		}
		
		fetchSchedule();
	}, [currentDate]);
	
	return (
		<Page>
			<BigNumbers 
				consultantMonthSchedule={consultantMonthSchedule} 
				firstWeekDay={getFirstDayOfWeek(currentDate)} 
				currentDate={currentDate}
				scheduleViewType={scheduleViewType}
			/>

			<div className="text-size-18 text-bold padding-y-10">Agenda de controle das manuteções</div>
			<div className="panel panel-default panel-body shadow-default padding-0">
				<div className="display-flex gap-10">
					{scheduleSidebar && <div className="flex-basis-250">
						<MonthCalendar dayChoosed={currentDate} chooseDay={(date) => setCurrentDate(date)} />
						<NextSchedulings now={currentDate} consultantMonthSchedule={consultantMonthSchedule} />
					</div>}

					<div style={{ borderLeftWidth: 1 }} className="width-100pct">
						<Schedule 
							firstWeekDay={getFirstDayOfWeek(currentDate)}
							lastWeekDay={getLastDayOfWeek(currentDate)}
							consultantMonthSchedule={consultantMonthSchedule}
							currentDate={currentDate}
							setCurrentDate={setCurrentDate}
							handleScheduleSidebar={() => setScheduleSidebar(!scheduleSidebar)}
							scheduleViewType={scheduleViewType}
							setScheduleViewType={setScheduleViewType}
						/>
					</div>
				</div>
			</div>
		</Page>
	);
}

export default MaintenanceControlContainer;
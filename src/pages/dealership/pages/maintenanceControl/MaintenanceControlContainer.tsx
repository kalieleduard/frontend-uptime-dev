import { useState } from "react";
import Page from "../Page";
import MonthCalendar from "./components/monthCalendar";
import Schedule from "./components/schedule";
import WeekCalendar from "./components/weekCalendar";
import { getFirstDayOfWeek, getLastDayOfWeek } from "../../utils/dateUtils";

const MaintenanceControlContainer = () => {
	const [currentDate, ] = useState(new Date());
	
	return (
		<Page>
			<div className="text-size-18 text-bold padding-y-10">Agenda de controle das manuteções</div>
			<div className="panel panel-default panel-body shadow-default padding-0">
				<div className="display-flex gap-10">
					<div className="flex-basis-250">
						<MonthCalendar dayChoosed={currentDate} />
						<Schedule now={currentDate} />
					</div>

					<div style={{ borderLeftWidth: 1 }} className="width-100pct">
						<WeekCalendar 
							firstWeekDay={getFirstDayOfWeek(currentDate)}
							lastWeekDay={getLastDayOfWeek(currentDate)}
							currentDate={currentDate}
						/>
					</div>
				</div>
			</div>
		</Page>
	);
}

export default MaintenanceControlContainer;
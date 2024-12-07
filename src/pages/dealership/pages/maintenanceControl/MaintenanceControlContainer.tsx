import { useState } from "react";
import Page from "../Page";
import MonthCalendar from "./components/monthCalendar";

const MaintenanceControlContainer = () => {
	const [currentDate, setCurrentDate] = useState(new Date());
	
	return (
		<Page>
			<div className="text-size-18 text-bold padding-y-10">Agenda de controle das manuteções</div>
			<div className="panel panel-default panel-body shadow-default padding-0">
				<div className="display-flex gap-10">
					<div className="flex-basis-250">
						<MonthCalendar dayChoosed={currentDate} changeDate={setCurrentDate} />
						<div className="padding-10">Next schedule</div>
					</div>

					<div style={{ borderLeftWidth: 1 }} className="padding-10">
						Week Calendar
					</div>
				</div>
			</div>
		</Page>
	);
}

export default MaintenanceControlContainer;
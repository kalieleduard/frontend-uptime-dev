import Page from "../Page";
import Appointmens from "./components/appointments";

import './styles.scss';

const MyAppointmensContainer = () => {
	return (
		<div className="mySchedule">
			<Page>
				<div className="min-h-screen w-full flex flex-column">
					<h1>Meus agendamentos</h1>

					<Appointmens />
				</div>
			</Page>
		</div>
	)
}

export default MyAppointmensContainer;
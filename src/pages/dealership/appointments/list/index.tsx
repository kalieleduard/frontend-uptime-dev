import Page from "../../Page";
import Appointmens from "./components/appointments";

import './styles.scss';

const AppointmentList = () => {
	return (
		<div className="appointment-list">
			<Page>
				<div className="min-h-screen w-full flex flex-column">
					<Appointmens />
				</div>
			</Page>
		</div>
	)
}

export default AppointmentList;
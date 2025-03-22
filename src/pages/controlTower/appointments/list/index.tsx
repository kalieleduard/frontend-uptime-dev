import Page from "../../Page";
import Appointmens from "./components/appointments";

import './styles.scss';

const AppointmentList = () => {
	return (
		<div className="appointment-list">
			<Page>
				<Appointmens />
			</Page>
		</div>
	)
}

export default AppointmentList;
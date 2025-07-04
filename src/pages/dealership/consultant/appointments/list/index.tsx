import Appointmens from "./components/appointments";

import './styles.scss';

const AppointmentList = () => {
	return (
		<div className="appointment-list">
			<div className="min-h-screen w-full flex flex-column">
				<Appointmens />
			</div>
		</div>
	)
}

export default AppointmentList;
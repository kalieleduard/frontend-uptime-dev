import { useEffect, useState } from "react";
import AppointmentForm, { IAssetAndDriverForm, IDateAndConsultantForm } from "./components/appointmentForm";
import AppointmentSummary from "./components/appointmentSummary";
import { BigTableAsset } from "../../../models/dealership/asset";
import { Driver } from "../../../models/dealership/driver";
import { Loading } from "../../../utils/loading";
import { dealershipMockData } from "./mock-data";
import { useSelector } from "react-redux";
import { getUserProfile } from "../../../configuration/login/loginSlice";
import { fetchMaintenance } from "../../../api/dealership/fetchMaintenance";
import { fetchDrivers } from "../../../api/dealership/fetchDrivers";
import { Dealership } from "../../../models/dealership/dealership";

export interface IAppointmentForm {
  assetsAndDrivers?: IAssetAndDriverForm;
  dealership?: Dealership;
  dateAndConsultant?: IDateAndConsultantForm;
}

const NewAppointment = () => {
	const userProfile = useSelector(getUserProfile);
	
	const [step, setStep] = useState(0);
	const [loading, setLoading] = useState(true);

	const [appointment, setAppointment] = useState<IAppointmentForm | undefined>({
		assetsAndDrivers: {
			driver: { id: "-", name: "-", license: "", phone: "-", email: "-" }
		},
		dealership: { id: "", name: "", address: "", geoLocation: { lat: 0, lng: 0 } },
		dateAndConsultant: {},
	  });

	const [assets, setAssets] = useState<BigTableAsset[]>([]);
	const [drivers, setDrivers] = useState<Driver[]>([]);

	useEffect(() => {
		const fetchData = async () => {
			setLoading(true);

			const [
				[assets,],
				drivers
			] = await Promise.all([fetchMaintenance(), fetchDrivers()]);

			setAssets(assets);
			setDrivers(drivers);

			const dealership = dealershipMockData.find(d => d.consultants.includes(userProfile?.sub?.split(':')[1] || ''));
			setAppointment({
				...appointment,
				dealership: {
					id: dealership?.id || '',
					name: dealership?.name || '',
					address: dealership?.address || '',
					geoLocation: { lat: 0, lng: 0 }
				},
				dateAndConsultant: {
					consultant: {
						id: userProfile?.sub?.split(':')[1] || '',
						name: userProfile?.name || ''
					}
				}
			})

			setLoading(false);
		}

		fetchData()
	}, []);

	if (loading) return <Loading label="Carregando dados..." />;

	return step === 0 ?
		<AppointmentForm
			goToSummary={() => setStep(1)}
			form={appointment}
			setForm={setAppointment}
			drivers={drivers}
			assets={assets}
		/>
		:
		<AppointmentSummary
			goBackToForm={() => setStep(0)}
			appointment={appointment}
		/>
};

export default NewAppointment;

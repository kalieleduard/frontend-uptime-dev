import { Scheduling } from "../../models/fleetManager/checkup";
import { IAppointmentForm } from "../../pages/fleetManager/newAppointment";

export const createAppointmentFormFromScheduling = (scheduling: Scheduling): IAppointmentForm => {
    return {
        assetsAndDrivers: {
            asset: scheduling.asset,
            scheduleByDriver: false,
            checkup: scheduling.asset.nextCheckup?.checkup,
            driver: scheduling.driver,
            schedulingTypes: ['preventive'],
            aditionalServices: scheduling.asset.nextCheckup?.checkup.aditionalServices,
            comments: scheduling.comments,
            obs: scheduling.observation,
        },
        dealership: {
            id: scheduling.dealership.id,
            name: scheduling.dealership.name,
            address: scheduling.dealership.address,
            distance: scheduling.dealership.distance,
            geoLocation: scheduling.dealership.geoLocation,
        },
        dateAndConsultant: {
            scheduleDate: scheduling.scheduleTime,
            consultant: undefined,
        }
    };
}
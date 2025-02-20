import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { BigTableAsset } from "../../../../models/dealership/asset"

import { MainSchedule } from "../../../../models/dealership/scheduleList";
import CheckupInfo from "./checkupInfo";
import { fetchScheduling } from "../../../../api/dealership/fetchScheduling";
import { Scheduling } from "../../../../models/dealership/schedule";
import { fetchTicketBySchedulingId } from "../../../../api/ticket";

interface IToScheduleProps {
    asset: BigTableAsset;
    schedulings: MainSchedule[];
}
const NextScheduling = ({ asset, schedulings }: IToScheduleProps) => {
    const navigate = useNavigate();
    const [scheduling, setScheduling] = useState<Scheduling | undefined>(undefined);
    const [underMaintenance, setUnderMaintenance] = useState<boolean>(false);

    useEffect(() => {
        const fetchData = async (schedulingId: string) => {
            const scheduling = await fetchScheduling(schedulingId);
            setScheduling(scheduling);

            const ticket = await fetchTicketBySchedulingId(schedulingId);
            setUnderMaintenance(!!ticket && !ticket.release?.checkOut);
        }
        if (schedulings.length > 0) {
            const scheduling = schedulings.find(scheduling => scheduling.vehicleSchedule.vehicle.chassis === asset.chassis);
            if (scheduling) fetchData(scheduling.id);
        }
    }, [schedulings]);

    return (
        <>
            <div className="flex items-center justify-between padding-bottom-10">
                <span>
                    {asset.nextCheckup?.canSchedule || scheduling ? (scheduling?.shortDescription || asset?.nextCheckup?.checkup?.description || '') : ''}
                </span>
                {scheduling && <CheckupInfo scheduling={scheduling} />}
            </div>
            
            <span
                className="text-color-success cursor-pointer"
                onClick={() => navigate(`/dealership/new-appointment?asset=${asset.id}`)}
            >
                {asset.nextCheckup?.canSchedule && !scheduling
                    ? "Disponível para agendar"
                    : ``}
            </span>

            <span>
                {scheduling && !underMaintenance
                    ? `Agendada para ${scheduling.scheduleTime.toLocaleDateString("pt-BR")}`
                    : ``}
            </span>
            
            <span>
                {underMaintenance && `Em manutenção`}
            </span>
        </>
    )
}

export default NextScheduling;
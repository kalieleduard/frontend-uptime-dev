import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import CheckupInfo from "./checkupInfo";

import { Asset } from "../../../../models/fleetManager/asset";
import { MainSchedule } from "../../../../models/fleetManager/scheduleList";
import { Scheduling } from "../../../../models/fleetManager/checkup";
import { fetchScheduling } from "../../../../api/fleetManager/fetchScheduling";

interface IToScheduleProps {
    asset: Asset;
    schedulings: MainSchedule[];
}
const NextScheduling = ({ asset, schedulings }: IToScheduleProps) => {
    const navigate = useNavigate();
    const [scheduling, setScheduling] = useState<Scheduling | undefined>(undefined);

    useEffect(() => {
        const fetchData = async (schedulingId: string) => {
            const scheduling = await fetchScheduling(schedulingId);
            setScheduling(scheduling);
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
                    {[
                        (asset.nextCheckup?.canSchedule || scheduling ? (scheduling?.shortDescription || asset?.nextCheckup?.checkup?.description || null) : null),
                        (asset.campaigns?.number ? 'Campanha de campo' : null)
                    ].filter(el => el).join(' + ')}
                </span>
                {scheduling && <CheckupInfo scheduling={scheduling} />}
            </div>
            <span
                className={
                    (asset.nextCheckup?.canSchedule || asset.campaigns?.number) && !scheduling
                        ? "text-color-success cursor-pointer"
                        : "text-color-black"
                }
                onClick={
                    (asset.nextCheckup?.canSchedule || asset.campaigns?.number) && !scheduling
                        ? () => navigate(`/fleet-manager/new-appointment?asset=${asset.id}`)
                        : undefined
                }
            >
                {(asset.nextCheckup?.canSchedule || asset.campaigns?.number) && !scheduling
                    ? "Disponível para agendar"
                    : ``}

                {scheduling
                    ? `Agendada para ${scheduling.scheduleTime.toLocaleDateString("pt-BR")}`
                    : ``}
            </span>
        </>
    )
}

export default NextScheduling;
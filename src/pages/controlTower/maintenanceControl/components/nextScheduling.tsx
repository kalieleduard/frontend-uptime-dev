import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Asset } from "../../../../models/controlTower/asset"

import { MainSchedule } from "../../../../models/controlTower/scheduleList";
import CheckupInfo from "./checkupInfo";
import { fetchScheduling } from "../../../../api/controlTower/fetchScheduling";
import { Scheduling } from "../../../../models/controlTower/schedule";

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
                <span className="truncate">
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
                        ? () => navigate(`/control-tower/new-appointment?asset=${asset.id}`)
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
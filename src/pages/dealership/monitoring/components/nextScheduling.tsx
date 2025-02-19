import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { BigTableAsset } from "../../../../models/dealership/asset"

import { MainSchedule } from "../../../../models/dealership/scheduleList";
import CheckupInfo from "./checkupInfo";
import { fetchScheduling } from "../../../../api/dealership/fetchScheduling";
import { Scheduling } from "../../../../models/dealership/schedule";

interface IToScheduleProps {
    asset: BigTableAsset;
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
                    {asset.nextCheckup?.canSchedule || scheduling ? (scheduling?.shortDescription || asset?.nextCheckup?.checkup?.description || '') : ''}
                </span>
                {scheduling && <CheckupInfo scheduling={scheduling} />}
            </div>
            <span
                className={
                    asset.nextCheckup?.canSchedule && !scheduling
                        ? "text-color-success cursor-pointer"
                        : "text-color-black"
                }
                onClick={
                    asset.nextCheckup?.canSchedule && !scheduling
                        ? () => navigate(`/dealership/new-appointment?asset=${asset.id}`)
                        : undefined
                }
            >
                {asset.nextCheckup?.canSchedule && !scheduling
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
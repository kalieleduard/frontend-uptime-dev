import { useEffect, useState } from "react";

import { BigTableAsset } from "../../../../models/dealership/asset"

import { MainSchedule } from "../../../../models/dealership/scheduleList";
import CheckupInfo from "./checkupInfo";
import { fetchScheduling } from "../../../../api/dealership/fetchScheduling";
import { Scheduling } from "../../../../models/dealership/schedule";

interface IToScheduleProps {
    asset: BigTableAsset;
    schedulings: MainSchedule[];
    handleShowScheduleModal: (id: string) => void;
}
const NextScheduling = ({ asset, schedulings, handleShowScheduleModal }: IToScheduleProps) => {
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
                    {scheduling?.shortDescription || asset?.nextCheckup?.checkup?.description || ''}
                </span>
                {scheduling && <CheckupInfo scheduling={scheduling} />}
            </div>
            <span
                className={
                    asset.nextCheckup?.status ===
                        "Disponível para agendar" && !scheduling
                        ? "text-color-success cursor-pointer"
                        : "text-color-black"
                }
                onClick={
                    asset.nextCheckup?.status ===
                        "Disponível para agendar" && !scheduling
                        ? () =>
                            handleShowScheduleModal(asset.id)
                        : undefined
                }
            >
                {asset.nextCheckup?.status ===
                    "Disponível para agendar" && !scheduling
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
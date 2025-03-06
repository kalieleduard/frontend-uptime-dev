import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Asset } from "../../../../models/asset"
import { Scheduling } from "../../../../models/schedule";

import CheckupInfo from "./checkupInfo";

interface IToScheduleProps {
    asset: Asset;
    schedulings: Scheduling[];
}
const NextScheduling = ({ asset, schedulings }: IToScheduleProps) => {
    const navigate = useNavigate();
    const [scheduling, setScheduling] = useState<Scheduling | undefined>(undefined);
    const [underMaintenance, setUnderMaintenance] = useState<boolean>(false);

    useEffect(() => {
        if (schedulings.length > 0) {
            const scheduling = schedulings.find(scheduling => scheduling.asset.chassis === asset.chassis);
            if (scheduling) {
                setScheduling(scheduling);
                setUnderMaintenance(!!scheduling.maintenanceStatus);
            }
        }
    }, [schedulings]);

    return (
        <>
            <div className="flex items-center justify-between padding-bottom-10">
                <span className="truncate">
                    {asset.nextCheckup || scheduling ? (scheduling?.shortDescription || asset?.nextCheckup?.checkup?.description || '') : ''}
                </span>
                {scheduling && <CheckupInfo scheduling={scheduling} />}
            </div>
            
            <span
                className="text-color-success cursor-pointer"
                onClick={() => navigate(`/control-tower/new-appointment?asset=${asset.id}`)}
            >
                {asset.nextCheckup && !scheduling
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
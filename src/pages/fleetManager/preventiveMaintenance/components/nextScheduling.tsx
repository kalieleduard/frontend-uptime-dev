import { useNavigate } from "react-router-dom";

import CheckupInfo from "./checkupInfo";

import { Asset } from "../../../../models/asset";

interface IToScheduleProps {
    asset: Asset;
    hasMetrics?: boolean;
}
const NextScheduling = ({ asset, hasMetrics }: IToScheduleProps) => {
    const navigate = useNavigate();

    return (
        <>
            <div className="flex items-center justify-between padding-bottom-10">
                <span className="truncate">
                    {asset?.nextCheckup?.checkup?.name || ''}
                </span>
                {asset?.nextCheckup ? <CheckupInfo scheduling={asset?.nextCheckup} /> : null}
            </div>
            
            {hasMetrics ? 
                <span
                    className="text-color-success cursor-pointer"
                    onClick={() => navigate(`/fleet-manager/new-appointment?asset=${asset.id}`)}
                >
                    {!asset.nextCheckup?.date && asset?.nextCheckup?.checkup?.name && !asset.nextCheckup.maintenanceStatus
                        ? "Disponível para agendar"
                        : ``}
                </span> : null
            }
            
            <span>
                {asset.nextCheckup?.date && !asset.nextCheckup.maintenanceStatus
                    ? `Agendada para ${asset.nextCheckup?.date?.toLocaleDateString("pt-BR")}`
                    : ``}
            </span>
            
            <span>
                {asset.nextCheckup?.maintenanceStatus && asset.nextCheckup?.maintenanceStatus !== 'FINISHED' ? `Em manutenção` : ``}
            </span>
        </>
    )
}

export default NextScheduling;
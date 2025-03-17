import { useNavigate } from "react-router-dom";

import CheckupInfo from "./checkupInfo";

import { Asset } from "../../../../models/asset";

interface IToScheduleProps {
    asset: Asset;
}
const NextScheduling = ({ asset }: IToScheduleProps) => {
    const navigate = useNavigate();

    return (
        <>
            <div className="flex items-center justify-between padding-bottom-10">
                <span className="truncate">
                    {asset?.nextCheckup?.checkup?.name || ''}
                </span>
                {asset?.nextCheckup ? <CheckupInfo scheduling={asset?.nextCheckup} /> : null}
            </div>
            
            <span
                className="text-color-success cursor-pointer"
                onClick={() => navigate(`/control-tower/new-appointment?asset=${asset.id}`)}
            >
                {!asset.nextCheckup?.schedule && asset?.nextCheckup?.checkup?.name && !asset.nextCheckup.maintenanceStatus
                    ? "Disponível para agendar"
                    : ``}
            </span>
            
            <span>
                {asset.nextCheckup?.schedule && !asset.nextCheckup.maintenanceStatus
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
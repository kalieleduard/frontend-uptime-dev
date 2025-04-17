import { useNavigate } from "react-router-dom";

import { Asset } from "../../../../../models/asset"

import CheckupInfo from "./checkupInfo";

interface IToScheduleProps {
    asset: Asset;
    hasMetrics?: boolean;
}
const NextScheduling = ({ asset, hasMetrics }: IToScheduleProps) => {
    const navigate = useNavigate();

    const availableToSchedule = !asset.schedulings?.next?.date && asset?.schedulings?.next?.checkup?.name && !asset.schedulings?.next.maintenanceStatus;
    const scheduled = asset.schedulings?.next?.date && !asset.schedulings?.next.maintenanceStatus;
    const inMaintenance = asset.schedulings?.next?.maintenanceStatus && asset.schedulings?.next?.maintenanceStatus !== 'FINISHED';

    return (
        <>
            {scheduled || inMaintenance || (hasMetrics && availableToSchedule) ?
                <div className="flex items-center justify-between padding-bottom-10">
                    <span className="truncate">
                        {asset?.schedulings?.next?.checkup?.name || ''}
                    </span>
                    {asset?.schedulings?.next ? <CheckupInfo scheduling={asset?.schedulings?.next} /> : null}
                </div> : null
            }
            
            {hasMetrics && availableToSchedule &&  asset.chassis !== '-' ?
                <span
                    className="text-color-success cursor-pointer"
                    onClick={() => navigate(`/dealership/appointments/appointment?asset=${asset.id}&chassis=${asset.chassis}&name=${asset.name || asset.model}`)}
                >
                    Disponível para agendar
                </span> : null
            }
            
            {scheduled ?
                <span>
                    Agendada para {asset.schedulings?.next?.date?.toLocaleDateString("pt-BR")}
                </span> : null
            }
            
            {inMaintenance ? <span>Em manutenção</span> : null}
        </>
    )
}

export default NextScheduling;
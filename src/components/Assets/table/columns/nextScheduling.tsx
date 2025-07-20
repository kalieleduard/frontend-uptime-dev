import { useNavigate } from "react-router-dom";

import { Asset } from "../../../../models/asset"

import CheckupInfo from "../components/checkupInfo";

import "../../styles.scss";

interface INextSchedulingProps {
    asset: Asset;
    hasMetrics?: boolean;
}

export const NextScheduling = ({ asset, hasMetrics }: INextSchedulingProps) => {
    const navigate = useNavigate();

    const availableToSchedule = !asset.schedulings?.next?.[0]?.date && asset?.schedulings?.next?.[0]?.checkup?.name && !asset.schedulings?.next?.[0]?.maintenanceStatus;
    const scheduled = asset.schedulings?.next?.[0]?.date && !asset.schedulings?.next?.[0]?.maintenanceStatus;
    const inMaintenance = asset.schedulings?.next?.[0]?.maintenanceStatus && asset.schedulings?.next?.[0]?.maintenanceStatus !== 'FINISHED';

    return (
        <div className="truncate">
            {scheduled || inMaintenance || (hasMetrics && availableToSchedule) ?
                <div className="flex items-center justify-between padding-bottom-10">
                    <span className="truncate">
                        {asset?.schedulings?.next?.[0]?.checkup?.name || ''}
                    </span>
                    {asset?.schedulings?.next?.[0] ? <CheckupInfo scheduling={asset?.schedulings?.next?.[0]} /> : null}
                </div> : null
            }

            {hasMetrics && availableToSchedule && asset.chassis !== '-' ?
                <span
                    className="text-color-success cursor-pointer"
                    onClick={() => navigate(`/control-tower/appointments/appointment?asset=${asset.id}&chassis=${asset.chassis}&name=${asset.name || asset.model}`)}
                >
                    Disponível para agendar
                </span> : null
            }

            {scheduled ?
                <span className="truncate">
                    Agendada para {asset.schedulings?.next?.[0]?.date?.toLocaleDateString("pt-BR")}
                </span> : null
            }

            {inMaintenance ? <span>Em manutenção</span> : null}
        </div>
    )
}
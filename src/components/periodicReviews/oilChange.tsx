import { useState } from "react";
import { Asset } from "../../models/fleetManager/asset";
import { ScheduleCheckup } from "../../models/fleetManager/checkup";
import Card from "./card";
import { checkupServicesHasOilChange, scheduleCheckupsHasOilChange } from "../../services/fleetManager/periodicReviewsService";

interface IOilChangeProps {
    asset: Asset | null,
}

const OilChange = ({ asset }: IOilChangeProps) => {
    const [order, setOrder] = useState<string>('down')
    const handleOrderChange = () => setOrder(order === 'down' ? 'up' : 'down');

    return (
        <div className="oil-change-content">
            <div className="flex justify-between items-center actions-row">
                <button type="button" className="btn btn-default btn-icon-only">
                    <span className="rioglyph rioglyph-tachograph-download"></span>
                </button>
                <div className="form-group">
                    <div className="display-flex gap-10 align-items-end">
                        <div className="form-group">
                            <button type="button" className="btn btn-default" onClick={handleOrderChange}>
                                Por ordem
                                <span className={`rioglyph rioglyph-chevron-${order} padding-left-10`} aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {(scheduleCheckupsHasOilChange(asset?.madeCheckups ?? [])) && <div className="flex justify-between items-center mb-4 margin-top-15">
                <h3 className="text-normal text-size-16">
                    Revisões realizadas
                </h3>
            </div>}
            <div className="grid grid-cols-2 gap-6">
                {
                    asset?.madeCheckups
                        .filter((scheduleCheckup: ScheduleCheckup) => checkupServicesHasOilChange(scheduleCheckup.checkup.services))
                        .sort((a, b) => order === 'down' ? b.checkup.odometer - a.checkup.odometer : a.checkup.odometer - b.checkup.odometer)
                        .map((scheduleCheckup: ScheduleCheckup) => (
                            <Card scheduleCheckup={scheduleCheckup} isOilChange={true} />
                        ))
                }
            </div>

            {(scheduleCheckupsHasOilChange(asset?.nextCheckups ?? [])) && <div className="flex justify-between items-center mb-4 margin-top-20">
                <h3 className="text-normal text-size-16">Próximas revisões</h3>
            </div>}
            <div className="grid grid-cols-2 gap-6 scrollable">
                {
                    asset?.nextCheckups
                        .filter((scheduleCheckup: ScheduleCheckup) => checkupServicesHasOilChange(scheduleCheckup.checkup.services))
                        .map((scheduleCheckup: ScheduleCheckup) => (
                            <Card scheduleCheckup={scheduleCheckup} isOilChange={true} />
                        ))
                }
            </div>
        </div>
    )
}

export default OilChange;
import { useEffect, useState } from "react"
import Select from "@rio-cloud/rio-uikit/Select"
import Card from "./card"
import { ScheduleCheckup } from "../../models/fleetManager/checkup"
import { getNextScheduledCheckups, getPreviousScheduledCheckups } from "../../services/fleetManager/periodicReviewsService"
import { Asset } from "../../models/fleetManager/asset"

interface ICheckupsProps {
    asset: Asset | null,
}

const Checkups = ({ asset }: ICheckupsProps) => {
    const [orderOption, setOrderOption] = useState<string[]>(['os'])
    const [orderOptions, ] = useState<any[]>([
        { id: "os", label: "Por ordem", selected: true },
        { id: "date", label: "Por data" },
    ]);

    const [previousCheckups, setPreviousCheckups] = useState<ScheduleCheckup[]>([]);
    const [nextCheckups, setNextCheckups] = useState<ScheduleCheckup[]>([]);

    useEffect(() => {
        if (asset) {
            setPreviousCheckups(getPreviousScheduledCheckups(asset.checkups));
            setNextCheckups(getNextScheduledCheckups(asset.checkups));
        }
    }, [asset]);

    return (
        <div className="revision-content">
            <div className="flex justify-between items-center actions-row">
                <button type="button" className="btn btn-default btn-icon-only">
                    <span className="rioglyph rioglyph-tachograph-download"></span>
                </button>
                <div className="form-group">
                    <div className="display-flex gap-10 align-items-end">
                        <div className="form-group">
                            <Select
                                className="select-form" bsSize="lg"
                                options={orderOptions}
                                value={orderOption}
                                onChange={(e) => setOrderOption([e.id])}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {previousCheckups.length > 0 && <div className="flex justify-between items-center mb-4 margin-top-15">
                <h3 className="text-normal text-size-16">
                    Revisões realizadas
                </h3>
            </div>}
            <div className="grid grid-cols-2 gap-6">
                {
                    previousCheckups.map((scheduleCheckup: ScheduleCheckup) => (
                        <Card scheduleCheckup={scheduleCheckup} />
                    ))
                }
            </div>

            {nextCheckups.length > 0 && <div className="flex justify-between items-center mb-4 margin-top-20">
                <h3 className="text-normal text-size-16">Próximas revisões</h3>
            </div>}
            <div className="grid grid-cols-2 gap-6 scrollable">
                {
                    nextCheckups.map((scheduleCheckup: ScheduleCheckup) => (
                        <Card scheduleCheckup={scheduleCheckup} />
                    ))
                }
            </div>
        </div>
    )
}

export default Checkups;
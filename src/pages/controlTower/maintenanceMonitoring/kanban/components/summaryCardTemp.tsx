import { useState } from "react";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import { MechanicalService } from "../../../../../models/mechanicalService";
import SummaryDialog from "../dialogs/summaryDialog";

interface ISummaryCardTempProps {
    mechanicalService: MechanicalService;
    setService: (service: MechanicalService) => void;
    setMechanicalServiceStepValue: (step: MechanicalServiceSteps, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    changeStep: (service: MechanicalService, from: MechanicalServiceSteps, to: MechanicalServiceSteps) => Promise<boolean>;
}

const SummaryCardTemp = (props: ISummaryCardTempProps) => {
    const [showSummaryDialog, setShowSummaryDialog] = useState(false);

    return (
        <>
            <div
                onClick={() => setShowSummaryDialog(true)}
                className="flex flex-col gap-2 text-left"
            >
                <div>
                    <div className="flex justify-between">
                        <div>{props.mechanicalService.vehicleName}</div>
                        <div>{props.mechanicalService.serviceCriticality}</div>
                    </div>
                    <hr />
                    <div className="flex justify-between">
                        <div>
                            {props.mechanicalService.chassis}
                        </div>
                        <div>
                            {props.mechanicalService.licensePlate}
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            {props.mechanicalService.odometer}
                        </div>
                        <div>
                            {props.mechanicalService.hourmeter}
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <div>
                            {props.mechanicalService.estimatedCompletionTime}
                        </div>
                        <div>
                            {props.mechanicalService.completionTime}
                        </div>
                    </div>
                </div>
            </div>

            <SummaryDialog
                showDialog={showSummaryDialog}
                onClose={() => setShowSummaryDialog(false)}
                service={props.mechanicalService}
                setService={props.setService}
                setStepValue={props.setMechanicalServiceStepValue}
                isValidStep={props.isValidStep}
                loading={props.loading}
                save={props.save}
            />
        </>
    )
}

export default SummaryCardTemp;
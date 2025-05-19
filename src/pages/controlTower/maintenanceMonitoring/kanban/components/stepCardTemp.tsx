import { useState } from "react";
import { MechanicalService, MechanicalServiceStep } from "../../../../../models/mechanicalService";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import { formatMilisecondsInDaysHoursMinutes } from "../../../../../utils/dateUtils";
import StepFormDialog from "../dialogs/stepFormDialog";

interface IStepTempProps {
    mechanicalService: MechanicalService;
    step: MechanicalServiceStep;
    setService: (service: MechanicalService) => void;
    setMechanicalServiceStepValue: (step: MechanicalServiceSteps, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    changeStep: (service: MechanicalService, from: MechanicalServiceSteps, to: MechanicalServiceSteps) => Promise<boolean>;
}

const StepCardTemp = (props: IStepTempProps) => {

    const [showFormDialog, setShowFormDialog] = useState(false);

    const checkOutAt = props.step.checkHistory.length > 0 ? props.step.checkHistory[props.step.checkHistory.length - 1].checkOutAt : undefined;
    const completionTime = checkOutAt ? props.step.checkHistory.reduce((acc: number, curr: any) => {
        return acc + (curr.checkOutAt.getTime() - curr.checkInAt.getTime());
    }, 0) : undefined;

    const isCompleted = checkOutAt !== undefined && checkOutAt !== null;
    const isInProgress = (checkOutAt === undefined || checkOutAt === null) && props.step.checkHistory.length > 0;
    const isOpen = props.step.checkHistory.length === 0;

    return (
        <>
            <div
                onClick={() => setShowFormDialog(true)}
                className="flex flex-col gap-2 text-left"
            >
                <div>
                    Início: {props.step.checkHistory[0].checkInAt.toLocaleString()}
                </div>
                <div>
                    Conclusão: {props.step.checkHistory[props.step.checkHistory.length - 1].checkOutAt?.toLocaleString()}
                </div>
                <div>
                    Tempo estimado: {props.step.estimatedCompletionTime}
                </div>
                <div>
                    Tempo de conclusão: {completionTime ? formatMilisecondsInDaysHoursMinutes(completionTime) : ''}
                </div>

                {isCompleted && <div>
                    Concluído
                </div>}
                {isInProgress && <div>
                    Em andamento
                </div>}
                {isOpen && <div>
                    Não iniciado
                </div>}
            </div>

            <StepFormDialog
                showDialog={showFormDialog}
                onClose={() => setShowFormDialog(false)}
                service={props.mechanicalService}
                step={props.step}
                setService={props.setService}
                setStepValue={props.setMechanicalServiceStepValue}
                isValidStep={props.isValidStep}
                loading={props.loading}
                save={props.save}
                disabledAllFields={!!props.step.checkHistory[props.step.checkHistory.length - 1]?.checkOutAt}
                changeStep={props.changeStep}
            />
        </>
    )
}

export default StepCardTemp;
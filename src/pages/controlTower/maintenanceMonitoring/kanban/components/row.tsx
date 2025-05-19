import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import { MechanicalService } from "../../../../../models/mechanicalService";
import { mechanicalServiceSteps } from "../../../../../hooks/useMechanicalService";
import StepTemp from "./stepTemp";

interface IRowProps {
    mechanicalService: MechanicalService;   
    setService: (service: MechanicalService) => void;
    setMechanicalServiceStepValue: (step: MechanicalServiceSteps, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    changeStep: (service: MechanicalService, from: MechanicalServiceSteps, to: MechanicalServiceSteps) => Promise<boolean>;
}

const Row = (props: IRowProps) => {
    return (
        <>
            <tr key={props.mechanicalService.id}>
                {
                    mechanicalServiceSteps.map((step, index) => {
                        const stepFound = props.mechanicalService.steps?.find((s) => s.step === step.step);

                        return index === 0 ?
                            (
                                // TODO: Inserir componente de card com detalhes do serviço
                                <td key={index} className="border border-gray-300 p-2 text-center text-sm">
                                    <div
                                        className="flex flex-col gap-2 text-left"
                                    >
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
                                </td>
                            ) :
                            (
                                // TODO: Inserir componente de card genérico
                                <td key={index} className="border border-gray-300 p-2 text-center text-sm">
                                    {stepFound ?
                                        <StepTemp
                                            mechanicalService={props.mechanicalService}
                                            step={stepFound}
                                            setService={props.setService}
                                            setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
                                            isValidStep={props.isValidStep}
                                            loading={props.loading}
                                            save={props.save}
                                            changeStep={props.changeStep}
                                        />
                                        : null}
                                </td>
                            )
                    })
                }
            </tr>
        </>
    )
}

export default Row;
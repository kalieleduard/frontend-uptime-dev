import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import { MechanicalService } from "../../../../../models/mechanicalService";
import { mechanicalServiceSteps } from "../../../../../hooks/useMechanicalService";

import StepCardTemp from "./stepCardTemp";
import SummaryCardTemp from "./summaryCardTemp";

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
                                    <SummaryCardTemp
                                        mechanicalService={props.mechanicalService}
                                        setService={props.setService}
                                        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
                                        isValidStep={props.isValidStep}
                                        loading={props.loading}
                                        save={props.save}
                                        changeStep={props.changeStep}
                                    />
                                </td>
                            ) :
                            (
                                // TODO: Inserir componente de card genérico
                                <td key={index} className="border border-gray-300 p-2 text-center text-sm">
                                    {stepFound ?
                                        <StepCardTemp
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
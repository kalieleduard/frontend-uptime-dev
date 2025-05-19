import Page from "../../Page";
import useMechanicalService, { mechanicalServiceSteps } from "../../../../hooks/useMechanicalService";
import { MechanicalService, MechanicalServiceStep } from "../../../../models/mechanicalService";
import { MechanicalServiceSteps } from "../../../../enums/mechanicalServiceSteps";
import Row from "./components/row";

export interface IForm {
    service: MechanicalService | null;
    setService: (service: MechanicalService) => void;
    step?: MechanicalServiceStep | null;
    setMechanicalServiceStepValue: (step: MechanicalServiceSteps, attr: string, value: any) => void;
    isValidStep: (requiredFields: string[]) => boolean;
    loading: boolean;
    save: () => Promise<boolean>;
    onClose: () => void;
    disabledAllFields?: boolean;
}

export interface IChildForm {
    hiddenFields: string[];
    disabledFields: string[];
    disabledAllFields?: boolean;
    service: MechanicalService | null;
    setService: (service: MechanicalService) => void;
    requiredFields: string[];
    step?: MechanicalServiceStep | null;
    setMechanicalServiceStepValue: (step: MechanicalServiceSteps, attr: string, value: any) => void;
}

const KanbanTemp = () => {
    const {
        mechanicalServiceList,
        setService,
        setMechanicalServiceStepValue,
        isValidStep,
        loading,
        save,
        changeStep,
    } = useMechanicalService();

    return (
        <Page>
            <>
                <div>Kanban</div>

                <table className="w-full border-collapse border border-gray-300">
                    <thead>
                        <tr>
                            {
                                mechanicalServiceSteps.map((step) => (
                                    <th key={step.step} className="border border-gray-300 p-2 text-center text-sm ">{step.label}</th>
                                ))
                            }
                        </tr>
                    </thead>
                    <tbody>
                        {
                            mechanicalServiceList.map((mechanicalService) => (
                                <Row
                                    key={mechanicalService.id}
                                    mechanicalService={mechanicalService}
                                    setService={setService}
                                    setMechanicalServiceStepValue={setMechanicalServiceStepValue}
                                    isValidStep={isValidStep}
                                    loading={loading}
                                    save={save}
                                    changeStep={changeStep}
                                />
                            ))
                        }
                    </tbody>
                </table>
            </>
        </Page>
    );
};

export default KanbanTemp;
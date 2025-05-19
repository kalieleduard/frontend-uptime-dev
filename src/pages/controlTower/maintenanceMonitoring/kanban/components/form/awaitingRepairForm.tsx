import { useState } from "react";
import { IForm } from "../../";
import VehicleChildForm from "./components/vehicleChildForm";
import { dealershipRequiredFields, vehicleRequiredFields, awaitingRepairStepRequiredFields } from "./utils/required-fields-by-step";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

const AwaitingRepairForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">Aguardando Reparo</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de aguardando reparo</div>

            <VehicleChildForm
                mechanicalService={props.mechanicalService}
                setMechanicalServiceValue={props.setMechanicalServiceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={vehicleRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <DealershipChildForm
                mechanicalService={props.mechanicalService}
                setMechanicalServiceValue={props.setMechanicalServiceValue}
                hiddenFields={[
                    'dealershipUniqueId',
                    'dealershipLocation',
                    'dealershipRepresentative',
                    'dealershipRegional',
                    'dealershipPhone',
                    'dealershipDemarcatedArea'
                ]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={dealershipRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <ServiceChildForm
                mechanicalService={props.mechanicalService}
                setMechanicalServiceValue={props.setMechanicalServiceValue}
                hiddenFields={[
                    'protocolOpenTime',
                    'country',
                    'driverLocation',
                    'mechanicLocation',
                    'towTruckLocation',
                    'secondDiagnosisReport',
                    'secondTroubleshootingReport',
                    'thirdDiagnosisReport',
                    'thirdTroubleshootingReport',
                    'fourthDiagnosisReport',
                    'fourthTroubleshootingReport',
                    'load',
                    'loadWeight',
                    'isCriticalLoad',
                    'dtcModules',
                    'partsStatus',
                    'serviceValidationChecklist',
                    'repairSolution',
                ]}
                disabledFields={[
                    'estimatedRepairTime',
                    'serviceCriticality',
                    'createdBy',
                    'checkIn',
                    'checkOut',
                    'occurrenceType',
                    'origin',
                    'load',
                    'loadWeight',
                    'isCriticalLoad',
                    'hasRelatedCall',
                    'isMainOccurrence',
                    'secondDiagnosisReport',
                    'secondTroubleshootingReport',
                    'tasNumber',
                    'tasStatus',
                    'parts',
                    'orderNumber',
                    'orderStatus',
                    'partsOrderDate',
                    'partsEstimatedDate',
                    'partsDeliveryDate',
                ]}
                disabledAllFields={props.disabledAllFields}
                requiredFields={awaitingRepairStepRequiredFields}
                step={props.step}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <hr className="my-6" />

            <div className="flex justify-end">
                <button
                    className={`btn btn-primary ${props.loading ? 'btn-loading disabled' : ''}`}
                    type="button"
                    onClick={async () => {
                        const success = await props.save();
                        if (success) {
                            props.onClose();
                        } else {
                            setShowErrorDialog(true);
                        }
                    }}
                    disabled={props.loading || !props.isValidStep(awaitingRepairStepRequiredFields) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de aguardando reparo. Por favor, tente novamente ou entre em contato com o suporte."
            />
        </div>
    );
}

export default AwaitingRepairForm;
import { useState } from "react";
import VehicleChildForm from "./components/vehicleChildForm";
import { dealershipRequiredFields, driverRequiredFields, displacementStepRequiredFields, vehicleRequiredFields } from "./utils/required-fields-by-step";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

import { IForm } from "../../";
import SuccessDialog from "../../../../../../components/dialogs/SuccessDialog";

const DisplacementForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">Deslocamento</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de deslocamento</div>

            <VehicleChildForm
                mechanicalService={props.mechanicalService}
                setMechanicalServiceValue={props.setMechanicalServiceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={vehicleRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <DriverChildForm
                mechanicalService={props.mechanicalService}
                setMechanicalServiceValue={props.setMechanicalServiceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={driverRequiredFields}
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
                    'partsStatus',
                    'secondDiagnosisReport',
                    'secondTroubleshootingReport',
                    'thirdDiagnosisReport',
                    'thirdTroubleshootingReport',
                    'fourthDiagnosisReport',
                    'fourthTroubleshootingReport',
                    'tasNumber',
                    'tasStatus',
                    'parts',
                    'orderNumber',
                    'orderStatus',
                    'partsOrderDate',
                    'partsEstimatedDate',
                    'partsDeliveryDate',
                    'serviceValidationChecklist',
                    'repairSolution',
                ]}
                disabledFields={[
                    'serviceCriticality',
                    'createdBy',
                    'checkIn',
                    'checkOut',
                    'dtcModules',
                    'estimatedRepairTime',
                    'occurrenceType',
                    'hasRelatedCall',
                    'isMainOccurrence',
                    'origin',
                    'load',
                    'loadWeight',
                    'isCriticalLoad'

                ]}
                disabledAllFields={props.disabledAllFields}
                requiredFields={displacementStepRequiredFields}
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
                            setShowSuccessDialog(true);
                        } else {
                            setShowErrorDialog(true);
                        }
                    }}
                    disabled={props.loading || !props.isValidStep(displacementStepRequiredFields) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de deslocamento. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Deslocamento salvo com sucesso"
                body="O deslocamento foi salvo com sucesso."
            />
        </div>
    );
}

export default DisplacementForm;
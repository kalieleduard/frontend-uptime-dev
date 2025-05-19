import { useState } from "react";
import { IForm } from "../../";
import VehicleChildForm from "./components/vehicleChildForm";
import { dealershipRequiredFields, vehicleRequiredFields, partsInTransitStepRequiredFields } from "./utils/required-fields-by-step";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import SuccessDialog from "../../../../../../components/dialogs/SuccessDialog";

const PartsInTransitForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    return (
        <div>
            <div className="text-size-h4 font-bold">Peças em Transito</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de peças em transito</div>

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
                requiredFields={partsInTransitStepRequiredFields}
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
                    disabled={props.loading || !props.isValidStep(partsInTransitStepRequiredFields) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de peças em transito. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Peças em transito salvas com sucesso"
                body="As peças em transito foram salvas com sucesso."
            />
        </div>
    );
}

export default PartsInTransitForm;
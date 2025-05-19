import { useState } from "react";
import { IForm } from "../../kanbanTemp";
import VehicleChildForm from "./components/vehicleChildForm";
import { dealershipRequiredFields, vehicleRequiredFields, customerOkStepRequiredFields } from "./utils/required-fields-by-step";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

const CustomerOkForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">Ok do Cliente</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de ok do cliente</div>

            <VehicleChildForm
                service={props.service}
                setService={props.setService}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={vehicleRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <DealershipChildForm
                service={props.service}
                setService={props.setService}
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
                service={props.service}
                setService={props.setService}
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
                    'parts',
                    'partsStatus',
                    'orderNumber',
                    'orderStatus',
                    'partsOrderDate',
                    'partsEstimatedDate',
                    'partsDeliveryDate',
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
                    'dtcModules',
                    'hasRelatedCall',
                    'isMainOccurrence',
                    'secondDiagnosisReport',
                    'secondTroubleshootingReport',
                    'tasNumber',
                    'tasStatus',
                ]}
                disabledAllFields={props.disabledAllFields}
                requiredFields={customerOkStepRequiredFields}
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
                    disabled={props.loading || !props.isValidStep(customerOkStepRequiredFields) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de ok do cliente. Por favor, tente novamente ou entre em contato com o suporte."
            />
        </div>
    );
}

export default CustomerOkForm;
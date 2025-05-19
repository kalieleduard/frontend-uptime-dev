import { useState } from "react";
import { IForm } from "../../kanbanTemp";
import VehicleChildForm from "./components/vehicleChildForm";
import { driverRequiredFields, dealershipRequiredFields, vehicleRequiredFields, screeningStepRequiredFields } from "./utils/required-fields-by-step";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

const ScreeningForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">Triagem</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de triagem</div>

            <VehicleChildForm
                service={props.service}
                setService={props.setService}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={vehicleRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <DriverChildForm
                service={props.service}
                setService={props.setService}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={driverRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <DealershipChildForm
                service={props.service}
                setService={props.setService}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={dealershipRequiredFields}
                setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
            />

            <ServiceChildForm
                service={props.service}
                setService={props.setService}
                hiddenFields={[
                    'estimatedCompletionTime',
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
                    'estimatedRepairTime',
                    'serviceCriticality',
                    'createdBy',
                    'checkIn',
                    'checkOut',
                    'occurrenceType',
                    'hasRelatedCall',
                    'isMainOccurrence',
                    'origin',
                    'load',
                    'loadWeight',
                    'isCriticalLoad',
                    'dtcModules',
                ]}
                requiredFields={screeningStepRequiredFields}
                disabledAllFields={props.disabledAllFields}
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
                    disabled={props.loading || !props.isValidStep(screeningStepRequiredFields) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de triagem. Por favor, tente novamente ou entre em contato com o suporte."
            />
        </div>
    )
}

export default ScreeningForm;
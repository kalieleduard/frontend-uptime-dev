import { useState } from "react";
import { IForm } from "../../";
import VehicleChildForm from "./components/vehicleChildForm";
import { requiredFieldsByStep } from "./utils/required-fields-by-step";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../components/dialogs/ErrorDialog";
import SuccessDialog from "../../../../components/dialogs/SuccessDialog";

const ThirdDiagnosisForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">3ª Diagnose</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de terceira diagnose</div>

            <VehicleChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={['assetId']}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={[]}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
                hasError={hasError}
            />

            <DealershipChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[
                    'dealershipId',
                    'dealershipUniqueId',
                    'dealershipLocation',
                    'dealershipRepresentative',
                    'dealershipRegional',
                    'dealershipPhone',
                    'dealershipDemarcatedArea'
                ]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={[]}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
                hasError={hasError}
            />

            <ServiceChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[
                    'timeOpenProtocol',
                    'country',
                    'driverCheckInDriver',
                    'mechanicLocation',
                    'towTruckLocation',
                    'vehiclePayloadType',
                    'vehicleMaximumPayload',
                    'vehicleCriticalPayload',
                    'tasNumber',
                    'tasStatus',
                    'partOrderParts',
                    'partOrderNumber',
                    'partOrderStatusOrder',
                    'partOrderDtOrder',
                    'partOrderDtEstimate',
                    'partOrderDtDeliveryEstimate',
                    'checklist',
                    'solutionProposed',
                ]}
                disabledFields={[
                    'estimateTimeRepair',
                    'criticality',
                    'createdBy',
                    'occurrenceType',
                    'source',
                    'modules',
                    'hasLink',
                    'mainOccurrence',
                    'boxSchedule',
                ]}
                disabledAllFields={props.disabledAllFields}
                requiredFields={requiredFieldsByStep.THIRD_DIAGNOSIS}
                step={props.step}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
                partners={props.partners}
                hasError={hasError}
            />

            <hr className="my-6" />

            {(props.persona !== 'MANAGER' && !props.finalized) && !props.hiddenSaveButton && <div className="flex justify-end">
                <button
                    className={`btn btn-primary ${props.loading ? 'btn-loading disabled' : ''}`}
                    type="button"
                    onClick={async () => {
                        if (!props.occurrence) return;
                        setHasError(!props.isValidStep(requiredFieldsByStep.THIRD_DIAGNOSIS));
                        const success = await props.save(props.occurrence);
                        if (success) {
                            setShowSuccessDialog(true);
                        } else {
                            setShowErrorDialog(true);
                        }
                    }}
                    disabled={props.loading || props.disabledAllFields}
                >Salvar</button>
            </div>}

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de terceiro diagnóstico. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Terceiro diagnóstico salvo com sucesso"
                body="O terceiro diagnóstico foi salvo com sucesso."
            />
        </div>
    );
}

export default ThirdDiagnosisForm;
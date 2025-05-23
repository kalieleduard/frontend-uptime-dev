import { useState } from "react";
import { IForm } from "../../";
import VehicleChildForm from "./components/vehicleChildForm";
import { dealershipRequiredFields, driverRequiredFields, vehicleRequiredFields } from "./utils/required-fields-by-step";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import { secondDiagnosisStepRequiredFields } from "./utils/required-fields-by-step";
import SuccessDialog from "../../../../../../components/dialogs/SuccessDialog";

const SecondDiagnosisForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">2ª Diagnose</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de segunda diagnose</div>

            <VehicleChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={vehicleRequiredFields}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <DriverChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={driverRequiredFields}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <DealershipChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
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
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <ServiceChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[
                    'timeOpenProtocol',
                    'country',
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
                    'vehiclePayloadType',
                    'vehicleMaximumPayload',
                    'vehicleCriticalPayload',
                    'modules',
                ]}
                disabledAllFields={props.disabledAllFields}
                requiredFields={secondDiagnosisStepRequiredFields}
                step={props.step}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <hr className="my-6" />

            <div className="flex justify-end">
                <button
                    className={`btn btn-primary ${props.loading ? 'btn-loading disabled' : ''}`}
                    type="button"
                    onClick={async () => {
                        if (!props.occurrence) return;
                        const success = await props.save(props.occurrence);
                        if (success) {
                            setShowSuccessDialog(true);
                        } else {
                            setShowErrorDialog(true);
                        }
                    }}
                    disabled={props.loading || !props.isValidStep(secondDiagnosisStepRequiredFields) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de segundo diagnóstico. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Segundo diagnóstico salvo com sucesso"
                body="O segundo diagnóstico foi salvo com sucesso."
            />
        </div>
    );
}

export default SecondDiagnosisForm;
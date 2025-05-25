import { useState } from "react";
import { IForm } from "../../";
import VehicleChildForm from "./components/vehicleChildForm";
import { requiredFieldsByStep } from "./utils/required-fields-by-step";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import SuccessDialog from "../../../../../../components/dialogs/SuccessDialog";

const ScreeningForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">Triagem</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de triagem</div>

            <VehicleChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={['assetId']}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={requiredFieldsByStep.VEHICLE}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <DriverChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={requiredFieldsByStep.DRIVER}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <DealershipChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[
                    'dealershipId',
                ]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={requiredFieldsByStep.DEALERSHIP}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <ServiceChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[
                    'estimatedTime',
                    'timeOpenProtocol',
                    'country',
                    'driverCheckInDriver',
                    'mechanicLocation',
                    'towTruckLocation',
                    'literatureDiagnosis',
                    'literatureTroubleshooting',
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
                    'hasLink',
                    'mainOccurrence',
                    'source',
                    'vehiclePayloadType',
                    'vehicleMaximumPayload',
                    'vehicleCriticalPayload',
                    'modules',
                ]}
                requiredFields={requiredFieldsByStep.SCREENING}
                disabledAllFields={props.disabledAllFields}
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
                    disabled={props.loading || !props.isValidStep(requiredFieldsByStep.SCREENING) || props.disabledAllFields}
                >Salvar</button>
            </div>

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar a etapa de triagem. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Triagem salva com sucesso"
                body="A triagem foi salva com sucesso."
            />
        </div>
    )
}

export default ScreeningForm;
import { useState } from "react";
import VehicleChildForm from "./components/vehicleChildForm";
import { requiredFieldsByStep } from "./utils/required-fields-by-step";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ServiceChildForm from "./components/serviceChildForm";
import ErrorDialog from "../../../../components/dialogs/ErrorDialog";
import SuccessDialog from "../../../../components/dialogs/SuccessDialog";
import { IForm } from "../../";
import { Occurrence } from "../../../../models/occurrence";
import { fieldsLabels } from "./utils/fields-labels";
import { OccurrenceStepEnum } from "../../../../enums/occurrenceStep";

const DisplacementForm = (props: IForm) => {

    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <div>
            <div className="text-size-h4 font-bold">Deslocamento</div>
            <div className="text-color-status-resting text-size-14">Atribua os dados para relacionar a etapa de deslocamento</div>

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

            <DriverChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[]}
                disabledFields={[]}
                disabledAllFields={true}
                requiredFields={requiredFieldsByStep.DRIVER}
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
                    'partOrderStatus',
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
                    'criticality',
                    'createdBy',
                    'modules',
                    'estimateTimeRepair',
                    'occurrenceType',
                    'hasLink',
                    'mainOccurrence',
                    'source',
                    'vehiclePayloadType',
                    'vehicleMaximumPayload',
                    'vehicleCriticalPayload',
                    'serviceBaySchedule',
                ]}
                disabledAllFields={props.disabledAllFields}
                requiredFields={requiredFieldsByStep.DISPLACEMENT}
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
                        setHasError(!props.isValidStep(requiredFieldsByStep.DISPLACEMENT));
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
                body="Ocorreu um erro ao salvar a etapa de deslocamento. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Deslocamento salvo com sucesso"
                body={<div className="space-y-4">
                    <div>O deslocamento foi salvo com sucesso.</div>
                    {hasError && (
                        <>
                            <div>É necessário preencher todos os campos obrigatórios para avançar/retroceder de etapa.</div>
                            <div>Campos obrigatórios não preenchidos:</div>
                            <ul className="list-disc list-inside">
                                {props.getNotFilledRequiredFields(requiredFieldsByStep.DISPLACEMENT, props.occurrence ?? {} as Occurrence)
                                    .map((field: string) => <li key={field}>{fieldsLabels[field as keyof typeof fieldsLabels]}</li>)}
                            </ul>
                        </>
                    )}
                </div>}
                footer={
                    <button className="btn btn-primary" disabled={hasError || !props.changeStep || !props.occurrence} onClick={() => {
                        props.changeStep!(props.occurrence!, OccurrenceStepEnum.DISPLACEMENT, OccurrenceStepEnum.SECOND_DIAGNOSIS);
                        setShowSuccessDialog(false);
                        props.onClose();
                    }}>Avançar etapa</button>
                }
            />
        </div>
    );
}

export default DisplacementForm;
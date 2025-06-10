import { useState } from "react";
import VehicleChildForm from "./components/vehicleChildForm";
import DriverChildForm from "./components/driverChildForm";
import DealershipChildForm from "./components/dealershipChildForm";
import ActivationCard from "./components/activationCard";
import { requiredFieldsByStep } from "./utils/required-fields-by-step";
import ErrorDialog from "../../../../components/dialogs/ErrorDialog";
import ServiceChildForm from "./components/serviceChildForm";
import SuccessDialog from "../../../../components/dialogs/SuccessDialog";
import CallFormBoxSchedule from "./components/callFormBoxSchedule";
import { IForm } from "../..";

const CallForm = (props: IForm) => {
    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);

    // Garante valores booleanos para evitar erros TS2322
    const finalized = props.finalized ?? false;
    const loading = props.loading ?? false;
    const disabledAllFields = props.disabledAllFields ?? false;

    return (
        <div>
            <div className="text-size-h4 font-bold">Chamado</div>
            <div className="text-color-status-resting text-size-14">
                Atribua os dados para relacionar a etapa de chamado
            </div>

            <VehicleChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={["assetId"]}
                disabledFields={[]}
                requiredFields={requiredFieldsByStep.VEHICLE}
                disabledAllFields={disabledAllFields}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <DriverChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[]}
                disabledFields={[]}
                requiredFields={requiredFieldsByStep.DRIVER}
                disabledAllFields={disabledAllFields}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />

            <DealershipChildForm
                occurrence={props.occurrence}
                setOccurrence={props.setOccurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[]}
                disabledFields={["dealershipName", "dealershipDn"]}
                requiredFields={requiredFieldsByStep.DEALERSHIP}
                disabledAllFields={disabledAllFields}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />
            {/* Adicionando o componente de agendamento de box */}
            <CallFormBoxSchedule
                occurrence={props.occurrence}
                disabledAllFields={disabledAllFields}
                step={props.step}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
                save={props.save}
            />

            <ServiceChildForm
                occurrence={props.occurrence}
                setOccurrenceValue={props.setOccurrenceValue}
                hiddenFields={[
                    "estimatedTime",
                    "partOrderStatus",
                    "osNumber",
                    "osDtOpenAt",
                    "driverCheckInDriver",
                    "mechanicLocation",
                    "towTruckLocation",
                    "literatureDiagnosis",
                    "literatureTroubleshooting",
                    "tasNumber",
                    "tasStatus",
                    "partOrderParts",
                    "partOrderNumber",
                    "partOrderStatusOrder",
                    "partOrderDtOrder",
                    "partOrderDtEstimate",
                    "partOrderDtDeliveryEstimate",
                    "checklist",
                    "solutionProposed",
                ]}
                disabledFields={["createdBy", "dtStart", "dtEnd"]}
                requiredFields={requiredFieldsByStep.CALL}
                step={props.step}
                disabledAllFields={disabledAllFields}
                setOccurrenceStepValue={props.setOccurrenceStepValue}
            />



            {props.occurrence?.activation && (
                <div className="mb-6 border rounded p-6">
                    <ActivationCard occurrence={props.occurrence} />
                </div>
            )}

            <hr className="my-6" />

            {(props.persona !== "MANAGER" && !finalized) && (
                <div className="flex justify-end">
                    <button
                        className={`btn btn-primary ${loading ? "btn-loading disabled" : ""}`}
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
                        disabled={loading || disabledAllFields}
                    >
                        Salvar {props.finalized?.toString()}
                    </button>
                </div>
            )}

            <ErrorDialog
                show={showErrorDialog}
                onClose={() => setShowErrorDialog(false)}
                title="Erro ao salvar"
                body="Ocorreu um erro ao salvar o chamado. Por favor, tente novamente ou entre em contato com o suporte."
            />

            <SuccessDialog
                show={showSuccessDialog}
                onClose={() => setShowSuccessDialog(false)}
                title="Chamado salvo com sucesso"
                body="O chamado foi salvo com sucesso."
            />
        </div>
    );
};

export default CallForm;

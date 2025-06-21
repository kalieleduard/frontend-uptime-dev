import { Select } from "@rio-cloud/rio-uikit";
import { useState } from "react";
import ErrorDialog from "../../../../dialogs/ErrorDialog";
import SuccessDialog from "../../../../dialogs/SuccessDialog";
import { Occurrence, OccurrenceDispatch } from "../../../../../models/occurrence";

const optionsOccurrenceType = [
  { id: "ASSISTANCE", label: "Socorro Mecânico" },
  { id: "WINCH", label: "Guincho" },
];

const optionsPayer = [
  { id: "VOKS", label: "Voks | Total" },
  { id: "OTHER", label: "Outro" },
];

const optionsReleasePayment = [
  { id: "true", label: "Sim" },
  { id: "false", label: "Não" },
];

interface TriggerFormProps {
  occurrence?: Occurrence | null;
  addDispatch?: (occurrence: Occurrence, dispatch: OccurrenceDispatch) => Promise<{wasCreated: boolean, error?: string, dispatch?: OccurrenceDispatch}>;
  updateDispatchList: (dispatch: OccurrenceDispatch) => void;
}

const TriggerForm = (props: TriggerFormProps) => {
  
  const [loading, setLoading] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [errorDialogBody, setErrorDialogBody] = useState<string>("");
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const [triggerForm, setTriggerForm] = useState<{
    occurrenceType?: string;
    payer?: string;
    releasePayment?: string;
  }>({
    occurrenceType: undefined,
    payer: undefined,
    releasePayment: undefined,
  });
  
  return (
    <>
      <div className="flex justify-between w-full gap-6 items-end my-6 p-6 pb-0 border rounded">
        <div className="form-group form-group-lg w-full">
          <label className="truncate">Tipo de ocorrência*</label>
          <Select
            id="1"
            placeholder="Selecione o tipo de ocorrência   "
            options={optionsOccurrenceType}
            onChange={(value) => setTriggerForm({ ...triggerForm, occurrenceType: value?.id })}
          />
        </div>

        <div className="form-group form-group-lg w-full">
          <label className="truncate">Fonte pagadora*</label>
          <Select
            id="1"
            placeholder="Selecione"
            options={optionsPayer}
            onChange={(value) => setTriggerForm({ ...triggerForm, payer: value?.id })}
          />
        </div>

        <div className="form-group form-group-lg w-full">
          <label className="truncate">Liberar pagamento*</label>
          <Select
            id="1"
            placeholder="Selecione"
            options={optionsReleasePayment}
            onChange={(value) => setTriggerForm({ ...triggerForm, releasePayment: value?.id })}
          />
        </div>

        <div className="form-group form-group-lg w-full">
          <button
            className={`btn btn-lg btn-default w-full ${loading ? "btn-loading disabled" : ""}`}
            disabled={loading || !triggerForm.occurrenceType || !triggerForm.payer || !triggerForm.releasePayment}
            onClick={async () => {
              if(!props.occurrence || !props.addDispatch) {
                setShowErrorDialog(true);
                setErrorDialogBody("Ocorrência não encontrada");
                return;
              }

              setLoading(true);
              const {wasCreated, error, dispatch} = await props.addDispatch(props.occurrence, {
                occurrenceType: triggerForm.occurrenceType,
                payer: triggerForm.payer,
                authorizePayment: triggerForm.releasePayment === "true",
              });
              if(wasCreated) {
                setShowSuccessDialog(true);
                props.updateDispatchList({...dispatch!, status: "Aguardando concessionária"});
              } else {
                setShowErrorDialog(true);
                setErrorDialogBody(error ?? "Erro ao atribuir acionamento");
              }
              setLoading(false);
            }}
          >
            Atribuir novo acionamento
          </button>
        </div>
      </div>

      <ErrorDialog
        show={showErrorDialog}
        onClose={() => setShowErrorDialog(false)}
        title="Erro ao atribuir acionamento"
        body={errorDialogBody}
      />

      <SuccessDialog
        show={showSuccessDialog}
        onClose={() => setShowSuccessDialog(false)}
        title="Acionamento atribuído com sucesso"
        body="O acionamento foi atribuído com sucesso."
      />
    </>
  );
};

export default TriggerForm;

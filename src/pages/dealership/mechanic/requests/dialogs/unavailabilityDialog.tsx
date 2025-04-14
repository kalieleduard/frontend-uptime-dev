import { Dialog } from "@rio-cloud/rio-uikit";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";
import Select from "@rio-cloud/rio-uikit/Select";

export interface IInfoDialogProps {
  assistance?: MechanicalAssistance;
  showInfoDialog: boolean;
  setShowInfoDialog: (show: boolean) => void;
}

const options1 = [
  { id: "1", label: "Option 1" },
  { id: "2", label: "Option 2" },
  { id: "3", label: "Option 3" },
  { id: "4", label: "Option 4" },
  { id: "5", label: "Option 5" },
  { id: "6", label: "Option 6" },
  { id: "7", label: "Option 7" },
  { id: "8", label: "Option 8" },
  { id: "9", label: "Option 9" },
  { id: "10", label: "Option 10" },
];

const UnavailabilityDialog = (props: IInfoDialogProps) => {
  return (
    <Dialog
      show={props.showInfoDialog}
      title="Indisponibilidade"
      body={
        <div className="resume-container">
          <div className="row">
            <div className="col-12 w-full form-group">
              <label
                className="text-medium text-size-14 text-color-darkest"
                htmlFor="1"
              >
                Motivo da indisponibilidade
              </label>
              <Select
                id="1"
                placeholder="Selecione..."
                options={options1}
                className="test-className"
                btnClassName="test-btnClassName"
                dropdownClassName="test-dropdownClassName"
                bsSize="lg"
              />
            </div>
          </div>
          <div className="row">
            <div className="col-12 w-full form-group">
              <label
                className="text-medium text-size-14 text-color-darkest"
                htmlFor="textArea"
              >
                Parecer
              </label>
              <textarea
                className="form-control"
                rows={4}
                id="textArea"
              ></textarea>
            </div>
          </div>
          <div className="row">
            <div className="col-12 w-full flex flex-col form-group">
              <span className="text-color-darkest text-size-16">
                Você está prestes a recusar a agenda solicitada
              </span>
              <span className="text-color-darkest text-size-16 mt-1">
                Deseja continuar mesmo assim?
              </span>
            </div>
          </div>
        </div>
      }
      footer={
        <div className="flex justify-end py-5">
          <button
            className="btn mr-2 border-none text-medium text-color-primary text-size-16"
            onClick={() => props.setShowInfoDialog(false)}
          >
            Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => props.setShowInfoDialog(false)}
          >
            Continuar
          </button>
        </div>
      }
      onEsc={() => props.setShowInfoDialog(false)}
      onClose={() => props.setShowInfoDialog(false)}
      bsSize={Dialog.SIZE_MD}
      showCloseButton
    />
  );
};

export default UnavailabilityDialog;

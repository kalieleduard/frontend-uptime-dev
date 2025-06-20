import { Dialog } from "@rio-cloud/rio-uikit";
import { Select } from "@rio-cloud/rio-uikit";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface CancelTriggerDialogProps {
  open: boolean;
  onClose: () => void;
}

const options1 = [
  { id: "1", label: "Não possui recursos" },
  { id: "2", label: "Não possui peças" },
  { id: "3", label: "Não possui técnico" },
  { id: "4", label: "Outro" }, // id corrigido (estava repetido)
];

const CancelTriggerDialog = (props: CancelTriggerDialogProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [parecer, setParecer] = useState<string>("");

  const isFormValid = selectedOption !== null && parecer.trim() !== "";

  return (
    <Dialog
      show={props.open}
      onClose={props.onClose}
      showCloseButton
      bsSize={Dialog.SIZE_MD}
    >
      <>
        <Dialog.Title title={"Indisponibilidade"} />
        <Dialog.Body>
          <div className="cancel-content flex flex-col">
            <div className="form-group form-group-lg w-full">
              <label className="truncate">Motivo da indisponibilidade</label>
              <Select
                id="1"
                placeholder="Selecione o tipo de ocorrência"
                options={options1}
                onChange={(option: any) =>
                  setSelectedOption(option?.id ?? null)
                }
              />
            </div>

            <div className="form-group form-group-lg w-full">
              <label className="!font-bold" htmlFor="textParecer">
                Parecer
              </label>
              <textarea
                className="form-control !h-[100px]"
                id="textParecer"
                value={parecer}
                onChange={(e) => setParecer(e.target.value)}
              ></textarea>
            </div>

            <hr />

            <div className="flex flex-col gap-6 py-[10px]">
              <span className="text-size-14 text-color-dark">
                Você está prestes a recusar a agenda solicitada
              </span>
              <span className="text-size-14 text-color-dark">
                Deseja continuar mesmo assim?
              </span>
            </div>
          </div>
        </Dialog.Body>
        <Dialog.Footer>
          <div className="flex items-center justify-end py-[10px]">
            <div className="flex items-center gap-6">
              <p
                className="text-bold text-size-16 cursor-pointer text-color-primary"
                onClick={props.onClose}
              >
                Voltar
              </p>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isFormValid}
              >
                Continuar
              </button>
            </div>
          </div>
        </Dialog.Footer>
      </>
    </Dialog>
  );
};

export default CancelTriggerDialog;

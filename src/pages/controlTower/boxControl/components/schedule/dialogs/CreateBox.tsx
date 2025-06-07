import React, { useState } from "react";
import Dialog from "@rio-cloud/rio-uikit/Dialog";
import Button from "@rio-cloud/rio-uikit/Button";

interface BoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  name: string;
  setName: (value: string) => void;
}

const BoxModal: React.FC<BoxModalProps> = ({
  isOpen,
  onClose,
  onSave,
  name,
  setName,
}) => {
  const [hasError, setHasError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || name.trim() === "") {
      setHasError(true);
      return;
    }

    onSave(name);
    setHasError(false);
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setHasError(false);
  };

  return (
    <Dialog show={isOpen} onClose={onClose} showCloseButton bsSize="md">
      <form onSubmit={handleSubmit}>
        <Dialog.Title title="Criar Box" />

        <Dialog.Body>
          <div className="form-group">
            <label htmlFor="boxName" className="text-size-14">
              Nome
            </label>
            <input
              id="boxName"
              name="boxName"
              className={`form-control h-[44px] ${
                hasError ? "border border-danger" : ""
              }`}
              placeholder="Digite o nome do box"
              value={name}
              onChange={handleInputChange}
              required
            />
            {hasError && (
              <p className="text-danger text-sm mt-1">O nome é obrigatório.</p>
            )}
          </div>
        </Dialog.Body>

        <Dialog.Footer>
          <Button bsStyle="primary" type="submit">
            Salvar
          </Button>
        </Dialog.Footer>
      </form>
    </Dialog>
  );
};

export default BoxModal;

import { Dialog } from "@rio-cloud/rio-uikit";

interface IDeleteDialogProps {
    showDialog: boolean;
    dialogContent: string;
    handleClose: () => void;
    handleConfirmCancel: () => void;
    handleReschedule: (id: string) => void;
}

const DeleteDialog = ({
    showDialog,
    dialogContent,
    handleClose,
    handleConfirmCancel,
    handleReschedule
}: IDeleteDialogProps) => {
    return (
        <Dialog
            show={showDialog}
            onClose={handleClose}
            showCloseButton
            bsSize={Dialog.SIZE_SM}
        >
            {dialogContent === "confirmCancel" && (
                <>
                    <Dialog.Title title={"Cancelar agendamento"} />
                    <Dialog.Body>
                        <div className="cancel-content flex flex-col">
                            <span className="text-color-darker text-size-16 text-normal">
                                Você realmente gostaria de cancelar ou reagendar?
                            </span>
                            <span className="text-color-darker text-bold text-size-18 padding-top-10">
                                Atenção!
                            </span>
                            <span
                                style={{ color: "#E36E19" }}
                                className="text-size-16 padding-top-5"
                            >
                                Após cancelar, essa ação não poderá ser desfeita.
                            </span>
                        </div>
                    </Dialog.Body>
                    <Dialog.Footer>
                        <div className="flex items-center justify-between">
                            <p
                                className="text-bold text-size-16 cursor-pointer text-color-primary"
                                onClick={handleClose}
                            >
                                Voltar
                            </p>
                            <div className="flex gap-6">
                                <button
                                    type="button"
                                    className="btn btn-default"
                                    onClick={handleConfirmCancel}
                                >
                                    Cancelar agendamento
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => {
                                        handleReschedule;
                                    }}
                                >
                                    Reagendar
                                </button>
                            </div>
                        </div>
                    </Dialog.Footer>
                </>
            )}

            {dialogContent === "success" && (
                <>
                    <Dialog.Title title={"Agendamento Cancelado"} />
                    <Dialog.Body>
                        <div className="cancel-content flex flex-col">
                            <span className="text-size-14 text-normal info-cancel">
                                Cancelamento realizado com sucesso
                            </span>
                            <span className="text-color-darker text-bold text-size-18 padding-top-10">
                                Atenção!
                            </span>
                            <span
                                style={{ color: "#B42318" }}
                                className="text-size-16 padding-top-5"
                            >
                                Essa ação não pode ser desfeita.
                            </span>
                        </div>
                    </Dialog.Body>
                    <Dialog.Footer>
                        <p
                            onClick={handleClose}
                            className="text-bold text-size-16 cursor-pointer text-color-primary"
                        >
                            Fechar
                        </p>
                    </Dialog.Footer>
                </>
            )}
        </Dialog>
    )
}

export default DeleteDialog;
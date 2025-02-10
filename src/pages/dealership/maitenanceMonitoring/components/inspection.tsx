import { useEffect, useState } from "react";
import { RadioButton } from "@rio-cloud/rio-uikit";
import FilePicker from '@rio-cloud/rio-uikit/FilePicker';
import { Asset } from "../../../../models/dealership/asset";
import { InspectionChecklistDialog } from "../dialogs/inspectionChecklistDialog";
import { TicketInspection, TicketRequest } from "../../../../models/ticket";
import { downloadTicketImage, fetchTicketImages, ITicketFile, removeTicketImage, uploadTicketImage } from "../../../../api/ticket";
import { Scheduling } from "../../../../models/dealership/schedule";
import ErrorDialog from "../../../../components/ErrorDialog";
import ConfirmDialog from "../../../../components/ConfirmDialog";

const accept = {
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
    "image/svg": [],
};

interface IInspectionProps {
    ticketId?: string | undefined;
    inspection?: TicketInspection | undefined;
    setInspection: (inspection: TicketInspection) => void;
    scheduling?: Scheduling | undefined;
    request: TicketRequest | undefined;
}

const Inspection = ({ ticketId, inspection, setInspection, scheduling, request }: IInspectionProps) => {

    const [file, setFile] = useState<ITicketFile | undefined>();
    const [uploadErrorMessage, setUploadErrorMessage] = useState<string | undefined>();

    useEffect(() => {
        const fetchData = async () => {
            if (inspection && ticketId) {
                const images = await fetchTicketImages({ ticketId: ticketId, step: 'INSPECTION' })
                setFile(images[0]);
            };
        }

        fetchData();
    }, [ticketId]);

    const [checklistDialog, setChecklistDialog] = useState(false);

    return (
        <div>
            <div className="display-grid gap-20 grid-cols-4">
                <div className="form-group">
                    <label htmlFor="checkinDate">Check-in</label>
                    <input
                        id="checkin"
                        className="form-control"
                        type="text"
                        placeholder="--/--/----"
                        disabled
                        value={inspection?.checkIn?.toLocaleDateString('pt-BR')}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="checkinHour">Hora</label>
                    <input
                        id="hora-checkin"
                        className="form-control"
                        type="text"
                        placeholder="--:--"
                        disabled
                        value={inspection?.checkIn?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="checkoutDate">Check-out</label>
                    <input
                        id="checkout"
                        className="form-control"
                        type="text"
                        placeholder="--/--/----"
                        disabled
                        value={inspection?.checkOut?.toLocaleDateString('pt-BR')}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="checkoutHour">Hora</label>
                    <input
                        id="hora-checkout"
                        className="form-control"
                        type="text"
                        placeholder="--:--"
                        disabled
                        value={inspection?.checkOut?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    />
                </div>
            </div>

            <div className="display-grid gap-20 grid-cols-4">
                <div className="display-grid gap-20 grid-cols-2">
                    <div>
                        <label>Validação do Serviço está OK?</label>
                        <div>
                            <RadioButton
                                name='isServiceValid' inline
                                checked={inspection?.serviceValidation}
                                onChange={() => setInspection({ ...inspection, serviceValidation: true })}
                                disabled={!inspection?.checkIn || !!inspection?.checkOut}
                            >Sim</RadioButton>
                            <RadioButton
                                name='isServiceValid' inline
                                checked={!inspection?.serviceValidation}
                                onChange={() => setInspection({ ...inspection, serviceValidation: false })}
                                disabled={!inspection?.checkIn || !!inspection?.checkOut}
                            >Não</RadioButton>
                        </div>
                    </div>
                    <button type="button" className="btn btn-secondary margin-top-25" onClick={() => setChecklistDialog(true)}>
                        <span className="rioglyph rioglyph-time-alt" aria-hidden="true">
                        </span>
                        <span className="text-bold">Checklist</span>
                    </button>
                </div>

                <div className="form-group">
                    <label htmlFor="fanceInHour">Tempo Estimado</label>
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-time">
                            </span>
                        </span>
                        <input
                            id="fanceInHour"
                            className="form-control"
                            type="text"
                            value={inspection?.estimatedTime}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '').slice(0, 4);
                                const formattedValue = value.replace(/(\d{2})(\d{2})/, '$1:$2');
                                setInspection({ ...inspection, estimatedTime: formattedValue });
                            }}
                            disabled={!inspection?.checkIn || !!inspection?.checkOut}
                        />
                    </div>
                </div>
            </div>

            <div className="form-group ">
                <label htmlFor="textArea">Relato</label>
                <textarea
                    className="form-control"
                    rows={3} id="textArea" placeholder="Descritivo"
                    value={inspection?.report}
                    onChange={(e) => setInspection({ ...inspection, report: e.target.value })}
                    disabled={!inspection?.checkIn || !!inspection?.checkOut}
                />
            </div>

            <div>
                <label>Inspeção Visual</label>
                <div>
                    {
                        !!!inspection?.checkOut &&
                        !file &&
                        !(!inspection?.checkIn || !!inspection?.checkOut) &&
                        <FilePicker
                            displayMode='dropzone'
                            className='margin-bottom-20'
                            onPick={async (acceptedFiles: FileList | null) => {
                                const filePicked = acceptedFiles?.[0];
                                if (acceptedFiles?.[0] && ticketId) {
                                    const uploaded = await uploadTicketImage({ ticketId: ticketId, imageFile: acceptedFiles[0], step: 'INSPECTION' });
                                    if (!uploaded) return setUploadErrorMessage('Arquivo invalido. Erro ao realizar o upload, verifique o arquivo e tente novamente.');
                                    setFile(
                                        filePicked ?
                                            {
                                                name: filePicked.name,
                                                updatedAt: new Date(filePicked.lastModified).toLocaleDateString('pt-BR'),
                                                contentType: filePicked.type,
                                                contentSize: filePicked.size
                                            }
                                            : undefined
                                    );
                                }
                            }}
                            multiple={false}
                            accept={accept}
                        >
                            {dropArea}
                        </FilePicker>
                    }
                    <FilePreview file={file} ticketId={ticketId} removeFile={() => setFile(undefined)} disabled={!inspection?.checkIn || !!inspection?.checkOut} />
                </div>

                <ErrorDialog
                    show={!!uploadErrorMessage}
                    title={"Erro ao fazer upload"}
                    body={uploadErrorMessage ?? ''}
                    onClose={() => setUploadErrorMessage(undefined)}
                />
            </div>

            <InspectionChecklistDialog
                showDialog={checklistDialog}
                onClose={() => setChecklistDialog(false)}
                services={request?.checkupChecklist ?? []} setServices={(servicesUpdated) => request!.checkupChecklist = servicesUpdated}
                asset={scheduling?.asset ?? {} as Asset}
            />
        </div>
    )
}

const dropArea = ({ isDragActive }: { isDragActive: boolean }) => (
    <div
        className={`
            rounded border border-style-dashed border-color-gray bg-lightest text-size-14
            text-center text-color-darker opacity-50 padding-25 cursor-pointer
        `}
    >
        <span className='rioglyph rioglyph-files text-size-200pct opacity-50 margin-top-20' />
        <div className='margin-top-10'>
            {isDragActive ? 'Jogue os arquivos aqui ...' : 'Arraste arquivos de imagem para cá ou clique para selecionar no computador'}
        </div>
    </div>
);

const FilePreview = (
    { file, ticketId, removeFile, disabled }:
        { file: ITicketFile | undefined, ticketId: string | undefined, removeFile: () => void, disabled: boolean }
) => {
    const [deleteFileDialog, setDeleteFileDialog] = useState<boolean>(false);

    return (
        <>
            <div
                className='panel panel-default margin-top-20 cursor-pointer'
                onClick={async () => {
                    if (ticketId && file) {
                        const response = await downloadTicketImage({ ticketId: ticketId, step: 'INSPECTION', filename: file.name });
                        const url = window.URL.createObjectURL(new Blob([response.data]));
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', file.name);
                        document.body.appendChild(link);
                        link.click();
                        link.parentNode?.removeChild(link);
                    }
                }}
            >
                <div className='panel-body'>
                    {file && (
                        <div className='flex justify-between'>
                            <div>
                                <div>
                                    <b>{`${file?.name}`}</b>
                                </div>
                                <div>tipo: {`${file?.contentType}`}</div>
                                <div>tamanho: {`${file?.contentSize}`}</div>
                                <div>data da última modificação: {`${file?.updatedAt}`}</div>
                                <div>caminho: {`${file?.name}`}</div>
                            </div>
                            {!disabled && (
                                <div
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setDeleteFileDialog(true);
                                    }}
                                >
                                    <span className='rioglyph rioglyph-remove' />
                                </div>
                            )}
                        </div>
                    )}
                    {!file && <div className='text-color-dark text-italic'>Nenhum arquivo</div>}
                </div>

            </div>
            <ConfirmDialog
                show={deleteFileDialog}
                title="Remover arquivo"
                body="Deseja realmente remover o arquivo?"
                onClose={() => setDeleteFileDialog(false)}
                onConfirm={async () => {
                    if (ticketId && file) {
                        const response = await removeTicketImage({ ticketId: ticketId, step: 'INSPECTION', filename: file.name });
                        if (response) {
                            removeFile();
                            setDeleteFileDialog(false);
                        }
                    }
                }}
            />
        </>
    )
};

export default Inspection;
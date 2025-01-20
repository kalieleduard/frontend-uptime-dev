import { useState } from "react";
import { Checkbox, Dialog, Divider, RadioButton } from "@rio-cloud/rio-uikit";
import FilePicker from '@rio-cloud/rio-uikit/FilePicker';
import { Asset } from "../../../../models/fleetManager/asset";

interface IChecklist {
    id: string;
    description: string;
    checked: boolean;
}
interface IService {
    service: string;
    checklist: IChecklist[];
}

const Inspection = () => {
    const checkin = new Date();
    const checkout = new Date();
    const estimatedTime = '00:30';
    const [file, setFile] = useState<File | undefined>();
    const [checklistDialog, setChecklistDialog] = useState(false);

    const checklist: IChecklist[] = [
        { id: '1', description: 'Verificar nível de óleo', checked: false },
        { id: '2', description: 'Verificar nível de água', checked: false },
        { id: '3', description: 'Verificar nível de combustível', checked: false },
        { id: '4', description: 'Verificar nível de freio', checked: false },
        { id: '5', description: 'Verificar nível de pneus', checked: false },
        { id: '6', description: 'Verificar nível de bateria', checked: false },
        { id: '7', description: 'Verificar nível de arrefecimento', checked: false },
        { id: '8', description: 'Verificar nível de direção', checked: false },
        { id: '9', description: 'Verificar nível de suspensão', checked: false },
    ];
    const services: IService[] = [
        {
            service: 'Trabalhos no interior do veículo',
            checklist,
        },
        {
            service: 'Trabalhos ao lado do veículo',
            checklist,
        },
    ]
    const asset: Asset = {
        id: '1',
        name: 'VW 24-250',
        model: 'VW 24-250',
        chassis: '9BWZZZ377VT004251',
        year: 2021,
        licensePlate: 'ABC1234',
        odometer: 10000,
        hourmeter: 500,
        plans: [],
        madeCheckups: [],
        nextCheckups: [],
        nextOilChangeCheckups: [],
        nextCheckup: undefined,
        checkupActions: 0,
        score: 0,
        groupName: 'Grupo 1',
        groups: ['Grupo 1'],
        warrantyStatus: 'Ativa',
        status: 'Ativo',
        geoLocation: undefined,
        campaigns: {
            list: [],
            number: 0,
        }
    }

    return (
        <div>
            <div className="display-grid gap-20 grid-cols-4">
                <div className="form-group">
                    <label htmlFor="fanceInDate">Check-in</label>
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-calendar">
                            </span>
                        </span>
                        <input id="fanceInDate" className="form-control" type="text" disabled value={checkin.toLocaleDateString('pt-BR')} />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="fanceInHour">Hora</label>
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-time">
                            </span>
                        </span>
                        <input id="fanceInHour" className="form-control" type="text" disabled value={checkin.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="fanceInDate">Check-out</label>
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-calendar">
                            </span>
                        </span>
                        <input id="fanceInDate" className="form-control" type="text" disabled value={checkout.toLocaleDateString('pt-BR')} />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="fanceInHour">Hora</label>
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-time">
                            </span>
                        </span>
                        <input id="fanceInHour" className="form-control" type="text" disabled value={checkout.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} />
                    </div>
                </div>
            </div>

            <div className="display-grid gap-20 grid-cols-4">
                <div className="display-grid gap-20 grid-cols-2">
                    <div>
                        <label>Validação do Serviço está OK?</label>
                        <div>
                            <RadioButton name='isServiceValid' value='yes' inline disabled>
                                Sim
                            </RadioButton>
                            <RadioButton name='isServiceValid' value='no' inline disabled>
                                Não
                            </RadioButton>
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
                        <input id="fanceInHour" className="form-control" type="text" disabled value={estimatedTime} />
                    </div>
                </div>
            </div>

            <div className="form-group ">
                <label htmlFor="textArea">Relato</label>
                <textarea className="form-control" rows={3} id="textArea" placeholder="Descritivo" disabled />
            </div>

            <div>
                <label>Inspeção Visual</label>
                <FilePicker
                    displayMode='dropzone'
                    className='margin-bottom-20'
                    onPick={(acceptedFiles: FileList | null) => setFile(acceptedFiles?.[0])}
                    multiple={false}
                />
                <FilePreview file={file as unknown as FileWithMetadata | undefined} />
            </div>

            <ChecklistDialog showDialog={checklistDialog} onClose={() => setChecklistDialog(false)} services={services} asset={asset} />
        </div>
    )
}

type FileWithMetadata = File & { lastModifiedDate: string; path: string };
const FilePreview = ({ file }: { file: FileWithMetadata | undefined }) => (
    <div className='panel panel-default margin-top-20'>
        <div className='panel-body'>
            {file && (
                <>
                    <div>
                        <b>{`${file?.name}`}</b>
                    </div>
                    <div>tipo: {`${file?.type}`}</div>
                    <div>tamanho: {`${file?.size}`}</div>
                    <div>última modificação: {`${file?.lastModified}`}</div>
                    <div>data da última modificação: {`${file?.lastModifiedDate}`}</div>
                    <div>caminho: {`${file?.path}`}</div>
                </>
            )}
            {!file && <div className='text-color-dark text-italic'>Nenhum arquivo selecionado</div>}
        </div>
    </div>
);

interface IChecklistDialogProps {
    showDialog: boolean;
    onClose: () => void;
    services: IService[];
    asset: Asset;
}
const ChecklistDialog = ({ showDialog, onClose, services, asset }: IChecklistDialogProps) => {
    return (
        <Dialog
            show={showDialog}
            title='Checklist'
            footer={(
                <button type="button" className="btn btn-primary" onClick={onClose}>
                    <span className="text-capitalize">Confirmar</span>
                </button>
            )}
            body={(
                <div>
                    <h5 className="text-color-primary">Revisão de entrega</h5>
                    
                    <div className="flex items-start gap-4 border rounded padding-5 margin-y-15">
                        <img
                            src="/assets/images/vehicle-thumb.png"
                            alt="Vehicle"
                            className="w-15 h-15 rounded"
                        />

                        <div className="flex-1 padding-left-10">
                            <p className="text-color-black text-size-16 font-medium m-0">
                                {asset?.name || asset?.model}
                            </p>
                            <p className="text-color-status-resting text-size-14 m-0">
                                Chassi - {asset?.chassis}
                            </p>
                        </div>
                    </div>

                    {
                        services.map((service, index) => (
                            <div key={index}>
                                <div className="text-bold padding-bottom-10">{service.service}</div>
                                {
                                    service.checklist.map((check, index) => (
                                        <div key={index} className="padding-y-5">
                                            <Checkbox checked={check.checked}>{check.description}</Checkbox>
                                        </div>
                                    ))
                                }
                                <Divider />
                            </div>
                        ))
                    }
                    <div className="text-color-primary">
                        Esta Concessionária garante que o veículo mencionado neste manual foi rigorosamente inspecionado para entrega ao cliente, de acordo com os procedimentos técnicos da MAN Latin America.
                    </div>
                </div>
            )}
            onClose={onClose}
            showCloseButton
            bsSize='md'
        />

    )
}

export default Inspection;
import { useState } from "react";
import { Checkbox, DatePicker, Dialog, Divider, RadioButton } from "@rio-cloud/rio-uikit";
import type { Moment } from 'moment';
import FilePicker from '@rio-cloud/rio-uikit/FilePicker';
import { Asset } from "../../../../models/dealership/asset";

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
    const [, setCheckinDate] = useState<Date | null>(null);
    const [, setCheckoutDate] = useState<Date | null>(null);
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
            name: 'VW 24.250',
            model: 'VW 24.250',
            chassis: '9BWZZZ377VT004251',
            id: "",
            imageUrl: "",
            group: "",
            licensePlate: "",
            odometer: 0,
            hourmeter: 0,
            tags: [],
            plans: [],
            madeCheckups: [],
            nextCheckups: [],
            year: 0
        }

    return (
        <div>
            <div className="display-grid gap-20 grid-cols-4">
                <div className="form-group">
                    <label htmlFor="checkinDate">Check-in</label>
                    <DatePicker
                        id='checkinDate'
                        inputProps={{ placeholder: 'Selecione uma data' }}
                        dateFormat='DD-MM-YYYY'
                        timeFormat={false}
                        onChange={(result: Moment | string) => setCheckinDate(new Date(result.toString()))}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="checkinHour">Hora</label>
                    <DatePicker
                        id='checkinHour'
                        inputProps={{ placeholder: 'Selecione a hora', id: 'checkinHour' }}
                        dateFormat={false}
                        onChange={(result: Moment | string) => setCheckinDate(new Date(result.toString()))}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="checkoutDate">Check-out</label>
                    <DatePicker
                        id='checkoutDate'
                        inputProps={{ placeholder: 'Selecione uma data' }}
                        dateFormat='DD-MM-YYYY'
                        timeFormat={false}
                        onChange={(result: Moment | string) => setCheckoutDate(new Date(result.toString()))}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="checkoutHour">Hora</label>
                    <DatePicker
                        id='checkoutHour'
                        inputProps={{ placeholder: 'Selecione a hora', id: 'checkoutHour' }}
                        dateFormat={false}
                        onChange={(result: Moment | string) => setCheckoutDate(new Date(result.toString()))}
                    />
                </div>
            </div>

            <div className="display-grid gap-20 grid-cols-4">
                <div className="display-grid gap-20 grid-cols-2">
                    <div>
                        <label>Validação do Serviço está OK?</label>
                        <div>
                            <RadioButton name='isServiceValid' value='yes' inline>
                                Sim
                            </RadioButton>
                            <RadioButton name='isServiceValid' value='no' inline>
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
                <textarea className="form-control" rows={3} id="textArea" placeholder="Descritivo" />
            </div>

            <div>
                <label>Inspeção Visual</label>
                <FilePicker
                    displayMode='dropzone'
                    className='margin-bottom-20'
                    onPick={(acceptedFiles: FileList | null) => setFile(acceptedFiles?.[0])}
                    multiple={false}
                >
                    {dropArea}
                </FilePicker>
                <FilePreview file={file as unknown as FileWithMetadata | undefined} />
            </div>

            <ChecklistDialog showDialog={checklistDialog} onClose={() => setChecklistDialog(false)} services={services} asset={asset} />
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
                                            <Checkbox>{check.description}</Checkbox>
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
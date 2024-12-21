import Checkbox from "@rio-cloud/rio-uikit/Checkbox";
import Multiselect from "@rio-cloud/rio-uikit/Multiselect";
import Switch from "@rio-cloud/rio-uikit/Switch";
import { useEffect, useState } from "react";
import { Asset } from "../../../../models/fleetManager/asset";
import { fetchMaintenance } from "../../../../api/fleetManager/fetchMaintenance";
import Select from "@rio-cloud/rio-uikit/Select";
import { Driver } from "../../../../models/fleetManager/driver";
import { fetchDrivers } from "../../../../api/fleetManager/fetchDrivers";

export interface IAssetAndDriverForm {
    assetId?: string;
    scheduleByDriver?: boolean;  
    driverId?: string;
    schedulingTypes?: string[];
    aditionalServices?: string[];
    comments?: string | null;
    obs?: string;
}

interface IAssetsAndDriversProps {
    setStep: (step: number) => void;
    setAppointmentForm: (form: IAssetAndDriverForm) => void;
}

const AssetsAndDrivers = ({ setStep, setAppointmentForm }: IAssetsAndDriversProps) => {

    const [loading, setLoading] = useState<boolean>(false);
    
    const [assets, setAssets] = useState<Asset[]>([]);
    const [assetChoosed, setAssetChoosed] = useState<Asset>();

    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [driverChoosed, setDriverChoosed] = useState<Driver>();

    const [form, setForm] = useState<IAssetAndDriverForm>({
        assetId: '',
        scheduleByDriver: false,
        driverId: '',
        schedulingTypes: [],
        aditionalServices: [],
        comments: null,
        obs: '',
    });
    
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            
            const [
                [assets, ], 
                drivers
            ] = await Promise.all([fetchMaintenance(), fetchDrivers()]);
            
            setAssets(assets);
            setDrivers(drivers);

            setLoading(false);
            
            const queryParams = new URLSearchParams(window.location.search);
            const assetId = queryParams.get('asset');
            
            if(assetId) chooseAsset(assetId, assets);
        }
        
        fetchData()
    }, []);
    
    const chooseAsset = (assetId: string, assets: Asset[]) => {
        const asset = assets.find(asset => asset.id === assetId)
        setAssetChoosed(asset);
        setForm({ ...form, assetId: asset?.id })
    }
    
    const chooseDriver = (driverId: string, drivers: Driver[]) => {
        const driver = drivers.find(driver => driver.id === driverId)
        setDriverChoosed(driver);
        setForm({ ...form, driverId: driver?.id })
    }

    return (
        <>
            <div className="scheduling-page p-10">
                <div className="scheduling-page__header">
                    <h2 className="text-size-h2 text-color-black font-semibold text-uppercase">
                        1. Veículos e motoristas
                    </h2>
                    <p className="text-color-status-resting text-size-16 padding-top-10">
                        Preencha abaixo os dados dos veículos e dos motoristas
                    </p>
                </div>

                <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                    <h6 className="text-bold text-size-16">
                        Informações do veículo
                    </h6>
                    {assetChoosed && <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                        <div className="flex items-center gap-4">
                            <img
                                src="/assets/images/vehicle-thumb.png"
                                alt="Vehicle"
                                className="w-20 h-20 rounded"
                            />

                            <div className="flex-1 padding-left-10">
                                <p className="text-color-black text-size-16 font-medium m-0">
                                    {assetChoosed.name}
                                </p>
                                <p className="text-color-status-resting text-size-14 m-0">
                                    Chassi - {assetChoosed.chassis}
                                </p>
                            </div>

                            <div className="flex gap-6 margin-bottom-20">
                                <span className="px-2 py-1 green-tag">RIO</span>
                                <span className="px-2 py-1 green-tag">Em Garantia</span>
                            </div>
                        </div>
                    </div>}

                    <div className="flex justify-between w-full gap-6 mt-5">
                        <div className="form-group form-group-lg w-1/3">
                            <label htmlFor="placa">Placa do veículo</label>
                            <Select 
                                placeholder='Informe a placa do veículo' 
                                options={
                                    assets.filter((asset: Asset) => asset.licensePlate).map((asset: Asset) => ({
                                        id: asset.id,
                                        label: asset.licensePlate,
                                    }))
                                }
                                value={form.assetId ? [form.assetId] : []}
                                useFilter 
                                noItemMessage='Nenhum veículo encontrado' 
                                onChange={(e) => chooseAsset(e?.id ?? '', assets)}
                                inputAddon="rioglyph rioglyph-search"
                            />
                        </div>

                        <div className="form-group form-group-lg w-1/3">
                            <label htmlFor="placa">Modelo do veículo</label>
                            <div className="input-group">
                                <input
                                    id="placa"
                                    className="form-control"
                                    type="text"
                                    value={assetChoosed?.model}
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="form-group form-group-lg w-1/3">
                            <label htmlFor="placa">Ano do veículo</label>
                            <div className="input-group">
                                <input
                                    id="placa"
                                    className="form-control"
                                    type="text"
                                    value={assetChoosed?.year}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between w-full gap-6">
                        <div className="form-group form-group-lg w-1/2">
                            <label htmlFor="placa">Horímetro</label>
                            <div className="input-group">
                                <input
                                    id="placa"
                                    className="form-control"
                                    type="text"
                                    value={assetChoosed?.hourmeter}
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="form-group form-group-lg w-1/2">
                            <label htmlFor="placa">Odômetro</label>
                            <div className="input-group">
                                <input
                                    id="placa"
                                    className="form-control"
                                    type="text"
                                    value={assetChoosed?.odometer}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-column">
                        <Checkbox
                            id="checkbox-motorista"
                            checked={form.scheduleByDriver}
                            onChange={() => setForm({ ...form, scheduleByDriver: !form.scheduleByDriver })}
                        >
                            Eu sou o motorista
                        </Checkbox>
                        <div className="flex justify-between w-full gap-6 mt-5">
                            <div className="form-group form-group-lg w-1/2">
                                <label htmlFor="motorista">
                                    Nome do motorista*
                                </label>
                                <Select 
                                    placeholder='Informe o nome do motorista' 
                                    options={
                                        drivers
                                            .filter((driver: Driver) => driver.email && driver.phone)
                                            .map((driver: Driver) => ({
                                                id: driver.id,
                                                label: driver.name,
                                            }))
                                    }
                                    value={form.driverId ? [form.driverId] : []}
                                    useFilter 
                                    noItemMessage='Nenhum motorista encontrado' 
                                    onChange={(e) => chooseDriver(e?.id ?? '', drivers)}
                                    inputAddon="rioglyph rioglyph-search"
                                />
                            </div>

                            <div className="form-group form-group-lg w-1/2">
                                <label htmlFor="cnh">CNH do motorista</label>
                                <div className="input-group">
                                    <input
                                        id="cnh"
                                        className="form-control"
                                        type="text"
                                        placeholder="CNH do motorista"
                                        value={driverChoosed?.license}
                                        disabled
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between w-full gap-6">
                            <div className="form-group form-group-lg w-1/2">
                                <label htmlFor="emailMotorista">
                                    E-mail do motorista*
                                </label>
                                <div className="input-group">
                                    <span className="input-group-addon">
                                        <span className="rioglyph rioglyph-envelope text-color-black"></span>
                                    </span>
                                    <input
                                        id="emailMotorista"
                                        className="form-control"
                                        type="text"
                                        placeholder="E-mail do motorista"
                                        value={driverChoosed?.email}
                                        disabled
                                    />
                                </div>
                            </div>

                            <div className="form-group form-group-lg w-1/2">
                                <label htmlFor="telefoneMotorista">
                                    Telefone do motorista*
                                </label>
                                <div className="input-group">
                                    <span className="input-group-addon">
                                        <span className="rioglyph rioglyph-earphone text-color-black"></span>
                                    </span>
                                    <input
                                        id="telefoneMotorista"
                                        className="form-control"
                                        type="text"
                                        placeholder="Telefone do motorista"
                                        value={driverChoosed?.phone}
                                        disabled
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                    <h6 className="text-bold text-size-16">
                        Revisões com base no intervalo de km e/ou tempo do
                        veículo e ações de oficina (se houver)
                    </h6>
                    <div className="info-group">
                        <p className="text-color-status-resting text-size-16 padding-top-10 padding-bottom-5">
                            Revisões disponíveis*
                        </p>

                        <div className="display-flex gap-10">
                            {[
                                { id: 'preventive', label: 'Preventiva' },
                                { id: 'workshopActions', label: 'Ações de oficina' },
                            ].map(option => (
                                <div className="avalilable-revisions border rounded">
                                    <Checkbox
                                        onChange={() => setForm({
                                            ...form,
                                            schedulingTypes: form.schedulingTypes?.includes(option.id)
                                                ? form.schedulingTypes.filter((type) => type !== option.id)
                                                : [...(form.schedulingTypes ?? []), option.id]
                                        })}
                                        checked={form.schedulingTypes?.includes(option.id)}
                                        custom
                                        className='padding-y-5 padding-x-10'
                                    >
                                        <div className='checkbox-text-wrapper display-flex gap-10'>
                                            <div className='checkbox-text' />
                                            <div className='flex-1-1'>{option.label}</div>
                                        </div>
                                    </Checkbox>
                                </div>
                            ))}
                        </div>
                    </div>

                    {
                        assetChoosed && form.schedulingTypes?.includes('preventive') && (
                            <div 
                                style={{ backgroundColor: '#ECFDF3', color: '#067647', borderColor: '#ABEFC6' }}
                                className="border rounded padding-15 margin-top-20"
                            >
                                <div className="text-bold">Revisão {assetChoosed?.nextCheckup?.checkup?.description} ({assetChoosed?.nextCheckup?.checkup?.odometer} km)</div>
                                {
                                    assetChoosed?.nextCheckup?.checkup.services.map((service) => (
                                        <div className="padding-left-10">{service}</div>
                                    ))
                                }
                            </div>
                        )
                    }

                    {/* <div className="info-group">
                        <p className="text-color-status-resting text-size-16 padding-top-10 padding-bottom-5">
                            Ações de oficina
                        </p>

                        <div className="avalilable-revisions">
                            <Checkbox>
                                <div className="info-alert">
                                    <span className="info-alert__tag">
                                        Ação de oficina
                                    </span>
                                    <span className="info-alert__text">
                                        Seu veículo possui uma ação pendente. Agende o
                                        reparo o quanto antes.
                                    </span>
                                    <OverlayTrigger
                                        key={crypto.randomUUID()}
                                        overlay={
                                            <Tooltip id="tooltip" allowOnTouch>
                                                <div className="tooltip-card flex flex-column padding-10 gap-6">
                                                    <h3 className="text-size-20 font-bold items-start text-left">
                                                        Ação de oficina
                                                    </h3>
                                                    <ul>
                                                        <li>
                                                            Substituição do cinto de segurança
                                                        </li>
                                                    </ul>
                                                </div>
                                            </Tooltip>
                                        }
                                    >
                                        <span className="rioglyph rioglyph-exclamation"></span>
                                    </OverlayTrigger>
                                </div>
                            </Checkbox>
                        </div>
                    </div> */}
                </div>

                <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                    <div className="flex justify-between">
                        <h6 className="text-bold text-size-16">
                            Contratação de serviços
                        </h6>
                        <div className="flex items-center padding-left-10 padding-right-10 total-value">
                            <span className="font--bold text-size-14 font-bold total-value__label">
                                Total
                            </span>
                            <span className="font-bold text-size-14 padding-left-5 padding-right-5 margin-left-10 total-value__value">
                                {
                                    (assetChoosed?.nextCheckup?.checkup?.aditionalServices ?? [])
                                        .filter((service) => form.aditionalServices?.includes(service.id))
                                        .reduce((acc, service) => acc + service.price, 0)
                                        .toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                                }
                            </span>
                        </div>
                    </div>

                    <div className="info-group">
                        <p className="text-color-status-resting text-size-16 padding-top-10 padding-bottom-5">
                            Adicionar outros serviços
                        </p>

                        <div className="add-services">
                            <Multiselect
                                placeholder="Selecionar serviços"
                                options={(assetChoosed?.nextCheckup?.checkup?.aditionalServices ?? []).map((service) => ({
                                        id: service.id,
                                        label: service.name,
                                        price: service.price,
                                    }))
                                }
                                className="select-icon"
                                onChange={(response: any) => {
                                    setForm({
                                        ...form,
                                        aditionalServices: response.map((service: any) => service.id)
                                    })
                                }}
                            />
                            <div className="services-cost">
                                <span className="font-bold text-size-14 padding-left-5 padding-right-5 margin-left-10 total-value__value">
                                    {
                                        (assetChoosed?.nextCheckup?.checkup?.aditionalServices ?? [])
                                            .filter((service) => form.aditionalServices?.includes(service.id))
                                            .reduce((acc, service) => acc + service.price, 0)
                                            .toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
                                    }
                                </span>
                            </div>
                            <div className="show-comments margin-top-15 flex justify-end show-comments">
                                <Switch
                                    onChange={() => 
                                        setForm({
                                        ...form,
                                        comments: form.comments ? null : 'Comente aqui...'
                                    })}
                                    checked={!!form.comments}
                                    labelPosition="right"
                                    color="secondary"
                                >
                                    <span className="text-size-14 text-color-status-resting">
                                        comentário
                                    </span>
                                </Switch>
                            </div>
                            {form.comments && (
                                <div className="text-comments margin-top-20">
                                    <textarea
                                        className="form-control"
                                        placeholder="Comentário..."
                                        value={form.comments}
                                        onChange={(e) => setForm({ 
                                            ...form, 
                                            comments: e.target.value 
                                        })}
                                    ></textarea>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* <div className="info-group">
                        <p className="text-color-status-resting text-size-16 padding-top-10 padding-bottom-5">
                          Cesta de peças
                        </p>

                        <div className="add-services cart-row">
                          <Multiselect
                            placeholder="Compre peças para este agendamento"
                            options={services.map((service) => ({
                              id: service.id,
                              label: service.label,
                              value: service.value,
                            }))}
                            className="select-icon"
                            onChange={(response: any) =>
                              Notification.info(JSON.stringify(response))
                            }
                          />
                          <div className="services-cost">
                            <span className="font-bold text-size-14 padding-left-5 padding-right-5 margin-left-10 total-value__value">
                              R$ 0,00
                            </span>
                          </div>
                        </div>
                    </div> */}
                </div>

                <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
                    <div className="flex justify-between">
                        <h6 className="text-bold text-size-16">
                            Observações gerais
                        </h6>
                    </div>

                    <div className="info-group">
                        <div className="add-services">
                            <div className="text-comments margin-top-10">
                                <textarea
                                    className="form-control"
                                    placeholder="Detalhe o que está acontecendo com o veículo..."
                                    value={form.obs}
                                    onChange={(e) => setForm({ 
                                        ...form, 
                                        obs: e.target.value 
                                    })}
                                ></textarea>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="page-info flex justify-between padding-15">
                <span className="text-color-status-resting font-size-14">
                    Passo <strong className="text-color-danger">1</strong> de 4
                </span>
                <span className="text-color-status-resting font-size-14">
                    Informações do veículo e serviços
                </span>
            </div>
            <div className="flex justify-between navigation-buttons step-1">
                <button
                    disabled
                    className="px-4 py-2 rounded-lg font-semibold button-color cursor-not-allowed"
                >
                    <span className="rioglyph rioglyph-arrow-left text-size-16"></span> Voltar
                </button>
                <button
                    onClick={() => [setAppointmentForm(form), setStep(2)]}
                    className="px-4 py-2 btn btn-primary"
                >
                    Próxima etapa
                </button>
            </div>
        </>
    )
}

export default AssetsAndDrivers;
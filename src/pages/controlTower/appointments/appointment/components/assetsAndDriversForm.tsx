import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";

import Checkbox from "@rio-cloud/rio-uikit/Checkbox";
import Multiselect from "@rio-cloud/rio-uikit/Multiselect";
import Switch from "@rio-cloud/rio-uikit/Switch";
import { Select, Spinner } from "@rio-cloud/rio-uikit";

import {
  Asset,
  CampaignsDetails,
} from "../../../../../models/asset";
import { Driver } from "../../../../../models/driver";
import {
  Checkup,
  CheckupAdicionalService,
  CheckupService,
} from "../../../../../models/checkup";

import { fetchCheckupByMetricAndModel } from "../../../../../api/fetchCheckup";
import { fetchMaintenance } from "../../../../../api/fetchMaintenance";
import { fetchUptimeAssets } from "../../../../../api/fetchAssets";

import { formatPhoneNumber } from "../../../../../utils/phoneUtils";
import useAssetGeoLocation from "../../../../../hooks/useAssetGeoLocation";

export interface IAssetAndDriverForm {
  asset?: Asset;
  scheduleByDriver?: boolean;
  checkup?: Checkup;
  driver?: Driver;
  schedulingTypes?: string[];
  aditionalServices?: CheckupAdicionalService[];
  comments?: string | null;
  obs?: string;
}

interface IAssetsAndDriversProps {
  setStep: (step: number) => void;
  assets: Asset[];
  form?: IAssetAndDriverForm;
  setForm: (form: IAssetAndDriverForm) => void;
}

const AssetsAndDriversForm = ({
  setStep,
  assets,
  form,
  setForm,
}: IAssetsAndDriversProps) => {
  const [loading, setLoading] = useState(false);

  // const [disableAssetModel, setDisableAssetModel] = useState(false);
  const [disableAssetGroup, setDisableAssetGroup] = useState(false);

  const [assetId, setAssetId] = useState("");

  const [showComments, setShowComments] = useState(false);

  const [filteredAssets, setFilteredAssets] = useState<Asset[]>([]);

  const { getAssetGeoLocation } = useAssetGeoLocation()

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const queryParams = new URLSearchParams(window.location.search);
      const assetId = queryParams.get("asset");
      if (assetId) {
        await chooseAsset(assetId);
        setAssetId(assetId);
      }
      setLoading(false);
    };

    if (!form?.asset) fetchData();
  }, [form]);

  const chooseAsset = async (assetId: string) => {
    setLoading(true);
    const [assetsFetched] = await fetchMaintenance({ ids: [assetId] });
    if (!assetsFetched.length) return;

    const asset = assetsFetched[0];
    if (form) form.asset = asset;

    const geoLocation = await getAssetGeoLocation(assetId);
    asset.geoLocation = geoLocation;

    if (!asset.odometer || !asset.hourmeter) {
      const uptimeAssets = await fetchUptimeAssets([asset.chassis]);
      const uptimeAsset = uptimeAssets[0];
      if (!asset.odometer && uptimeAsset?.odometer) {
        asset.odometer = uptimeAsset?.odometer;
        asset.lastOdometerUpdate = uptimeAsset?.lastOdometerUpdate;
      }

      if (!asset.hourmeter && uptimeAsset?.hourmeter) {
        asset.hourmeter = uptimeAsset?.hourmeter;
        asset.lastHourmeterUpdate = uptimeAsset?.lastHourmeterUpdate;
      }
    }

    chooseCheckup(asset);
    setDisableAssetGroup(!!asset.group);
    setLoading(false);
  };

  const chooseCheckup = async (asset: Asset | undefined) => {
    const checkup = asset
      ? await fetchCheckupByMetricAndModel(
        asset?.odometer ?? "",
        asset?.hourmeter ?? "",
        asset?.chassis ?? "",
        asset?.group ?? ""
      )
      : undefined;
    setForm({
      ...form,
      checkup,
      asset,
    });
  };

  const getCheckupByMetric = async (
    odometer: number,
    hourmeter: number,
    chassis: string,
    group: string
  ) => {
    return await fetchCheckupByMetricAndModel(
      odometer,
      hourmeter,
      chassis,
      group
    );
  };

  const formIsValid = (): boolean => {
    return !!(
      form?.asset &&
      form?.asset.hourmeter &&
      form?.asset.odometer &&
      form?.checkup &&
      form?.schedulingTypes &&
      form?.schedulingTypes.length > 0
    );
  };

  const aditionalServices = [
    {
      id: "fluid-analysis",
      name: "Análise de fluído (Predic)",
      price: 50,
    },
    {
      id: "filter-cleaning",
      name: "Limpeza de filtro (Limpar Auto)",
      price: 10,
    },
    {
      id: "break-cleaning",
      name: "Limpeza de freios (Limpar Auto)",
      price: 60,
    },
    {
      id: "oxi-sanitization",
      name: "Oxisanitização (Motran)",
      price: 10,
    },
  ];

  const setCheckup = useMemo(
    () => debounce(async (metricValue: number, metricType: string, asset?: Asset) => {
      setLoading(true);
      const checkup = await getCheckupByMetric(
        metricType === 'odometer' ? metricValue : asset?.odometer ?? 0,
        metricType === 'hourmeter' ? metricValue : asset?.hourmeter ?? 0,
        asset?.chassis ?? "",
        asset?.group ?? ""
      );
      setForm({
        ...form,
        checkup,
        asset: asset
          ? {
            ...asset,
            [metricType]: metricValue,
          }
          : undefined,
      });
      setLoading(false);
    }, 500), [],
  );

  return (
    <>
      <div className="scheduling-page p-10 h-[70vh] overflow-auto">
        <div className="scheduling-page__header">
          <h2 className="text-size-h2 text-color-black font-semibold text-uppercase">
            1. Veículos e motoristas
          </h2>
          <p className="text-color-status-resting text-size-16 padding-top-10">
            Preencha abaixo os dados dos veículos e dos motoristas
          </p>
        </div>

        <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
          <h6 className="text-bold text-size-16">Informações do veículo</h6>

          {!assetId && (
            <div className="flex justify-between w-full gap-6 mt-5">
              <div className="form-group form-group-lg w-full">
                <label htmlFor="placa">
                  Buscar veículo<span className="asterisk-color">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar veículo pelo nome..."
                  onChange={(e) => {
                    if (!e) setFilteredAssets([]);
                    else {
                      const filteredAssets = assets
                        .filter((asset) =>
                          asset.chassis !== '-' &&
                          asset.name
                            .toLowerCase()
                            .includes(e.target.value.toLowerCase())
                        )
                        .slice(0, 20);
                      setFilteredAssets(filteredAssets);
                    }
                  }}
                />
                {filteredAssets.length > 0 && (
                  <div className="absolute bg-white rounded shadow p-2 mt-2 z-10 w-[98%] max-h-80 overflow-y-auto">
                    {filteredAssets.map((asset) => (
                      <div
                        key={asset.id}
                        className="p-2 mb-2 cursor-pointer"
                        onClick={async () => {
                          await chooseAsset(asset.id);
                          setAssetId(asset.id);
                          setFilteredAssets([]);
                        }}
                      >
                        {asset.name} (chassi: {asset.chassis})
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {form?.asset && assetId && (
            <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Vehicle"
                  className="w-20 h-20 rounded"
                />

                <div className="flex-1 padding-left-10">
                  <p className="text-color-black text-size-16 font-medium m-0">
                    {form?.asset.name}
                  </p>
                  <p className="text-color-status-resting text-size-14 m-0">
                    Chassi - {form?.asset.chassis}
                  </p>
                </div>

                {(form?.asset?.plans?.length ?? 0) > 0 && (
                  <div className="flex gap-6 margin-bottom-20">
                    <span className="px-2 py-1 green-tag">RIO</span>
                    <span className="px-2 py-1 green-tag">Em Garantia</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-between w-full gap-6 mt-5">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="placa">Placa do veículo</label>
              <input
                id="placa"
                className="form-control"
                type="text"
                value={form?.asset?.licensePlate}
                disabled
              />
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="model">Modelo do veículo</label>
              <input
                id="model"
                className="form-control"
                type="text"
                value={form?.asset?.model}
                disabled
              />
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="group">Grupo de manutenção*</label>
              <Select
                id="group"
                placeholder="Buscar grupo de manutenção..."
                options={[
                  { id: '1', label: "Rodoviário" },
                  { id: '2', label: "Misto" },
                  { id: '3', label: "Severo" },
                  { id: '4', label: "Especial" },
                ].map((group: any) => ({ id: group.id, label: group.label }))}
                value={form?.asset?.group ? [form?.asset?.group] : []}
                useFilter
                noItemMessage="Nenhum grupo encontrado"
                onChange={async (e) => {
                  setLoading(true);
                  const checkup = await getCheckupByMetric(
                    form?.asset?.odometer ?? 0,
                    form?.asset?.hourmeter ?? 0,
                    form?.asset?.chassis ?? "",
                    e?.id ?? ""
                  );
                  setForm({
                    ...form,
                    checkup,
                    asset: form?.asset
                      ? {
                        ...form.asset,
                        group: e?.id ?? "",
                      }
                      : undefined,
                  });
                  setLoading(false);
                }}
                disabled={disableAssetGroup}
              />
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="odometer">Odômetro*</label>
              <div className="input-group">
                <input
                  id="odometer"
                  className="form-control"
                  type="text"
                  value={form?.asset?.odometer}
                  disabled={loading}
                  onChange={async (e) => {
                    setForm({
                      ...form,
                      asset: form?.asset
                        ? {
                          ...form.asset,
                          odometer: Number(e.target.value),
                          group: form?.asset?.group,
                        }
                        : undefined,
                    });
                    setCheckup(Number(e.target.value), 'odometer', form?.asset);
                  }}
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="hourmeter">Horímetro*</label>
              <div className="input-group">
                <input
                  id="hourmeter"
                  className="form-control no-controls"
                  type="number"
                  value={form?.asset?.hourmeter}
                  disabled={loading}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      asset: form?.asset
                        ? {
                          ...form.asset,
                          hourmeter: Number(e.target.value),
                          group: form?.asset?.group,
                        }
                        : undefined,
                    });
                    setCheckup(Number(e.target.value), 'hourmeter', form?.asset);
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-column">
            <div className="flex justify-between w-full gap-6 mt-5">
              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="motorista">Nome do motorista</label>
                <input
                  id="motorista"
                  className="form-control"
                  type="text"
                  placeholder="Nome do motorista"
                  value={form?.driver?.name ?? ""}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      driver: form?.driver
                        ? {
                          ...form.driver,
                          name: e.target.value,
                        }
                        : undefined,
                    });
                  }}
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
                    maxLength={12}
                    value={form?.driver?.license ?? ""}
                    onChange={(e) => {
                      setForm({
                        ...form,
                        driver: form?.driver
                          ? {
                            ...form.driver,
                            license: e.target.value,
                          }
                          : undefined,
                      });
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between w-full gap-6">
              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="emailMotorista">E-mail do motorista</label>
                <div className="input-group">
                  <span className="input-group-addon">
                    <span className="rioglyph rioglyph-envelope text-color-black"></span>
                  </span>
                  <input
                    id="emailMotorista"
                    className="form-control"
                    type="text"
                    placeholder="E-mail do motorista"
                    value={form?.driver?.email}
                    onChange={(e) => {
                      setForm({
                        ...form,
                        driver: form?.driver
                          ? {
                            ...form.driver,
                            email: e.target.value,
                          }
                          : undefined,
                      });
                    }}
                    disabled={form?.scheduleByDriver}
                  />
                </div>
              </div>

              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="telefoneMotorista">Telefone do motorista</label>
                <div className="input-group">
                  <span className="input-group-addon">
                    <span className="rioglyph rioglyph-earphone text-color-black"></span>
                  </span>
                  <input
                    id="telefoneMotorista"
                    className="form-control"
                    type="text"
                    placeholder="Telefone do motorista"
                    value={form?.driver?.phone}
                    onChange={(e) => {
                      const formattedPhoneNumber = formatPhoneNumber(
                        e.target.value
                      );
                      setForm({
                        ...form,
                        driver: form?.driver
                          ? {
                            ...form.driver,
                            phone: formattedPhoneNumber,
                          }
                          : undefined,
                      });
                    }}
                    disabled={form?.scheduleByDriver}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
          <h6 className="text-bold text-size-16">
            Revisões com base no intervalo de km e/ou tempo do veículo e ações
            de oficina (se houver)
          </h6>
          <div className="info-group">
            <p className="text-color-status-resting text-size-16 padding-top-10 padding-bottom-5">
              Revisões disponíveis*
            </p>

            <div className="display-flex gap-10">
              {[
                { id: "preventive", label: "Preventiva" },
                { id: "workshopActions", label: "Campanhas de Campo" },
              ].map((option) => {
                if (option.id === "preventive" && !form?.checkup) return null;
                if (
                  option.id === "workshopActions" &&
                  !form?.asset?.campaigns?.list?.length
                )
                  return null;
                return (
                  <div className="avalilable-revisions border rounded">
                    <Checkbox
                      onChange={() => {
                        setForm({
                          ...form,
                          schedulingTypes: form?.schedulingTypes?.includes(
                            option.id
                          )
                            ? form?.schedulingTypes.filter(
                              (type) => type !== option.id
                            )
                            : [...(form?.schedulingTypes ?? []), option.id],
                        });
                      }}
                      checked={form?.schedulingTypes?.includes(option.id)}
                      custom
                      className="padding-y-5 padding-x-10"
                    >
                      <div className="checkbox-text-wrapper display-flex gap-10">
                        <div className="checkbox-text" />
                        <div className="flex-1-1">{option.label}</div>
                      </div>
                    </Checkbox>
                  </div>
                );
              })}
            </div>
          </div>

          {
            form?.asset?.chassis !== '-' && 
            form?.schedulingTypes?.length && 
            (form?.schedulingTypes?.includes('preventive') || form?.schedulingTypes?.includes('workshopActions'))
            ? (
            <div
              style={{
                backgroundColor: "#ECFDF3",
                color: "#067647",
                borderColor: "#ABEFC6",
              }}
              className="border rounded padding-15 margin-top-20"
            >
              {form?.schedulingTypes?.includes("preventive") &&
                form?.checkup && (
                  <div className="margin-bottom-20">
                    <div className="text-bold">
                      {form?.checkup?.description}
                    </div>
                    {(form?.checkup?.services ?? []).map(
                      (service: CheckupService) => (
                        <div className="padding-left-10 padding-top-10">
                          {service.name}
                        </div>
                      )
                    )}
                    {form?.checkup?.parts?.length ?
                      <>
                        <div className="text-bold padding-top-10">
                          Lista de peças a serem trocadas
                        </div>
                        {(form?.checkup?.parts ?? []).map((part) => (
                          <div className="padding-left-10 padding-top-10">
                            {part.qtd}x Cód.: {part.code} - {part.description}
                          </div>
                        ))}
                      </>
                      : null}
                  </div>
                )}

              {form?.schedulingTypes?.includes("workshopActions") && (
                <>
                  <div className="text-bold">Campanhas de campo</div>
                  {(form?.asset?.campaigns?.list ?? []).map(
                    (campaign: CampaignsDetails) => (
                      <div className="padding-left-10 padding-top-10">
                        {campaign.name}
                      </div>
                    )
                  )}
                </>
              )}
            </div>
          ) : null}
        </div>

        {form?.schedulingTypes?.includes("preventive") ?
          <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
            <div className="flex justify-between">
              <h6 className="text-bold text-size-16">Contratação de serviços</h6>
              <div className="flex items-center padding-left-10 padding-right-10 total-value">
                <span className="font--bold text-size-14 font-bold total-value__label">
                  Total
                </span>
                <span className="font-bold text-size-14 padding-left-5 padding-right-5 margin-left-10 total-value__value">
                  {(form?.aditionalServices ?? [])
                    .reduce((acc, service) => acc + service.price, 0)
                    .toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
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
                  options={aditionalServices.map((service) => ({
                    id: service.id,
                    label: service.name,
                    price: service.price,
                  }))}
                  className="select-icon"
                  onChange={(response: any) => {
                    setForm({
                      ...form,
                      aditionalServices: aditionalServices.filter((service) =>
                        response.includes(service.id)
                      ),
                    });
                  }}
                  value={form?.aditionalServices?.map((service) => service.id)}
                  noItemMessage="Nenhum serviço adicional encontrado para essa revisão"
                />
                <div className="services-cost">
                  <span className="font-bold text-size-14 padding-left-5 padding-right-5 margin-left-10 total-value__value">
                    {(form?.aditionalServices ?? [])
                      .reduce((acc, service) => acc + service.price, 0)
                      .toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                  </span>
                </div>
                <div className="show-comments margin-top-15 flex justify-end show-comments">
                  <Switch
                    onChange={() => {
                      setShowComments(!showComments);
                      setForm({
                        ...form,
                        comments: null,
                      });
                    }}
                    checked={showComments || !!form?.comments}
                    labelPosition="right"
                    color="secondary"
                  >
                    <span className="text-size-14 text-color-status-resting">
                      comentário
                    </span>
                  </Switch>
                </div>
                {(showComments || !!form?.comments) && (
                  <div className="text-comments margin-top-20">
                    <textarea
                      className="form-control"
                      placeholder="Comentário..."
                      value={form?.comments ?? undefined}
                      onChange={(e) => {
                        setForm({
                          ...form,
                          comments: e.target.value,
                        });
                      }}
                    />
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
          </div> : null}

        <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
          <div className="flex justify-between">
            <h6 className="text-bold text-size-16">Observações gerais</h6>
          </div>

          <div className="info-group">
            <div className="add-services">
              <div className="text-comments margin-top-10">
                <textarea
                  className="form-control"
                  placeholder="Detalhe o que está acontecendo com o veículo..."
                  value={form?.obs}
                  onChange={(e) => {
                    setForm({
                      ...form,
                      obs: e.target.value,
                    });
                  }}
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="page-info flex justify-between padding-15">
        <span className="text-color-status-resting font-size-14">
          Passo <strong className="text-color-danger">1</strong> de {form?.schedulingTypes?.includes('assistance') ? 3 : 4}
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
          <span className="rioglyph rioglyph-arrow-left text-size-16"></span>{" "}
          Voltar
        </button>
        <button
          disabled={!formIsValid()}
          onClick={() => setStep(2)}
          className="px-4 py-2 btn btn-primary"
        >
          Próxima etapa
        </button>
      </div>

      <Spinner show={loading} text="Carregando..." isFullSized />
    </>
  );
};

export default AssetsAndDriversForm;

import Checkbox from "@rio-cloud/rio-uikit/Checkbox";
import Multiselect from "@rio-cloud/rio-uikit/Multiselect";
import Switch from "@rio-cloud/rio-uikit/Switch";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Asset, CampaignsDetails } from "../../../../models/asset";
import Select from "@rio-cloud/rio-uikit/Select";
import { Driver } from "../../../../models/driver";
import {
  Checkup,
  CheckupAdicionalService,
  CheckupService,
} from "../../../../models/checkup";
import { fetchCheckupByMetricAndModel } from "../../../../api/fetchCheckup";
import { getUserProfile } from "../../../../configuration/login/loginSlice";
import { Spinner } from "@rio-cloud/rio-uikit";
import { fetchMaintenance } from "../../../../api/fetchMaintenance";
import { formatPhoneNumber } from "../../../../utils/phoneUtils";
import {
  getGroupIdByChassis,
  getGroupIdByModelCode,
  getGroupOptions,
  getModelCodeByChassis,
  getModelOptions,
} from "../../../../utils/transrioUtils";
import { fetchUptimeAssets } from "../../../../api/fetchAssets";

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
  drivers: Driver[];
  form?: IAssetAndDriverForm;
  setAppointmentForm: (form: IAssetAndDriverForm) => void;
}

const AssetsAndDriversForm = ({
  setStep,
  drivers,
  form,
  setAppointmentForm,
}: IAssetsAndDriversProps) => {
  const userProfile = useSelector(getUserProfile);

  const [showComments, setShowComments] = useState(false);
  const [loading, setLoading] = useState(false);

  const [isPreventiveChecked, setIsPreventiveChecked] = useState(false);
  const [isSosChecked, setIsSosChecked] = useState(false);

  const [disableAssetModel, setDisableAssetModel] = useState(false);
  const [disableAssetGroup, setDisableAssetGroup] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const queryParams = new URLSearchParams(window.location.search);
      const assetId = queryParams.get("asset");
      if (assetId) await chooseAsset(assetId);
    };

    if (!form?.asset) fetchData();
  }, []);

  const chooseAsset = async (assetId: string) => {
    const [assetsFetched] = await fetchMaintenance({ ids: [assetId] });
    if (!assetsFetched.length) return;
    let asset = assetsFetched[0];
    asset.model = getModelCodeByChassis(asset.chassis);
    setDisableAssetModel(!!asset.model);
    asset.group = getGroupIdByChassis(asset.chassis);
    setDisableAssetGroup(!!asset.group);

    if (!asset.odometer || !asset.hourmeter) {
      const uptimeAssets = await fetchUptimeAssets([asset.chassis]);
      if (!asset.odometer && uptimeAssets[0].odometer) {
        asset.odometer = uptimeAssets[0].odometer;
        asset.lastOdometerUpdate = uptimeAssets[0].lastOdometerUpdate;
      }

      if (!asset.hourmeter && uptimeAssets[0].hourmeter) {
        asset.hourmeter = uptimeAssets[0].hourmeter;
        asset.lastHourmeterUpdate = uptimeAssets[0].lastHourmeterUpdate;
      }
    }

    setAppointmentForm({ ...form, asset });
    chooseCheckup(asset);
  };

  const chooseCheckup = async (asset: Asset | undefined) => {
    const checkup = asset
      ? await fetchCheckupByMetricAndModel(
          asset?.odometer ?? "",
          asset?.hourmeter ?? "",
          asset?.model ?? "",
          asset?.group ?? ""
        )
      : undefined;
    setAppointmentForm({ ...form, checkup, asset });
  };

  const chooseCheckupByMetric = async (
    odometer: number,
    hourmeter: number,
    modelCode: string,
    group: string
  ) => {
    const checkup = await fetchCheckupByMetricAndModel(
      odometer,
      hourmeter,
      modelCode,
      group
    );
    if (!checkup) return;
    setAppointmentForm({ ...form, checkup });
  };

  const chooseDriver = (driverId: string, drivers: Driver[]) => {
    const driver = drivers.find((driver) => driver.id === driverId);
    setAppointmentForm({ ...form, driver });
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

  const checkIfUserIsDriver = (): boolean => {
    const driverId = userProfile?.sub?.split(":")[1];
    return drivers.some((driver) => driver.id === driverId);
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
          {form?.asset && (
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
            <div className="form-group form-group-lg w-1/3">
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
              <label htmlFor="model">Modelo do veículo*</label>
              <Select
                placeholder="Modelo do veículo"
                options={getModelOptions()
                  .filter((el) => el?.id)
                  .map((option) => ({ id: option!.id, label: option!.label }))}
                value={form?.asset?.model ? [form?.asset?.model] : []}
                useFilter
                noItemMessage="Nenhum modelo encontrado"
                onChange={async (e) => {
                  setLoading(true);
                  const checkup = await fetchCheckupByMetricAndModel(
                    form?.asset?.odometer ?? 0,
                    form?.asset?.hourmeter ?? 0,
                    e?.id ?? "",
                    getGroupIdByModelCode(e?.id ?? "")
                  );
                  setAppointmentForm({
                    ...form,
                    checkup,
                    asset: form?.asset
                      ? {
                          ...form?.asset,
                          model: e?.id ?? "",
                          group: getGroupIdByModelCode(e?.id ?? ""),
                        }
                      : undefined,
                  });
                  setLoading(false);
                }}
                disabled={disableAssetModel}
              />
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="model">Grupo de manutenção*</label>
              <Select
                placeholder="Grupo de manutenção"
                options={getGroupOptions()
                  .filter((el) => el?.id)
                  .map((option) => ({ id: option!.id, label: option!.label }))}
                value={form?.asset?.group ? [form?.asset?.group] : []}
                useFilter
                noItemMessage="Nenhum grupo encontrado"
                onChange={async (e) => {
                  setLoading(true);
                  const checkup = await fetchCheckupByMetricAndModel(
                    form?.asset?.odometer ?? 0,
                    form?.asset?.hourmeter ?? 0,
                    form?.asset?.model ?? "",
                    e?.id ?? ""
                  );
                  setAppointmentForm({
                    ...form,
                    checkup,
                    asset: form?.asset
                      ? {
                          ...form?.asset,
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
                  onChange={(e) =>
                    setAppointmentForm({
                      ...form,
                      asset: form?.asset
                        ? {
                            ...form?.asset,
                            odometer: Number(e.target.value),
                          }
                        : undefined,
                    })
                  }
                  onBlur={async (e) => {
                    setLoading(true);
                    await chooseCheckupByMetric(
                      Number(e.target.value),
                      form?.asset?.hourmeter ?? 0,
                      form?.asset?.model ?? "",
                      form?.asset?.group ?? ""
                    );
                    setLoading(false);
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
                  onChange={(e) =>
                    setAppointmentForm({
                      ...form,
                      asset: form?.asset
                        ? {
                            ...form?.asset,
                            hourmeter: Number(e.target.value),
                          }
                        : undefined,
                    })
                  }
                  onBlur={async (e) => {
                    setLoading(true);
                    await chooseCheckupByMetric(
                      form?.asset?.odometer ?? 0,
                      Number(e.target.value),
                      form?.asset?.model ?? "",
                      form?.asset?.group ?? ""
                    );
                    setLoading(false);
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-column">
            {checkIfUserIsDriver() && (
              <Checkbox
                id="checkbox-motorista"
                checked={form?.scheduleByDriver}
                onChange={() => {
                  const driverId = userProfile?.sub?.split(":")[1];
                  const driver = drivers.find(
                    (driver) => driver.id === driverId
                  );
                  setAppointmentForm({
                    ...form,
                    scheduleByDriver: !form?.scheduleByDriver,
                    driver: !form?.scheduleByDriver ? driver : form?.driver,
                  });
                }}
              >
                Eu sou o motorista
              </Checkbox>
            )}
            <div className="flex justify-between w-full gap-6 mt-5">
              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="motorista">Nome do motorista</label>
                <Select
                  placeholder="Informe o nome do motorista"
                  options={drivers.map((driver: Driver) => ({
                    id: driver.id,
                    label: driver.name,
                  }))}
                  value={form?.driver ? [form?.driver.id] : []}
                  useFilter
                  noItemMessage="Nenhum motorista encontrado"
                  onChange={(e) => chooseDriver(e?.id ?? "", drivers)}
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
                    maxLength={12}
                    value={form?.driver?.license}
                    onChange={(e) =>
                      setAppointmentForm({
                        ...form,
                        driver: form?.driver
                          ? {
                              ...form?.driver,
                              license: e.target.value,
                            }
                          : undefined,
                      })
                    }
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
                    onChange={(e) =>
                      setAppointmentForm({
                        ...form,
                        driver: form?.driver
                          ? {
                              ...form?.driver,
                              email: e.target.value,
                            }
                          : undefined,
                      })
                    }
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
                      setAppointmentForm({
                        ...form,
                        driver: form?.driver
                          ? {
                              ...form?.driver,
                              phone: formattedPhoneNumber,
                            }
                          : undefined,
                      });
                    }}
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
                { id: "sos", label: "Socorro Mecânico" },
              ].map((option) => {
                if (option.id === "preventive" && !form?.checkup) return null;
                return (
                  <div className="avalilable-revisions border rounded">
                    <Checkbox
                      onChange={() => {
                        if (option.id === "preventive") {
                          setIsPreventiveChecked(!isPreventiveChecked);
                        } else if (option.id === "sos") {
                          setIsSosChecked(!isSosChecked);
                        }

                        setAppointmentForm({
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
                      checked={
                        option.id === "preventive"
                          ? isPreventiveChecked
                          : isSosChecked
                      }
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

          {form?.asset && form?.schedulingTypes?.length ? (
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
                  </div>
                )}

              {/* {form?.schedulingTypes?.includes("workshopActions") && (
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
              )} */}
            </div>
          ) : null}
        </div>
        {isPreventiveChecked && (
          <div className="preventive-content">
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
                      setAppointmentForm({
                        ...form,
                        aditionalServices: aditionalServices.filter(
                          (aditionalService) =>
                            response.includes(aditionalService.id)
                        ),
                      });
                    }}
                    value={form?.aditionalServices?.map(
                      (service) => service.id
                    )}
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
                        setAppointmentForm({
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
                        onChange={(e) =>
                          setAppointmentForm({
                            ...form,
                            comments: e.target.value,
                          })
                        }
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
            </div>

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
                      onChange={(e) =>
                        setAppointmentForm({
                          ...form,
                          obs: e.target.value,
                        })
                      }
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {isSosChecked && (
          <div className="sos-content">
            <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="model">Possui vínculo</label>
                  <Select
                    placeholder="Possui vínculo"
                    options={[
                      { id: "yes", label: "Sim" },
                      { id: "no", label: "Não" },
                    ]}
                  />
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="model">Origem*</label>
                  <Select
                    placeholder="Origem"
                    options={[
                      { id: "phone", label: "Telefone" },
                      { id: "others", label: "Outros" },
                    ]}
                  />
                </div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="assunto">Assunto*</label>
                  <div className="input-group">
                    <input
                      id="assunto"
                      className="form-control"
                      type="text"
                      placeholder="Assunto"
                    />
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="assunto">Ocorrência principal*</label>
                  <div className="input-group">
                    <input
                      id="assunto"
                      className="form-control"
                      type="text"
                      placeholder="Ocorrência principal"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="assunto">
                    Reclamação / Solicitação do cliente*
                  </label>
                  <div className="input-group">
                    <textarea
                      className="form-control"
                      placeholder="Reclamação / Solicitação do cliente."
                      value={form?.obs}
                      style={{ height: "100px" }}
                    ></textarea>
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <div className="flex gap-6">
                    <div className="form-group form-group-lg w-1/3">
                      <label htmlFor="model">Módulo</label>
                      <Select
                        placeholder="Possui vínculo"
                        options={[
                          { id: "lorem1", label: "Lorem Ipsum" },
                          { id: "lorem2", label: "Lorem Ipsum 2" },
                        ]}
                      />

                      <div className="padding-top-10 flex items-center gap-2">
                        <span className="rioglyph rioglyph-plus text-color-primary border rounded-circle border-width-2 border-color-primary"></span>
                        <span className="text-color-primary font-bold">
                          Adicionar DTC
                        </span>
                      </div>
                    </div>

                    <div className="form-group form-group-lg w-1/3">
                      <label htmlFor="dtc">DTC*</label>
                      <div className="input-group">
                        <input
                          id="dtc"
                          className="form-control"
                          type="text"
                          placeholder="DTC"
                        />
                      </div>
                    </div>

                    <div className="form-group form-group-lg w-1/3">
                      <label htmlFor="fmi">FMI*</label>
                      <div className="input-group">
                        <input
                          id="fmi"
                          className="form-control"
                          type="text"
                          placeholder="FMI"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="diagnostico">Diagnóstico*</label>
                  <div className="input-group">
                    <textarea
                      className="form-control"
                      placeholder="Diagnóstico"
                      style={{ height: "100px" }}
                    ></textarea>
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2"></div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="cod-pecas">Código de peças*</label>
                  <div className="input-group">
                    <textarea
                      className="form-control"
                      placeholder="Código de peças"
                      style={{ height: "100px" }}
                    ></textarea>
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2"></div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-full">
                  <label htmlFor="reparo-solucao">Reparo/solução dada</label>
                  <div className="input-group">
                    <textarea
                      className="form-control"
                      placeholder="Reparo/solução dada"
                      style={{ height: "100px" }}
                    ></textarea>
                  </div>
                </div>{" "}
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="carga">Carga*</label>
                  <div className="input-group">
                    <input
                      id="carga"
                      className="form-control"
                      type="text"
                      placeholder="Carga"
                    />
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="peso-carga">Peso da carga*</label>
                  <div className="input-group">
                    <input
                      id="peso-carga"
                      className="form-control"
                      type="text"
                      placeholder="Peso da carga"
                    />
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="model">Carga Critica</label>
                  <Select
                    placeholder="Origem"
                    options={[
                      { id: "yes", label: "Sim" },
                      { id: "no", label: "Não" },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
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

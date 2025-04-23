import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Select, Spinner } from "@rio-cloud/rio-uikit";
import { getUserProfile } from "../../../../../../configuration/login/loginSlice";

import { Asset } from "../../../../../../models/asset";

import { fetchMaintenance } from "../../../../../../api/fetchMaintenance";
import { fetchUptimeAssets } from "../../../../../../api/fetchAssets";

import AssistanceActivationCard from "./assistanceActivationCard";
import {
  MechanicalAssistance,
  MechanicalAssistanceDtc,
} from "../../../../../../models/mechanicalAssistance";
import { formatPhoneNumber } from "../../../../../../utils/phoneUtils";

import { getAddressByGeoLocation } from "../../../../../../services/assetService";
import { openMechanicalAssistance, updateMechanicalAssistance } from "../../../../../../api/mechanicalAssistance";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import Refund from "./refundTable";

interface IAssetsAndDriversProps {
  setStep: (step: number) => void;
  assets: Asset[];
  assistanceId?: string | null;
  assistance?: MechanicalAssistance | null;
  setAssistance: (assistance: MechanicalAssistance) => void;
}

const AssetsAndDriversForm = (props: IAssetsAndDriversProps) => {
  const userProfile = useSelector(getUserProfile);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [assetId, setAssetId] = useState("");
  const [filteredAssets, setFilteredAssets] = useState<Asset[]>([]);

  const [priority, setPriority] = useState(0);

  const [errorDialog, setErrorDialog] = useState({
    show: false,
    title: "",
    body: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const queryParams = new URLSearchParams(window.location.search);
      const assetId = queryParams.get("asset");
      const identification = queryParams.get("chassis");
      const name = queryParams.get("name");
      if (assetId && identification) {
        await chooseAsset(assetId, identification, name ?? '');
        setAssetId(assetId);
      }
      setLoading(false);
    };

    if (!props.assistance?.asset?.id) fetchData();
  }, [props.assistance]);

  const chooseAsset = async (assetId: string, identification: string, name: string) => {
    setLoading(true);
    const [assetsFetched] = await fetchMaintenance([{ id: assetId, identification, name }]);
    if (!assetsFetched.length) return;

    const asset = assetsFetched[0];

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

    setLoading(false);

    props.setAssistance({
      ...props.assistance,
      asset: {
        ...props.assistance?.asset,
        id: asset.id,
        chassis: asset.chassis,
        name: asset.name,
        plans: asset.plans,
        group: asset.group,
        licensePlate: asset.licensePlate,
        model: asset.model,
        year: asset.year,
        odometer: asset.odometer,
        hourmeter: asset.hourmeter,
        // lat: asset.geoLocation?.lat,
        // lng: asset.geoLocation?.lng,
      },
      driver: props.assistance?.driver || {
        name: "",
        license: "",
        email: "",
        phone: "",
      },
      occurrence: {
        ...props.assistance?.occurrence,
        customer: props.assistance?.occurrence?.customer ?? "",
        contactType: props.assistance?.occurrence?.contactType ?? "",
        origin: props.assistance?.occurrence?.origin ?? "",
        subject: props.assistance?.occurrence?.subject ?? "",
        mainOccurrence: props.assistance?.occurrence?.mainOccurrence ?? "",
        customerRequest: props.assistance?.occurrence?.customerRequest ?? "",
        dtcs: props.assistance?.occurrence?.dtcs ?? [],
        diagnosis: props.assistance?.occurrence?.diagnosis ?? "",
        loadWeight: props.assistance?.occurrence?.loadWeight ?? 0,
      },
      priority: props.assistance?.priority ?? priority,
    });
  };

  const removeAsset = () => {
    setAssetId("");
    props.setAssistance({
      ...props.assistance,
      asset: undefined,
      driver: props.assistance?.driver || {
        name: "",
        license: "",
        email: "",
        phone: "",
      },
      occurrence: {
        ...props.assistance?.occurrence,
        customer: props.assistance?.occurrence?.customer ?? "",
        contactType: props.assistance?.occurrence?.contactType ?? "",
        origin: props.assistance?.occurrence?.origin ?? "",
        subject: props.assistance?.occurrence?.subject ?? "",
        mainOccurrence: props.assistance?.occurrence?.mainOccurrence ?? "",
        customerRequest: props.assistance?.occurrence?.customerRequest ?? "",
        dtcs: props.assistance?.occurrence?.dtcs ?? [],
        diagnosis: props.assistance?.occurrence?.diagnosis ?? "",
        loadWeight: props.assistance?.occurrence?.loadWeight ?? 0,
      },
      priority: props.assistance?.priority ?? priority,
      activation: undefined,
    });
  }

  const setAssistanceAttributeValue = (key: string, value: any) => {
    if (props.assistance) {
      props.setAssistance({
        ...props.assistance,
        [key]: value,
      });
    }
  };

  const isValidForm = (): boolean => {
    const assistance = props.assistance;
    return !!(
      assistance?.priority &&
      assistance?.occurrence?.customer &&
      assistance?.asset?.type &&
      assistance?.occurrence?.contactType &&
      assistance?.occurrence?.requestedCountry &&
      assistance?.driver?.name &&
      assistance?.driver?.license &&
      assistance?.driver?.email &&
      assistance?.driver?.phone &&
      assistance?.occurrence?.hasBound !== undefined &&
      assistance?.occurrence?.origin &&
      assistance?.occurrence?.subject &&
      assistance?.occurrence?.mainOccurrence &&
      assistance?.occurrence?.diagnosis &&
      assistance?.occurrence?.loadWeight
    );
  };

  return (
    <>
      <div className="assistance-page p-10 h-[70vh] overflow-auto">
        <div className="flex">
          <div className="assistance-page__header">
            <h2 className="text-size-h2 text-color-black font-semibold text-uppercase">
              Ocorrência
            </h2>
            <p className="text-color-status-resting text-size-16 padding-top-10">
              Preencha abaixo os dados do veículo, motorista e ocorrência
            </p>
          </div>

          <div className="ml-auto w-[200px]">
            <label htmlFor="model">Prioridade*</label>
            <Select
              placeholder="Prioridade"
              options={[
                { id: "1", label: "Baixa", value: 1 },
                { id: "2", label: "Média", value: 2 },
                { id: "3", label: "Alta", value: 3 },
              ]}
              value={
                props.assistance?.priority
                  ? [props.assistance?.priority.toString()]
                  : []
              }
              onChange={(e) => [
                setAssistanceAttributeValue("priority", e?.value),
                setPriority(e?.value ?? 0),
              ]}
            />
          </div>
        </div>

        <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
          <h6 className="text-bold text-size-16">Informações do veículo</h6>

          {!assetId && !props.assistance?.asset?.id ? (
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
                      const filteredAssets = props.assets
                        .filter((asset) =>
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
                          await chooseAsset(asset.id, asset.chassis, asset.name);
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
          ) : null}

          {props.assistance?.asset?.id || assetId ? (
            <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset relative">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Vehicle"
                  className="w-20 h-20 rounded"
                />

                <div className="flex-1 padding-left-10">
                  <p className="text-color-black text-size-16 font-medium m-0">
                    {props.assistance?.asset?.name || props.assistance?.asset?.model}
                  </p>
                  <p className="text-color-status-resting text-size-14 m-0">
                    Chassi - {props.assistance?.asset?.chassis}
                  </p>
                </div>

                {(props.assistance?.asset?.plans?.length ?? 0) > 0 && (
                  <div className="flex gap-6 margin-bottom-20">
                    <span className="px-2 py-1 green-tag">RIO</span>
                    <span className="px-2 py-1 green-tag">Em Garantia</span>
                  </div>
                )}
              </div>

              {!props.assistanceId && <button
                className="absolute top-2 right-2 text-color-black bg-transparent border-none cursor-pointer p-4"
                onClick={removeAsset}
              >
                <span className="rioglyph rioglyph-remove"></span>
              </button>}
            </div>
          ) : null}

          <div className="flex justify-between w-full gap-6 mt-12">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="customer">Cliente*</label>
              <div className="input-group">
                <input
                  id="customer"
                  className="form-control"
                  type="text"
                  value={props.assistance?.occurrence?.customer}
                  disabled={loading}
                  onChange={(e) =>
                    setAssistanceAttributeValue("occurrence", {
                      ...props.assistance?.occurrence,
                      customer: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="vehicleType">Tipo de veículo*</label>
              <div className="input-group">
                <input
                  id="vehicleType"
                  className="form-control no-controls"
                  type="text"
                  value={props.assistance?.asset?.type}
                  disabled={loading}
                  onChange={(e) =>
                    setAssistanceAttributeValue("asset", {
                      ...props.assistance?.asset,
                      type: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="contactType">Tipo de contato*</label>
              <div className="input-group">
                <input
                  id="contactType"
                  className="form-control"
                  type="text"
                  value={props.assistance?.occurrence?.contactType}
                  disabled={loading}
                  onChange={(e) =>
                    setAssistanceAttributeValue("occurrence", {
                      ...props.assistance?.occurrence,
                      contactType: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="requestedCountry">País solicitante*</label>
              <div className="input-group">
                <input
                  id="requestedCountry"
                  className="form-control no-controls"
                  type="text"
                  value={props.assistance?.occurrence?.requestedCountry}
                  disabled={loading}
                  onChange={(e) =>
                    setAssistanceAttributeValue("occurrence", {
                      ...props.assistance?.occurrence,
                      requestedCountry: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between w-full gap-6 mt-5">
            <div className="form-group form-group-lg w-1/2">
              <label htmlFor="placa">Placa do veículo</label>
              <input
                id="placa"
                className="form-control"
                type="text"
                value={props.assistance?.asset?.licensePlate}
                disabled
              />
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="model">Modelo do veículo</label>
              <input
                id="model"
                className="form-control"
                type="text"
                value={props.assistance?.asset?.model}
                disabled
              />
            </div>

            <div className="form-group form-group-lg w-1/3">
              <label htmlFor="year">Ano</label>
              <input
                id="year"
                className="form-control"
                type="text"
                value={props.assistance?.asset?.year}
                disabled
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
                  value={props.assistance?.asset?.odometer}
                  disabled={loading}
                  onChange={(e) =>
                    setAssistanceAttributeValue("asset", {
                      ...props.assistance?.asset,
                      odometer: Number(e.target.value),
                    })
                  }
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
                  value={props.assistance?.asset?.hourmeter}
                  disabled={loading}
                  onChange={(e) =>
                    setAssistanceAttributeValue("asset", {
                      ...props.assistance?.asset,
                      hourmeter: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex flex-column">
            <div className="flex justify-between w-full gap-6 mt-5">
              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="motorista">Nome do motorista*</label>
                <input
                  id="motorista"
                  className="form-control"
                  type="text"
                  placeholder="Nome do motorista"
                  value={props.assistance?.driver?.name}
                  onChange={(e) =>
                    setAssistanceAttributeValue("driver", {
                      ...props.assistance?.driver,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="cnh">CNH do motorista*</label>
                <div className="input-group">
                  <input
                    id="cnh"
                    className="form-control"
                    type="text"
                    placeholder="CNH do motorista"
                    maxLength={12}
                    value={props.assistance?.driver?.license}
                    onChange={(e) =>
                      setAssistanceAttributeValue("driver", {
                        ...props.assistance?.driver,
                        license: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between w-full gap-6">
              <div className="form-group form-group-lg w-1/2">
                <label htmlFor="emailMotorista">E-mail do motorista*</label>
                <div className="input-group">
                  <span className="input-group-addon">
                    <span className="rioglyph rioglyph-envelope text-color-black"></span>
                  </span>
                  <input
                    id="emailMotorista"
                    className="form-control"
                    type="text"
                    placeholder="E-mail do motorista"
                    value={props.assistance?.driver?.email}
                    onChange={(e) =>
                      setAssistanceAttributeValue("driver", {
                        ...props.assistance?.driver,
                        email: e.target.value,
                      })
                    }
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
                    value={props.assistance?.driver?.phone}
                    onChange={(e) => {
                      const formattedPhoneNumber = formatPhoneNumber(
                        e.target.value
                      );
                      setAssistanceAttributeValue("driver", {
                        ...props.assistance?.driver,
                        phone: formattedPhoneNumber,
                      });
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
          <h6 className="text-bold text-size-16">Ocorrência</h6>

          <div className="sos-content">
            <div className="border rounded padding-15 margin-top-20 scheduling-page__fieldset">
              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="model">Possui vínculo*</label>
                  <Select
                    placeholder="Possui vínculo"
                    options={[
                      { id: "yes", label: "Sim", value: true },
                      { id: "no", label: "Não", value: false },
                    ]}
                    value={
                      props.assistance?.occurrence?.hasBound === true
                        ? ["yes"]
                        : props.assistance?.occurrence?.hasBound === false
                          ? ["no"]
                          : [""]
                    }
                    onChange={(e) =>
                      setAssistanceAttributeValue("occurrence", {
                        ...props.assistance?.occurrence,
                        hasBound: e?.value,
                      })
                    }
                  />
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="model">Origem*</label>
                  <Select
                    placeholder="Origem"
                    options={[
                      { id: "email", label: "E-mail" },
                      { id: "phone", label: "Telefone" },
                      { id: "whatsapp", label: "Whatsapp" },
                    ]}
                    value={
                      props.assistance?.occurrence?.origin
                        ? [props.assistance?.occurrence?.origin]
                        : []
                    }
                    onChange={(e) =>
                      setAssistanceAttributeValue("occurrence", {
                        ...props.assistance?.occurrence,
                        origin: e?.id,
                      })
                    }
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
                      value={props.assistance?.occurrence?.subject}
                      onChange={(e) =>
                        setAssistanceAttributeValue("occurrence", {
                          ...props.assistance?.occurrence,
                          subject: e.target.value,
                        })
                      }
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
                      value={props.assistance?.occurrence?.mainOccurrence}
                      onChange={(e) =>
                        setAssistanceAttributeValue("occurrence", {
                          ...props.assistance?.occurrence,
                          mainOccurrence: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/2">
                  <div>
                    <label htmlFor="assunto">
                      Reclamação / Solicitação do cliente*
                    </label>
                    <div className="input-group">
                      <textarea
                        className="form-control"
                        placeholder="Reclamação / Solicitação do cliente."
                        style={{ height: "100px" }}
                        value={props.assistance?.occurrence?.customerRequest}
                        onChange={(e) =>
                          setAssistanceAttributeValue("occurrence", {
                            ...props.assistance?.occurrence,
                            customerRequest: e.target.value,
                          })
                        }
                      ></textarea>
                    </div>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="diagnostico">Diagnóstico*</label>
                    <div className="input-group">
                      <textarea
                        className="form-control"
                        placeholder="Diagnóstico"
                        style={{ height: "100px" }}
                        value={props.assistance?.occurrence?.diagnosis}
                        onChange={(e) =>
                          setAssistanceAttributeValue("occurrence", {
                            ...props.assistance?.occurrence,
                            diagnosis: e.target.value,
                          })
                        }
                      ></textarea>
                    </div>
                  </div>

                  <div className="mt-8">
                    <label htmlFor="cod-pecas">Código de peças*</label>
                    <div className="input-group">
                      <textarea
                        className="form-control"
                        placeholder="Código de peças"
                        style={{ height: "100px" }}
                        value={props.assistance?.occurrence?.partsCode}
                        onChange={(e) =>
                          setAssistanceAttributeValue("occurrence", {
                            ...props.assistance?.occurrence,
                            partsCode: e.target.value,
                          })
                        }
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2">
                  {(props.assistance?.occurrence?.dtcs ?? []).map(
                    (dtc: MechanicalAssistanceDtc, index: number) => {
                      return (
                        <div className="flex gap-6">
                          <div className="form-group form-group-lg w-1/3">
                            <label htmlFor="model">Módulo</label>
                            <input
                              id="modulo"
                              className="form-control"
                              type="text"
                              placeholder="Módulo"
                              value={dtc.module}
                              onChange={(e) => {
                                setAssistanceAttributeValue("occurrence", {
                                  ...props.assistance?.occurrence,
                                  dtcs: props.assistance?.occurrence?.dtcs.map(
                                    (el, i) => {
                                      if (i !== index) return el;
                                      return { ...el, module: e.target.value };
                                    }
                                  ),
                                });
                              }}
                            />
                          </div>

                          <div className="form-group form-group-lg w-1/3">
                            <label htmlFor="dtc">DTC*</label>
                            <div className="input-group">
                              <input
                                id="dtc"
                                className="form-control"
                                type="text"
                                placeholder="DTC"
                                value={dtc.dtcName}
                                onChange={(e) => {
                                  setAssistanceAttributeValue("occurrence", {
                                    ...props.assistance?.occurrence,
                                    dtcs: props.assistance?.occurrence?.dtcs.map(
                                      (el, i) => {
                                        if (i !== index) return el;
                                        return {
                                          ...el,
                                          dtcName: e.target.value,
                                        };
                                      }
                                    ),
                                  });
                                }}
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
                                value={dtc.fmi}
                                onChange={(e) => {
                                  setAssistanceAttributeValue("occurrence", {
                                    ...props.assistance?.occurrence,
                                    dtcs: props.assistance?.occurrence?.dtcs.map(
                                      (el, i) => {
                                        if (i !== index) return el;
                                        return { ...el, fmi: e.target.value };
                                      }
                                    ),
                                  });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    }
                  )}

                  <div
                    className="padding-top-10 flex items-center gap-2 cursor-pointer py-6 ml-2"
                    onClick={() => {
                      setAssistanceAttributeValue("occurrence", {
                        ...props.assistance?.occurrence,
                        dtcs: [
                          ...(props.assistance?.occurrence?.dtcs ?? []),
                          { module: "", dtcName: "", fmi: "" },
                        ],
                      });
                    }}
                  >
                    <span className="rioglyph rioglyph-plus text-color-primary border rounded-circle border-width-2 border-color-primary mr-2"></span>
                    <span className="text-color-primary font-bold">
                      Adicionar DTC
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-full">
                  <label htmlFor="reparo-solucao">Reparo/solução dada</label>
                  <div className="input-group">
                    <textarea
                      className="form-control"
                      placeholder="Reparo/solução dada"
                      style={{ height: "100px" }}
                      value={props.assistance?.occurrence?.givenSolution}
                      onChange={(e) =>
                        setAssistanceAttributeValue("occurrence", {
                          ...props.assistance?.occurrence,
                          givenSolution: e.target.value,
                        })
                      }
                    ></textarea>
                  </div>
                </div>{" "}
              </div>

              <div className="flex justify-between gap-6">
                <div className="form-group form-group-lg w-1/3">
                  <label htmlFor="carga">Carga</label>
                  <div className="input-group">
                    <input
                      id="carga"
                      className="form-control"
                      type="text"
                      placeholder="Carga"
                      value={props.assistance?.occurrence?.load}
                      onChange={(e) =>
                        setAssistanceAttributeValue("occurrence", {
                          ...props.assistance?.occurrence,
                          load: e.target.value,
                        })
                      }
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
                      value={props.assistance?.occurrence?.loadWeight}
                      onChange={(e) =>
                        setAssistanceAttributeValue("occurrence", {
                          ...props.assistance?.occurrence,
                          loadWeight: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <label htmlFor="model">Carga Critica</label>
                  <Select
                    placeholder="Origem"
                    options={[
                      { id: "yes", label: "Sim", value: true },
                      { id: "no", label: "Não", value: false },
                    ]}
                    value={
                      props.assistance?.occurrence?.criticalLoad
                        ? ["yes"]
                        : ["no"]
                    }
                    onChange={(e) =>
                      setAssistanceAttributeValue("occurrence", {
                        ...props.assistance?.occurrence,
                        criticalLoad: e?.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-size-h3 text-color-black font-semibold pt-20">
          Acionamento
        </div>
        <p className="text-color-status-resting text-size-16">
          Atribua os dados para relacionar acionamento
        </p>

        <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
          {props.assistanceId && props.assistance && props.assistance.activation ? (
            <div>
              <AssistanceActivationCard
                assistance={props.assistance}
                hasMenu={false}
              />
            </div>
          ) : (
            <button
              className="px-4 py-2 btn btn-default"
              disabled={!isValidForm()}
              onClick={async () => {
                const vehicleLocation = await getAddressByGeoLocation(
                  props.assistance?.asset?.geoLocation?.lat,
                  props.assistance?.asset?.geoLocation?.lng
                );
                setAssistanceAttributeValue("activation", {
                  expectedStartDate: new Date(),
                  expectedEndDate: new Date(
                    new Date().getTime() + 4 * 60 * 60 * 1000
                  ),
                  dealership: {
                    id: "",
                    name: "",
                    phone: "",
                    email: "",
                  },
                  vehicleLocation: {
                    street: vehicleLocation?.address,
                    neighbourhood: vehicleLocation?.neighborhood,
                    city: vehicleLocation?.city,
                    state: vehicleLocation?.state,
                    latitude: props.assistance?.asset?.geoLocation?.lat,
                    longitude: props.assistance?.asset?.geoLocation?.lng,
                  },
                  status: "",
                  steps: [],
                });

                props.setStep(2);
              }}
            >
              Atribuir novo acionamento
            </button>
          )}
        </div>

        {props.assistance?.activation?.refund && <section className="refund">
          <div className="text-size-h3 text-color-black font-semibold pt-20">
            Reembolso
          </div>
          <p className="text-color-status-resting text-size-16">
            Listagem de reembolsos atribuídos
          </p>
          <Refund
            viewType={"TABLE"}
            refund={{
              ...props.assistance?.activation?.refund,
              city: props.assistance?.activation?.vehicleLocation?.city,
              state: props.assistance?.activation?.vehicleLocation?.state,
            }}
          />
        </section>}
      </div>

      <div className="flex justify-between navigation-buttons step-1 border-t border-gray-300 shadow-md pt-10">
        <button
          onClick={() => navigate('/control-tower/requests/mechanical-assistance')}
          className="px-4 py-2 rounded-lg font-semibold button-color cursor-pointer"
        >
          <span className="rioglyph rioglyph-arrow-left text-size-16"></span>{" "}
          Voltar
        </button>
        <button
          disabled={!isValidForm() || saveLoading}
          onClick={async () => {
            setSaveLoading(true);

            try {
              if(props.assistanceId) await updateMechanicalAssistance(props.assistanceId, props.assistance!);
              else await openMechanicalAssistance(props.assistance!, userProfile);

              setSaveLoading(false);
              navigate(
                "/control-tower/requests/mechanical-assistance"
              );
            } catch (error: any) {
              setSaveLoading(false);
              setErrorDialog({
                show: true,
                title: "Erro ao salvar socorro mecânico",
                body: error.message,
              });
            }
          }}
          className={`px-4 py-2 btn btn-primary ${saveLoading ? "btn-loading disabled" : ""
            }`}
        >
          Salvar
        </button>
      </div>

      <Spinner show={loading} text="Carregando..." isFullSized />

      <ErrorDialog
        show={errorDialog.show}
        title={errorDialog.title}
        body={errorDialog.body}
        onClose={() => setErrorDialog({ show: false, title: "", body: "" })}
      />
    </>
  );
};

export default AssetsAndDriversForm;

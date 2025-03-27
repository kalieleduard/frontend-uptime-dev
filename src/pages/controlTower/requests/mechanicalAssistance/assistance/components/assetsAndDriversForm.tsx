import { useEffect, useState } from "react";
import { Select, Spinner } from "@rio-cloud/rio-uikit";

import { AssetSummary } from "../../../../../../models/asset";

import { fetchMaintenance } from "../../../../../../api/fetchMaintenance";
import { fetchUptimeAssets } from "../../../../../../api/fetchAssets";

import AssistanceActivationCard from "./assistanceActivationCard";
import { MechanicalAssistance } from "../../../../../../models/mechanicalAssistance";
import { formatPhoneNumber } from "../../../../../../utils/phoneUtils";

import { getAddressByGeoLocation } from "../../../../../../services/assetService";

interface IAssetsAndDriversProps {
  setStep: (step: number) => void;
  assets: AssetSummary[];
  assistance?: MechanicalAssistance | null;
  setAssistance: (assistance: MechanicalAssistance) => void;
}

const AssetsAndDriversForm = (props: IAssetsAndDriversProps) => {
  
  const [loading, setLoading] = useState(false);
  const [disableAssetGroup, setDisableAssetGroup] = useState(false);
  const [assetId, setAssetId] = useState("");
  const [filteredAssets, setFilteredAssets] = useState<AssetSummary[]>([]);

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

    if (!props.assistance?.asset) fetchData();
  }, [props.assistance]);

  const chooseAsset = async (assetId: string) => {
    setLoading(true);
    const [assetsFetched] = await fetchMaintenance({ ids: [assetId] });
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
    
    setDisableAssetGroup(!!asset.group);
    setLoading(false);
    
      props.setAssistance({
        ...props.assistance,
        id: props.assistance?.id || "",
        customer: props.assistance?.customer || "",
        contactType: props.assistance?.contactType || "",
        driver: props.assistance?.driver || {
          id: "",
          name: "",
          license: "",
          email: "",
          phone: "",
        },
        asset,
      });
  };

  const setAssistanceAttributeValue = (key: string, value: any) => {
    if(props.assistance?.asset) {
      props.setAssistance({
        ...props.assistance,
        [key]: value,
      });
    }
  };

  return (
    <>
      <div className="assistance-page p-10 h-[70vh] overflow-auto">
        <div className="assistance-page__header">
          <h2 className="text-size-h2 text-color-black font-semibold text-uppercase">
            Ocorrência
          </h2>
          <p className="text-color-status-resting text-size-16 padding-top-10">
            Preencha abaixo os dados do veículo, motorista e ocorrência
          </p>
        </div>

        <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
          <h6 className="text-bold text-size-16">Informações do veículo</h6>

          {(!assetId && !props.assistance?.asset) ? (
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
          ) : null}

          {(props.assistance?.asset || assetId) ? (
            <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Vehicle"
                  className="w-20 h-20 rounded"
                />

                <div className="flex-1 padding-left-10">
                  <p className="text-color-black text-size-16 font-medium m-0">
                    {props.assistance?.asset?.name}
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
            </div>
          ) : null}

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
              <label htmlFor="group">Grupo de manutenção*</label>
              <Select
                id="group"
                placeholder="Buscar grupo de manutenção..."
                options={[
                  { id: "1", label: "Rodoviário" },
                  { id: "2", label: "Misto" },
                  { id: "3", label: "Severo" },
                  { id: "4", label: "Especial" },
                ].map((group: any) => ({ id: group.id, label: group.label }))}
                value={props.assistance?.asset?.group ? [props.assistance?.asset?.group] : []}
                useFilter
                noItemMessage="Nenhum grupo encontrado"
                onChange={(e) => setAssistanceAttributeValue("asset", {...props.assistance?.asset, group: e?.id ?? "" })}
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
                  value={props.assistance?.asset?.odometer}
                  disabled={loading}
                  onChange={(e) => setAssistanceAttributeValue("asset", {...props.assistance?.asset, odometer: Number(e.target.value), group: props.assistance?.asset?.group })}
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
                  onChange={(e) => setAssistanceAttributeValue("asset", {...props.assistance?.asset, hourmeter: Number(e.target.value), group: props.assistance?.asset?.group })}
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
                  value={props.assistance?.driver?.name}
                  onChange={(e) => setAssistanceAttributeValue("driver", {...props.assistance?.driver, name: e.target.value })}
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
                    value={props.assistance?.driver?.license}
                    onChange={(e) => setAssistanceAttributeValue("driver", {...props.assistance?.driver, license: e.target.value })}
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
                    value={props.assistance?.driver?.email}
                    onChange={(e) => setAssistanceAttributeValue("driver", {...props.assistance?.driver, email: e.target.value })}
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
                    value={props.assistance?.driver?.phone}
                    onChange={(e) => {
                      const formattedPhoneNumber = formatPhoneNumber(e.target.value);
                      setAssistanceAttributeValue("driver", {...props.assistance?.driver, phone: formattedPhoneNumber })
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
                  <label htmlFor="model">Possui vínculo</label>
                  <Select
                    placeholder="Possui vínculo"
                    options={[
                      { id: "yes", label: "Sim", value: true },
                      { id: "no", label: "Não", value: false },
                    ]}
                    value={props.assistance?.hasLink ? ["yes"] : ["no"]}
                    onChange={(e) => setAssistanceAttributeValue("hasLink", e?.value)}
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
                    value={props.assistance?.origin ? [props.assistance?.origin] : []}
                    onChange={(e) => setAssistanceAttributeValue("origin", e?.id)}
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
                      value={props.assistance?.subject}
                      onChange={(e) => setAssistanceAttributeValue("subject", e.target.value)}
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
                      value={props.assistance?.occurrence}
                      onChange={(e) => setAssistanceAttributeValue("occurrence", e.target.value)}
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
                      style={{ height: "100px" }}
                      value={props.assistance?.customerRequest}
                      onChange={(e) => setAssistanceAttributeValue("customerRequest", e.target.value)}
                    ></textarea>
                  </div>
                </div>

                <div className="form-group form-group-lg w-1/2">
                  <div className="flex gap-6">
                    <div className="form-group form-group-lg w-1/3">
                      <label htmlFor="model">Módulo</label>
                      <input
                        id="modulo"
                        className="form-control"
                        type="text"
                        placeholder="Módulo"
                      />

                      <div className="padding-top-10 flex items-center gap-2">
                        <span className="rioglyph rioglyph-plus text-color-primary border rounded-circle border-width-2 border-color-primary"></span>
                        <span className="text-color-primary font-bold">
                          Adicionar DTC
                        </span>
                      </div>
                    </div>

                    <div className="form-group form-group-lg w-1/3">
                      <label htmlFor="dtc">SPN*</label>
                      <div className="input-group">
                        <input
                          id="spn"
                          className="form-control"
                          type="text"
                          placeholder="SPN"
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
                      value={props.assistance?.diagnosis}
                      onChange={(e) => setAssistanceAttributeValue("diagnosis", e.target.value)}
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
                      value={props.assistance?.partsCode}
                      onChange={(e) => setAssistanceAttributeValue("partsCode", e.target.value)}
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
                      value={props.assistance?.solution}
                      onChange={(e) => setAssistanceAttributeValue("solution", e.target.value)}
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
                      value={props.assistance?.load}
                      onChange={(e) => setAssistanceAttributeValue("load", e.target.value)}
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
                      value={props.assistance?.loadWeight}
                      onChange={(e) => setAssistanceAttributeValue("loadWeight", Number(e.target.value))}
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
                    value={props.assistance?.isCriticalLoad ? ["yes"] : ["no"]}
                    onChange={(e) => setAssistanceAttributeValue("isCriticalLoad", e?.value)}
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
          {props.assistance && props.assistance.activation ? (
            <AssistanceActivationCard
              assistanceId={props.assistance?.id}
              activation={props.assistance?.activation}
            />
          ) : (
            <button
              className="px-4 py-2 btn btn-default"
              onClick={async () => {
                const vehicleLocation = await getAddressByGeoLocation(props.assistance?.asset?.geoLocation?.lat, props.assistance?.asset?.geoLocation?.lng);
                setAssistanceAttributeValue("activation", {
                  expectedStartDate: new Date(),
                  expectedEndDate: new Date(new Date().getTime() + 4 * 60 * 60 * 1000),
                  dealership: {
                    id: "",
                    name: "",
                    phone: "",
                    email: "",
                  },
                  asset: props.assistance?.asset,
                  driver: props.assistance?.driver,
                  vehicleLocation: `${vehicleLocation.address}, ${vehicleLocation.neighborhood}, ${vehicleLocation.city} - ${vehicleLocation.state}`,
                  status: "",
                  steps: [],
                });
                
                props.setStep(2)
              }}
            >
              Atribuir novo acionamento
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-between navigation-buttons step-1 border-t border-gray-300 shadow-md pt-10">
        <button
          disabled
          className="px-4 py-2 rounded-lg font-semibold button-color cursor-not-allowed"
        >
          <span className="rioglyph rioglyph-arrow-left text-size-16"></span>{" "}
          Voltar
        </button>
        <button
          disabled={!!!props.assistance?.asset}
          onClick={() => { }}
          className="px-4 py-2 btn btn-primary"
        >
          Salvar
        </button>
      </div>

      <Spinner show={loading} text="Carregando..." isFullSized />
    </>
  );
};

export default AssetsAndDriversForm;

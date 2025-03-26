import { useEffect, useState } from "react";

import { Select, Spinner } from "@rio-cloud/rio-uikit";

import {
  Asset,
  AssetSummary,
} from "../../../../../../models/asset";
import { Driver } from "../../../../../../models/driver";
import {
  Checkup,
  CheckupAdicionalService,
} from "../../../../../../models/checkup";

import { fetchMaintenance } from "../../../../../../api/fetchMaintenance";
import { fetchUptimeAssets } from "../../../../../../api/fetchAssets";

import { formatPhoneNumber } from "../../../../../../utils/phoneUtils";
import AssistanceActivationCard from "./assistanceActivationCard";
import { MechanicalAssistance } from "../../../../../../models/mechanicalAssistance";

export interface IAssetAndDriverForm {
  asset?: Asset;
  checkup?: Checkup;
  driver?: Driver;
  aditionalServices?: CheckupAdicionalService[];
  comments?: string | null;
  obs?: string;
}

interface IAssetsAndDriversProps {
  setStep: (step: number) => void;
  assets: AssetSummary[];
  form?: IAssetAndDriverForm;
  setForm: (form: IAssetAndDriverForm) => void;
  assistance?: MechanicalAssistance | null;
}

const AssetsAndDriversForm = ({
  setStep,
  assets,
  form,
  setForm,
  assistance,
}: IAssetsAndDriversProps) => {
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

    if (!form?.asset) fetchData();
  }, [form]);

  const chooseAsset = async (assetId: string) => {
    setLoading(true);
    const [assetsFetched] = await fetchMaintenance({ ids: [assetId] });
    if (!assetsFetched.length) return;

    const asset = assetsFetched[0];
    if (form) form.asset = asset;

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
            <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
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
                onChange={(e) => {
                  setForm({
                    ...form,
                    asset: form?.asset
                      ? {
                        ...form.asset,
                        group: e?.id ?? "",
                      }
                      : undefined,
                  });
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
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ToDo: Socorro Mecânico */}

        <div className="text-size-h3 text-color-black font-semibold pt-20">Acionamento</div>
        <p className="text-color-status-resting text-size-16">
          Atribua os dados para relacionar acionamento
        </p>

        <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
          {assistance && assistance.activation ?
            <AssistanceActivationCard assistanceId={assistance?.id} activation={assistance?.activation} /> :
            <button 
              className="px-4 py-2 btn btn-default"
              onClick={() => setStep(2)}
            >
              Atribuir novo acionamento
            </button>
          }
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
          disabled={!!!form?.asset}
          onClick={() => {}}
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

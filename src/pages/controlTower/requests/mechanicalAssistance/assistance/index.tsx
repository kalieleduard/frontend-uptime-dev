import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Page from "../../../Page";

import { Loading } from "../../../../../utils/loading";

import { Asset } from "../../../../../models/asset";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";

import DealershipForm from "./components/dealershipForm";
import AssistanceSummary from "./components/assistanceSummary";
import AssetsAndDriversForm from "./components/assetsAndDriversForm";

import { fetchMechanicalAssistance } from "../../../../../api/fetchMechanicalAssistance";

import useAssets from "../../../../../hooks/useAssets";

import "./styles.scss";
import { getAddressByGeoLocation } from "../../../../../services/assetService";

const MechanicalAssistanceForm = () => {
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [assistance, setAssistance] = useState<MechanicalAssistance | null>();
  const [assistanceId, setAssistanceId] = useState<string | null>(null);
  const { allAssets } = useAssets();
  const [assets, setAssets] = useState<Asset[]>([]);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setAssets(allAssets);

      const assistanceId = searchParams.get("assistance-id");
      if (assistanceId) {
        const assistance = await fetchMechanicalAssistance(assistanceId);
        if (assistance) {
          setAssistanceId(assistanceId);
          
          if (assistance.activation && !assistance.activation.vehicleLocation?.city) {
            const address = await getAddressByGeoLocation(assistance.activation.vehicleLocation?.latitude, assistance.activation.vehicleLocation?.longitude);
            assistance.activation.vehicleLocation = {
              ...assistance.activation.vehicleLocation,
              ...address,
              street: address.address,
            }
            assistance.asset!.geoLocation = { 
              lat: assistance.activation.vehicleLocation?.latitude ?? 0, 
              lng: assistance.activation.vehicleLocation?.longitude ?? 0 
            };
          }
          
          setAssistance(assistance);
        }
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <div className="assistance">
      <Page>
        <div className="min-h-screen w-full flex justify-center">
          {loading ? (
            <Loading label="Carregando dados..." />
          ) : (
            <div className="w-full h-full bg-white">
              <div className="stepsSchedule">
                {step === 1 && (
                  <AssetsAndDriversForm
                    setStep={setStep}
                    assets={assets}
                    assistanceId={assistanceId}
                    assistance={assistance}
                    setAssistance={setAssistance}
                  />
                )}

                {step === 2 && (
                  <DealershipForm
                    assistance={assistance}
                    setAssistance={setAssistance}
                    setStep={setStep}
                  />
                )}

                {step === 3 && (
                  <AssistanceSummary
                    assistance={assistance}
                    setStep={setStep}
                    assistanceId={assistance?.id}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </Page>
    </div>
  );
};

export default MechanicalAssistanceForm;

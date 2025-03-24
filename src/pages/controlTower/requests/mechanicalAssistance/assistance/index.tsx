import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Page from "../../../Page";

import { Loading } from "../../../../../utils/loading";
import { Asset, AssetSummary } from "../../../../../models/asset";
import { Dealership } from "../../../../../models/dealership";

import AssetsAndDriversForm, { IAssetAndDriverForm } from "./components/assetsAndDriversForm";
import DealershipForm from "./components/dealershipForm";
import AssistanceSummary from "./components/appointmentSummary";

import { fetchAssets } from "../../../../../api/fetchAssets";

import "./styles.scss";

export interface IAssistanceForm {
  assetsAndDrivers?: IAssetAndDriverForm;
  dealership?: Dealership;
}

const Assistance = () => {
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [assistanceForm, setAssistanceForm] = useState<IAssistanceForm>({
    assetsAndDrivers: {
      driver: { id: "", name: "-", license: "", phone: "", email: "" }
    },
    dealership: { id: "", name: "", address: "", geoLocation: { lat: 0, lng: 0 } },
  });
  const [assistanceId, setAssistanceId] = useState<string | null>(null);

  const [assets, setAssets] = useState<AssetSummary[]>([]);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      const assistanceList: any[] = []; //await fetchScheduleList();
      const assets = await fetchAssets();
      setAssets(assets.filter(asset => !assistanceList.find(assistance => assistance.vehicleSchedule.vehicle.assetId === asset.id)));

      const assistanceId = searchParams.get("assistance-id");
      if (assistanceId) {
        const assistance = {}; //await fetchScheduling(assistanceId);
        if(assistance) {
          // setAssistanceForm(createAppointmentFormFromScheduling(assistance, []));
          // setStep(3);
          setAssistanceId(assistanceId);
        }
      }

      setLoading(false);
    }

    fetchData()
  }, []);

  return (
    <div className="assistance">
      <Page>
        <div className="min-h-screen w-full flex justify-center">
          {
            loading ?
              <Loading label="Carregando dados..." /> :
              <div className="w-full h-full bg-white">
                <div className="stepsSchedule">

                  {step === 1 &&
                    <AssetsAndDriversForm
                      setStep={setStep}
                      assets={assets}
                      form={assistanceForm?.assetsAndDrivers}
                      setForm={(form: IAssetAndDriverForm) => setAssistanceForm({ ...assistanceForm, assetsAndDrivers: form })}
                    />
                  }

                  {step === 2 &&
                    <DealershipForm
                      asset={assistanceForm?.assetsAndDrivers?.asset}
                      setAsset={(asset: Asset) => {
                          setAssistanceForm({ 
                            ...assistanceForm, 
                            assetsAndDrivers: { ...assistanceForm?.assetsAndDrivers, asset }
                          })
                      }}
                      dealership={assistanceForm?.dealership}
                      setDealership={(dealership: Dealership) =>  setAssistanceForm({ ...assistanceForm, dealership })}
                      setStep={setStep}
                    />
                  }

                  {step === 3 && (
                    <AssistanceSummary
                      assistanceForm={assistanceForm}
                      setStep={setStep}
                      assistanceId={assistanceId}
                    />
                  )}
                </div>
              </div>
          }
        </div>
      </Page>
    </div>
  );
};

export default Assistance;
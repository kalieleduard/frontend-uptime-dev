import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Page from "../../../Page";

import { Loading } from "../../../../../utils/loading";

import { Asset } from "../../../../../models/asset";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";

import DealershipForm from "./components/dealershipForm";
import AssistanceSummary from "./components/assistanceSummary";
import AssetsAndDriversForm from "./components/assetsAndDriversForm";

import { fetchAssets } from "../../../../../api/fetchAssets";
import { fetchMechanicalAssistance } from "../../../../../api/fetchMechanicalAssistance";

import "./styles.scss";

const MechanicalAssistanceForm = () => {
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [assistance, setAssistance] = useState<MechanicalAssistance | null>();
  const [assets, setAssets] = useState<Asset[]>([]);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const assets = await fetchAssets();
      setAssets(assets);

      const assistanceId = searchParams.get("assistance-id");
      if (assistanceId) {
        const assistance = await fetchMechanicalAssistance(assistanceId);
        if(assistance) {
          // setAssistanceForm(createAppointmentFormFromScheduling(assistance, []));
          // setStep(3);
          setAssistance(assistance);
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
                      assistance={assistance}
                      setAssistance={setAssistance}
                    />
                  }

                  {step === 2 &&
                    <DealershipForm
                      assistance={assistance}
                      setAssistance={setAssistance}
                      setStep={setStep}
                    />
                  }

                  {step === 3 && (
                    <AssistanceSummary
                      assistance={assistance}
                      setStep={setStep}
                      assistanceId={assistance?.id}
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

export default MechanicalAssistanceForm;
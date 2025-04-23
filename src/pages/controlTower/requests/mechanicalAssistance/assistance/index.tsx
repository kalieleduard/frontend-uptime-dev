import Page from "../../../Page";

import { Loading } from "../../../../../utils/loading";

import DealershipForm from "./components/dealershipForm";
import AssistanceSummary from "./components/assistanceSummary";
import AssetsAndDriversForm from "./components/assetsAndDriversForm";

import { useMechanicalAssistanceForm } from "../../../../../hooks/useMechanicalAssistanceForm";

import "./styles.scss";

const MechanicalAssistanceForm = () => {
  
  const {
    loading,
        step, setStep,
        assets,
        assistance, setAssistance, assistanceId
  } = useMechanicalAssistanceForm();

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

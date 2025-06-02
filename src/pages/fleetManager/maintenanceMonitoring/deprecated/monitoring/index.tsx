import { Divider } from "@rio-cloud/rio-uikit";
import AppLayout from "../../../../../layout/AppLayout";

import { Loading } from "../../../../../utils/loading";

import Timeline from "./components/timeline";
import Submenu from "./components/submenu";
import MaintenanceRequest from "./components/maintenanceRequest";
import Inspection from "./components/inspection";
import ScreeningDiagnosis from "./components/screeningDiagnosis";
import Repair from "./components/repair";
import Release from "./components/release";

import { useTicketForm } from "../../../../../hooks/useTicketForm";

const Monitoring = () => {
  
  const {
    step,
    setStep,
    currentStatusStep,
    scheduling,
    ticket,
    timeline,
    doneTime,
    progressTime,
    totalTime,
    overTime,
  } = useTicketForm();

  return (
    <AppLayout>
      <>
        {currentStatusStep === undefined && <Loading label="Carregando dados..." />}

        {ticket && (
          <>
            <Submenu />
            <div className="container bg-white padding-20 width-100pct margin-top-20">
              <h3>Progresso da manutenção</h3>
              <Timeline
                ticket={ticket}
                setStep={(step: number) => setStep(step)}
                timeline={timeline}
                doneTime={doneTime}
                progressTime={progressTime}
                overTime={overTime}
                totalTime={totalTime}
              />

              <Divider className="margin-top-20" />

              {step === 0 && <MaintenanceRequest scheduling={scheduling} fanceData={undefined} ticket={ticket} />}
              {step === 1 && <ScreeningDiagnosis screening={ticket?.screening} ticketId={ticket?.id} scheduling={scheduling} />}
              {step === 2 && <Repair repair={ticket?.repair} ticketId={ticket?.id} />}
              {step === 3 && <Inspection scheduling={scheduling} inspection={ticket?.inspection} ticketId={ticket?.id} request={ticket?.request} />}
              {step === 4 && <Release release={ticket?.release} ticketId={ticket?.id} />}
            </div>
          </>
        )}
      </>
    </AppLayout>
  );
};

export default Monitoring;

import { Divider } from "@rio-cloud/rio-uikit";
import Page from "../../../Page";
import Submenu from "./components/submenu";
import Timeline from "./components/timeline";
import MaintenanceRequest from "./components/maintenanceRequest";
import Inspection from "./components/inspection";
import { Loading } from "../../../../../../utils/loading";
import {
  TicketInspection,
  TicketRelease,
  TicketRepair,
  TicketScreening,
} from "../../../../../../models/ticket";
import ScreeningDiagnosis from "./components/screeningDiagnosis";
import { FinishStepDialog } from "./dialogs/finishStepDialog";
import Repair from "./components/repair";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";
import Release from "./components/release";
import { useConsultantTicketForm } from "../../../../../../hooks/useConsultantTicketForm";

const MaintenanceMonitoring = () => {
  const {
    finishStepDialog,
    setFinishStepDialog,
    finishStepDialogLoading,
    setFinishStepDialogLoading,
    errorDialog,
    step,
    setStep,
    currentStatusStep,
    scheduling,
    ticket,
    setTicket,
    timeline,
    doneTime,
    progressTime,
    totalTime,
    overTime,
    startStep,
    finishStep,
    setErrorDialog,
  } = useConsultantTicketForm();

  return (
    <Page>
      <>
        {currentStatusStep === undefined && (
          <Loading label="Carregando dados..." />
        )}

        {ticket && (
          <>
            <Submenu />
            <div className="container bg-white padding-20 width-100pct margin-top-20">
              <h3>Progresso da manutenção</h3>
              <p>
                Data do agendamento:{" "}
                {scheduling?.date
                  ? scheduling?.date.toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })
                  : "Não informada"}
              </p>

              <Timeline
                ticket={ticket}
                setStep={(step: number) => setStep(step)}
                currentStatusStep={currentStatusStep}
                timeline={timeline}
                doneTime={doneTime}
                progressTime={progressTime}
                overTime={overTime}
                totalTime={totalTime}
                startStep={startStep}
                finishStep={() => setFinishStepDialog(true)}
              />

              <Divider className="margin-top-20" />

              {step === 0 && (
                <MaintenanceRequest
                  scheduling={scheduling}
                  fanceData={undefined}
                />
              )}
              {step === 1 && (
                <ScreeningDiagnosis
                  screening={ticket?.screening}
                  setScreening={(screening: TicketScreening) =>
                    setTicket({ ...ticket, screening })
                  }
                  ticketId={ticket?.id}
                  setCheckOut={() => setFinishStepDialog(true)}
                  scheduling={scheduling}
                />
              )}
              {step === 2 && (
                <Repair
                  repair={ticket?.repair}
                  setRepair={(repair: TicketRepair) =>
                    setTicket({ ...ticket, repair })
                  }
                  ticketId={ticket?.id}
                />
              )}
              {step === 3 && (
                <Inspection
                  inspection={ticket?.inspection}
                  setInspection={(inspection: TicketInspection) =>
                    setTicket({ ...ticket, inspection })
                  }
                  ticketId={ticket?.id}
                  request={ticket?.request}
                  scheduling={scheduling}
                />
              )}
              {step === 4 && (
                <Release
                  release={ticket?.release}
                  setRelease={(release: TicketRelease) =>
                    setTicket({ ...ticket, release })
                  }
                  ticketId={ticket?.id}
                  setCheckOut={() => setFinishStepDialog(true)}
                />
              )}
            </div>
          </>
        )}

        <FinishStepDialog
          open={finishStepDialog}
          onClose={() => setFinishStepDialog(false)}
          loading={finishStepDialogLoading}
          onFinish={async () => {
            setFinishStepDialogLoading(true);
            await finishStep(currentStatusStep!);
            setFinishStepDialogLoading(false);
            setFinishStepDialog(false);
          }}
        />

        <ErrorDialog
          show={errorDialog.show}
          title={errorDialog.title}
          body={errorDialog.body}
          onClose={() => setErrorDialog({ show: false, title: "", body: "" })}
        />
      </>
    </Page>
  );
};

export default MaintenanceMonitoring;

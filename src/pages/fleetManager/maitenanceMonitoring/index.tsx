import { useEffect, useState } from "react";
import AppLayout from "../../../layout/AppLayout";
import Timeline from "./components/timeline";
import Submenu from "./components/submenu";
import { Divider, NotFoundState } from "@rio-cloud/rio-uikit";
import MaintenanceRequest from "./components/maintenanceRequest";
import Inspection from "./components/inspection";
import { fetchScheduling } from "../../../api/fleetManager/fetchScheduling";
import { useSearchParams } from "react-router-dom";
import { Scheduling } from "../../../models/dealership/schedule";
import { Loading } from "../../../utils/loading";
import ScreeningDiagnosis from "./components/screeningDiagnosis";
import { MaintenanceMonitoringTimelineStep, Ticket } from "../../../models/ticket";
import { fetchTicket, fetchTickets } from "../../../api/ticket";
import { initialTimeline } from "../../../dtos/ticketDto";
import Repair from "./components/repair";

const MaintenanceMonitoring = () => {
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState<number>(0);
  const [currentStatusStep, setCurrentStatusStep] = useState<number | undefined>(undefined);

  const [scheduling, setScheduling] = useState<Scheduling | undefined>(undefined);
  const [ticket, setTicket] = useState<Ticket | undefined>(undefined);
  const [timeline, setTimeline] = useState<MaintenanceMonitoringTimelineStep[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const schedulingId = searchParams.get("scheduling-id");
      if (!schedulingId) return setStep(0), setCurrentStatusStep(0);

      const scheduling = await fetchScheduling(schedulingId);
      if (!scheduling) return setStep(0), setCurrentStatusStep(0);
      setScheduling(scheduling);

      const ticketId = (await fetchTickets({ consultantUser: false })).find(ticket => ticket.request?.schedulingId === schedulingId)?.id;
      const ticket = ticketId ? await fetchTicket(ticketId) : undefined;
      setTicket({
        ...ticket,
        request: { ...ticket?.request, schedulingId },
        timeline: ticket?.timeline ?? initialTimeline,
        inspection: {
          ...ticket?.inspection,
          services: ticket?.inspection?.services ?? scheduling.services.map((service, serviceIndex) => ({
            service: service.title,
            checklist: service.items.map((item, itemIndex) => ({
              id: `${serviceIndex}-${itemIndex}`,
              description: item,
              checked: false
            }))
          }))
        }
      });

      setTimeline(ticket?.timeline ?? initialTimeline);
      const currentStep = (ticket?.timeline ?? initialTimeline)?.findIndex(step => !step.time);
      setStep(currentStep < 0 ? 0 : currentStep), setCurrentStatusStep(currentStep < 0 ? 0 : currentStep);
    }

    fetchData();
  }, [searchParams]);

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
                step={step}
                setStep={(step: number) => setStep(step)}
                currentStatusStep={currentStatusStep}
                timeline={timeline}
                ticket={ticket}
              />

              <Divider className="margin-top-20" />

              {step === 0 && <MaintenanceRequest scheduling={scheduling} fanceData={undefined} ticket={ticket} />}
              {step === 1 && <ScreeningDiagnosis screening={ticket?.screening} ticketId={ticket?.id} />}
              {step === 2 && <Repair repair={ticket?.repair} ticketId={ticket?.id} />}
              {step === 3 && <Inspection scheduling={scheduling} inspection={ticket?.inspection} ticketId={ticket?.id} />}
            </div>
          </>
        )}
      </>
    </AppLayout>
  );
};

export default MaintenanceMonitoring;

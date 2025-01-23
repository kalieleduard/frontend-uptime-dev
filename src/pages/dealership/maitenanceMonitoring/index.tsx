import { useEffect, useState } from "react";
import { Divider, NotFoundState } from "@rio-cloud/rio-uikit";
import Page from "../Page";
import Submenu from "./components/submenu";
import Timeline from "./components/timeline";
import MaintenanceRequest from "./components/maintenanceRequest";
import Inspection from "./components/inspection";
import { Scheduling } from "../../../models/dealership/schedule";
import { fetchScheduling } from "../../../api/fleetManager/fetchScheduling";
import { useSearchParams } from "react-router-dom";
import { Loading } from "../../../utils/loading";
import { MaintenanceMonitoringTimelineStep, Ticket } from "../../../models/ticket";
import { fetchTickets } from "../../../api/ticket";
import { initialTimeline } from "../../../dtos/ticketDto";
import ScreeningDiagnosis from "./components/screeningDiagnosis";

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
            if(!schedulingId) return setStep(0), setCurrentStatusStep(0);
            
            const scheduling = await fetchScheduling(schedulingId);
            if(!scheduling) return setStep(0), setCurrentStatusStep(0);
            setScheduling(scheduling);
            
            const ticket = (await fetchTickets()).find(ticket => ticket.request?.schedulingId === schedulingId);
            setTicket({
                ...ticket,
                request: { ...ticket?.request, schedulingId },
                timeline: ticket?.timeline ?? initialTimeline,
            });

            setTimeline(ticket?.timeline ?? initialTimeline);
            const currentStep = ticket?.timeline?.findIndex(step => !step.time) ?? -1;
            setStep(currentStep), setCurrentStatusStep(currentStep);
        }

        fetchData();
    }, [searchParams]);


    return (
        <Page>
            <>
                {step === undefined && <Loading label="Carregando dados..." />}

                {!scheduling && step !== undefined && <NotFoundState headline='Nenhum chamado encontrado' message='Selecione um chamado aberto ou abra um chamado clicando em um agendamento' />}

                {
                    scheduling && (
                        <>
                            <Submenu />
                            <div className="container bg-white padding-20 width-100pct margin-top-20">
                                <h3>Progresso da manutenção</h3>
                                <Timeline
                                    step={step}
                                    setStep={(step: number) => setStep(step)}
                                    currentStatusStep={currentStatusStep}
                                    setCurrentStatusStep={(step: number) => setCurrentStatusStep(step)}
                                    timeline={timeline}
                                    setTimeline={(timeline: MaintenanceMonitoringTimelineStep[]) => setTimeline(timeline)}
                                    ticket={ticket}
                                />

                                <Divider className="margin-top-20" />

                                {step === 0 && <MaintenanceRequest scheduling={scheduling} fanceData={undefined} />}
                                {step === 1 && <ScreeningDiagnosis screening={ticket?.screening} />}
                                {step === 3 && <Inspection />}
                            </div>
                        </>
                    )
                }
            </>
        </Page>
    );
}

export default MaintenanceMonitoring;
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
import { fetchTickets, openTicket, postCheckoutTicket, putScreening } from "../../../api/ticket";
import { initialTimeline } from "../../../dtos/ticketDto";
import ScreeningDiagnosis from "./components/screeningDiagnosis";
import { MaintenanceMonitoringStatusEnum } from "../../../enums/maintenanceMonitoring";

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

            const ticket = (await fetchTickets({ consultantUser: true })).find(ticket => ticket.request?.schedulingId === schedulingId);
            setTicket({
                ...ticket,
                request: { ...ticket?.request, schedulingId },
                timeline: ticket?.timeline ?? initialTimeline,
            });

            setTimeline(ticket?.timeline ?? initialTimeline);
            const currentStep = timeline?.findIndex(step => !step.time) ?? -1;
            setStep(currentStep), setCurrentStatusStep(currentStep);
        }

        fetchData();
    }, [searchParams]);

    const [progressTime, setProgressTime] = useState<number>(0);
    useEffect(() => {
        const interval = setInterval(() => {
            if (timeline[step ?? 0]?.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS)
                setProgressTime(Math.floor((new Date().getTime() - timeline[step ?? 0]?.date!.getTime()) / 60000));
            if (timeline[step ?? 0]?.status === MaintenanceMonitoringStatusEnum.DONE)
                setProgressTime(timeline[step ?? 0]?.time ?? 0);
            if (timeline[step ?? 0]?.status === MaintenanceMonitoringStatusEnum.PENDING)
                setProgressTime(0);
        }, 1000);
        return () => clearInterval(interval);
    }, [step, timeline]);

    const startStep = (index: number) => {
        const startDateTime = new Date();
        setTimeline(timeline.map((step, i) => {
            if (i === index) {
                return {
                    ...step,
                    status: MaintenanceMonitoringStatusEnum.IN_PROGRESS,
                    date: startDateTime,
                    time: 0
                }
            }
            return step;
        }));

        if (index === 0) openTicket({ date: startDateTime, schedulingId: ticket?.request?.schedulingId ?? '' });
        if (index === 1) putScreening({ screening: { checkIn: startDateTime }, ticketId: ticket?.id ?? '' });
    }

    const finishStep = (index: number) => {
        setTimeline(timeline.map((step, i) => {
            if (i === index) {
                return {
                    ...step,
                    status: MaintenanceMonitoringStatusEnum.DONE,
                    time: Math.floor((new Date().getTime() - step.date!.getTime()) / 60000)
                }
            }
            return step;
        }));
        setCurrentStatusStep(index + 1);
        setStep(index + 1);
        setProgressTime(0);

        if (index === 0) postCheckoutTicket({ date: new Date(), ticketId: ticket?.id ?? '' });
        if (index === 1) putScreening({ screening: { ...ticket?.screening, checkOut: new Date() }, ticketId: ticket?.id ?? '' });
    }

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
                                    timeline={timeline}
                                    progressTime={progressTime}
                                    startStep={startStep}
                                    finishStep={finishStep}
                                />

                                <Divider className="margin-top-20" />

                                {step === 0 && <MaintenanceRequest scheduling={scheduling} fanceData={undefined} />}
                                {step === 1 && <ScreeningDiagnosis screening={ticket?.screening} ticketId={ticket?.id} setCheckOut={() => finishStep(1)} />}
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
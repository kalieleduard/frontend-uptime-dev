import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchScheduling } from "../api/fetchScheduling";
import { fetchTicket, fetchTicketBySchedulingId, openTicket, postCheckoutTicket, putInspection, putRelease, putRepair, putScreening } from "../api/fetchTickets";
import { initialTimeline } from "../dtos/ticketDto";
import { MaintenanceMonitoringStatusEnum, MaintenanceMonitoringStepsEnum } from "../enums/maintenanceMonitoring";
import { Scheduling } from "../models/schedule";
import { MaintenanceMonitoringTimelineStep, Ticket } from "../models/ticket";
import { convertTimeToMinutes } from "../utils/dateUtils";

export function useConsultantTicketForm() {
    const [searchParams] = useSearchParams();
    const [finishStepDialog, setFinishStepDialog] = useState<boolean>(false);
    const [finishStepDialogLoading, setFinishStepDialogLoading] =
        useState<boolean>(false);
    const [errorDialog, setErrorDialog] = useState<{
        show: boolean;
        title: string;
        body: string;
    }>({ show: false, title: "", body: "" });
    const [step, setStep] = useState<number>(0);
    const [currentStatusStep, setCurrentStatusStep] = useState<
        number | undefined
    >(undefined);
    const [scheduling, setScheduling] = useState<Scheduling | undefined>(
        undefined
    );
    const [ticket, setTicket] = useState<Ticket | undefined>(undefined);
    const [timeline, setTimeline] = useState<MaintenanceMonitoringTimelineStep[]>(
        []
    );

    useEffect(() => {
        const fetchData = async () => {
            const schedulingId = searchParams.get("scheduling-id");
            if (!schedulingId) return setStep(0), setCurrentStatusStep(0);

            const scheduling = await fetchScheduling(schedulingId);
            if (!scheduling) return setStep(0), setCurrentStatusStep(0);
            setScheduling(scheduling);

            const ticket = await fetchTicketBySchedulingId(schedulingId);

            setTicket({
                ...ticket,
                request: { ...ticket?.request, schedulingId },
                timeline: ticket?.timeline ?? initialTimeline,
            });

            setTimeline(ticket?.timeline ?? initialTimeline);
            const currentStep = (ticket?.timeline ?? initialTimeline)?.findIndex(
                (step) => !step.time && step.time !== 0
            );
            setStep(currentStep < 0 ? 0 : currentStep),
                setCurrentStatusStep(currentStep < 0 ? 0 : currentStep);
        };

        fetchData();
    }, [searchParams]);

    const [doneTime, setDoneTime] = useState<number>(0);
    const [progressTime, setProgressTime] = useState<number>(0);
    const [totalTime, setTotalTime] = useState<number>(0);
    const [overTime, setOverTime] = useState<number>(0);

    useEffect(() => {
        const interval = setInterval(() => {
            const done = timeline
                .filter((step) => step.status === MaintenanceMonitoringStatusEnum.DONE)
                .reduce((acc, step) => acc + (step.time ?? 0), 0);
            setDoneTime(done);

            const progress = timeline
                .filter(
                    (step) => step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS
                )
                .reduce(
                    (acc, step) =>
                        acc +
                        Math.floor((new Date().getTime() - step?.date!.getTime()) / 60000),
                    0
                );
            setProgressTime(progress);

            const findEstimatedTime = (
                step: MaintenanceMonitoringStepsEnum
            ): number => {
                return (
                    timeline.find(
                        (el) => el.step === MaintenanceMonitoringStepsEnum.REPAIR
                    )?.estimatedTime ?? 0
                );
            };

            const estimatedTime =
                (convertTimeToMinutes(ticket?.repair?.estimatedTime ?? "0:0") ??
                    findEstimatedTime(MaintenanceMonitoringStepsEnum.REPAIR)) +
                (convertTimeToMinutes(ticket?.inspection?.estimatedTime ?? "0:0") ??
                    findEstimatedTime(MaintenanceMonitoringStepsEnum.INSPECTION)) +
                (convertTimeToMinutes(
                    ticket?.screening?.estimatedTimeTroubleshooting ?? "0:0"
                ) ?? findEstimatedTime(MaintenanceMonitoringStepsEnum.SCREENING)) +
                (convertTimeToMinutes(ticket?.release?.estimatedTime ?? "0:0") ??
                    findEstimatedTime(MaintenanceMonitoringStepsEnum.RELEASE));

            setTotalTime(
                done + progress > estimatedTime ? done + progress : estimatedTime
            );
            setOverTime(
                done + progress - estimatedTime < 0
                    ? 0
                    : done + progress - estimatedTime
            );
        }, 1000);
        return () => clearInterval(interval);
    }, [
        step,
        timeline,
        ticket?.repair?.estimatedTime,
        ticket?.inspection?.estimatedTime,
        ticket?.screening?.estimatedTimeTroubleshooting,
        ticket?.release?.estimatedTime,
    ]);

    const startStep = async (
        index: number,
        updatedTimeline?: MaintenanceMonitoringTimelineStep[] | undefined
    ) => {
        const startDateTime = new Date();
        setTimeline(
            (updatedTimeline ?? timeline).map((step, i) => {
                if (i === index) {
                    return {
                        ...step,
                        status: MaintenanceMonitoringStatusEnum.IN_PROGRESS,
                        date: startDateTime,
                        time: 0,
                    };
                }
                return step;
            })
        );

        if (index === 0) {
            const id = await openTicket({
                date: startDateTime,
                schedulingId: ticket?.request?.schedulingId ?? "",
            });
            const createdTicket = await fetchTicket(id);
            setTicket(createdTicket);
        }
        if (index === 1)
            putScreening({
                screening: { checkIn: startDateTime },
                ticketId: ticket?.id ?? "",
            }),
                (ticket!.screening = {
                    ...(ticket?.screening ?? {}),
                    checkIn: startDateTime,
                });
        if (index === 2)
            putRepair({
                repair: { checkIn: startDateTime },
                ticketId: ticket?.id ?? "",
            }),
                (ticket!.repair = {
                    ...(ticket?.repair ?? {}),
                    checkIn: startDateTime,
                });
        if (index === 3)
            putInspection({
                inspection: { checkIn: startDateTime },
                ticketId: ticket?.id ?? "",
                checklist: ticket?.request?.checkupChecklist,
            }),
                (ticket!.inspection = {
                    ...(ticket?.inspection ?? {}),
                    checkIn: startDateTime,
                });
        if (index === 4)
            putRelease({
                release: { checkIn: startDateTime },
                ticketId: ticket?.id ?? "",
            }),
                (ticket!.release = {
                    ...(ticket?.release ?? {}),
                    checkIn: startDateTime,
                });
    };

    const finishStep = async (index: number): Promise<boolean> => {
        const finishDateTime = new Date();

        try {
            if (index === 4) {
                console.log(
                    "Validando campos da etapa de Liberação...",
                    ticket?.release
                );

                if (!ticket?.release) {
                    console.error("Erro: `ticket.release` está indefinido.");
                    setErrorDialog({
                        show: true,
                        title: "Erro ao finalizar a etapa",
                        body: "Os dados da Liberação não foram carregados corretamente.",
                    });
                    return false;
                }

                if (!ticket.release.serviceOrder?.trim()) {
                    console.warn("Erro: `serviceOrder` está vazio.");
                    setErrorDialog({
                        show: true,
                        title: "Erro ao finalizar a etapa",
                        body: "O campo 'Fechamento OS' é obrigatório.",
                    });
                    return false;
                }

                if (!ticket.release.estimatedTime) {
                    console.warn("Erro: `estimatedTime` está vazio.");
                    setErrorDialog({
                        show: true,
                        title: "Erro ao finalizar a etapa",
                        body: "O campo 'Tempo Estimado' é obrigatório.",
                    });
                    return false;
                }

                if (
                    ticket.release.estimatedTime.length !== 5 ||
                    !/^([01]\d|2[0-3]):([0-5]\d)$/.test(ticket.release.estimatedTime)
                ) {
                    console.warn(
                        "Erro: `estimatedTime` tem um formato inválido.",
                        ticket.release.estimatedTime
                    );
                    setErrorDialog({
                        show: true,
                        title: "Erro ao finalizar a etapa",
                        body: "O campo 'Tempo Estimado' deve estar no formato hh:mm.",
                    });
                    return false;
                }
            }

            console.log("Campos validados com sucesso, finalizando etapa...");

            if (index === 0) {
                await postCheckoutTicket({
                    date: finishDateTime,
                    ticketId: ticket?.id ?? "",
                });
                ticket!.request!.checkOut = finishDateTime;
            }

            if (index === 1) {
                await putScreening({
                    screening: { ...ticket?.screening, checkOut: finishDateTime },
                    ticketId: ticket?.id ?? "",
                });
                ticket!.screening!.checkOut = finishDateTime;
            }

            if (index === 2) {
                await putRepair({
                    repair: { ...ticket?.repair, checkOut: finishDateTime },
                    ticketId: ticket?.id ?? "",
                });
                ticket!.repair!.checkOut = finishDateTime;
            }

            if (index === 3) {
                await putInspection({
                    inspection: { ...ticket?.inspection, checkOut: finishDateTime },
                    ticketId: ticket?.id ?? "",
                    checklist: ticket?.request?.checkupChecklist,
                });
                ticket!.inspection!.checkOut = finishDateTime;
            }

            if (index === 4) {
                await putRelease({
                    release: { ...ticket?.release, checkOut: finishDateTime },
                    ticketId: ticket?.id ?? "",
                });
                ticket!.release!.checkOut = finishDateTime;
            }
        } catch (error: any) {
            console.error("Erro ao finalizar etapa:", error);
            setErrorDialog({
                show: true,
                title: "Erro ao finalizar etapa",
                body: error.message,
            });
            return false;
        }

        const updatedTimeline = timeline.map((step, i) => {
            if (i === index) {
                return {
                    ...step,
                    status: MaintenanceMonitoringStatusEnum.DONE,
                    time: Math.floor(
                        (finishDateTime.getTime() - step.date!.getTime()) / 60000
                    ),
                };
            }
            return step;
        });
        setTimeline(updatedTimeline);

        if (index < 4) {
            startStep(index + 1, updatedTimeline);
            setCurrentStatusStep(index + 1);
            setStep(index + 1);
        }

        return true;
    };

    return {
        finishStepDialog,
        setFinishStepDialog,
        finishStepDialogLoading,
        setFinishStepDialogLoading,
        errorDialog,
        step,
        setStep,
        currentStatusStep,
        scheduling,
        ticket, setTicket,
        timeline,
        doneTime,
        progressTime,
        totalTime,
        overTime,
        startStep,
        finishStep,
        setErrorDialog,
    }
}

export function useConsultantTicketFormTimeline(ticket: Ticket | undefined, progressTime: number) {
    const getStepIcon = (step: MaintenanceMonitoringStepsEnum) => {
        switch (step) {
            case MaintenanceMonitoringStepsEnum.TICKET:
                return "rioglyph-warning-sign";
            case MaintenanceMonitoringStepsEnum.SCREENING:
                return "rioglyph-transfer";
            case MaintenanceMonitoringStepsEnum.REPAIR:
                return "rioglyph-workshop";
            case MaintenanceMonitoringStepsEnum.INSPECTION:
                return "rioglyph-maintenance-components";
            case MaintenanceMonitoringStepsEnum.RELEASE:
                return "rioglyph-area-out";
            default:
                return "";
        }
    };

    const getFormattedTime = (time: number): string => {
        return `${time < 60
                ? `${time} min`
                : `${Math.floor(time / 60)
                    .toString()
                    .padStart(2, "0")} h ${(time % 60).toString().padStart(2, "0")} min`
            }`;
    };

    const getStepEstimatedTime = (
        step: MaintenanceMonitoringTimelineStep
    ): number => {
        const getStringTime = () => {
            switch (step.step) {
                case MaintenanceMonitoringStepsEnum.SCREENING:
                    return ticket?.screening?.estimatedTimeTroubleshooting || "00:00";
                case MaintenanceMonitoringStepsEnum.REPAIR:
                    return ticket?.repair?.estimatedTime || "00:00";
                case MaintenanceMonitoringStepsEnum.INSPECTION:
                    return ticket?.inspection?.estimatedTime || "00:00";
                case MaintenanceMonitoringStepsEnum.RELEASE:
                    return ticket?.release?.estimatedTime || "00:00";
                default:
                    return "00:00";
            }
        };

        return convertTimeToMinutes(getStringTime()) ?? step.estimatedTime;
    };

    const getStepTime = (step: MaintenanceMonitoringTimelineStep): number => {
        const stepTime =
            step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS
                ? progressTime
                : step.time;
        return stepTime ?? 0;
    };

    return {
        getStepIcon,
        getFormattedTime,
        getStepEstimatedTime,
        getStepTime,
    }
}
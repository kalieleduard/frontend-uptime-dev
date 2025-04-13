import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchScheduling } from "../api/fetchScheduling";
import { fetchTicketBySchedulingId } from "../api/fetchTickets";
import { initialTimeline } from "../dtos/ticketDto";
import { MaintenanceMonitoringStatusEnum, MaintenanceMonitoringStepsEnum } from "../enums/maintenanceMonitoring";
import { Scheduling } from "../models/schedule";
import { MaintenanceMonitoringTimelineStep, Ticket } from "../models/ticket";
import { convertTimeToMinutes } from "../utils/dateUtils";

export function useTicketForm() {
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

            const ticket = await fetchTicketBySchedulingId(schedulingId);
            setTicket({
                ...ticket,
                request: { ...ticket?.request, schedulingId },
                timeline: ticket?.timeline ?? initialTimeline,
            });

            setTimeline(ticket?.timeline ?? initialTimeline);
            const currentStep = (ticket?.timeline ?? initialTimeline)?.findIndex(step => !step.time);
            setStep(currentStep < 0 ? 0 : currentStep), setCurrentStatusStep(currentStep < 0 ? 0 : currentStep);
        }

        fetchData();
    }, [searchParams]);

    const [doneTime, setDoneTime] = useState<number>(0);
    const [progressTime, setProgressTime] = useState<number>(0);
    const [totalTime, setTotalTime] = useState<number>(0);
    const [overTime, setOverTime] = useState<number>(0);
    useEffect(() => {
        const interval = setInterval(() => {
            const done = timeline
                .filter(step => step.status === MaintenanceMonitoringStatusEnum.DONE)
                .reduce((acc, step) => acc + (step.time ?? 0), 0);
            setDoneTime(done);

            const progress = timeline
                .filter(step => step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS)
                .reduce((acc, step) => acc + (Math.floor((new Date().getTime() - step?.date!.getTime()) / 60000)), 0);
            setProgressTime(progress);

            const findEstimatedTime = (step: MaintenanceMonitoringStepsEnum): number => {
                return timeline.find(el => el.step === MaintenanceMonitoringStepsEnum.REPAIR)?.estimatedTime ?? 0;
            }

            const estimatedTime =
                (convertTimeToMinutes(ticket?.repair?.estimatedTime ?? '0:0') ?? findEstimatedTime(MaintenanceMonitoringStepsEnum.REPAIR)) +
                (convertTimeToMinutes(ticket?.inspection?.estimatedTime ?? '0:0') ?? findEstimatedTime(MaintenanceMonitoringStepsEnum.INSPECTION)) +
                (convertTimeToMinutes(ticket?.screening?.estimatedTimeTroubleshooting ?? '0:0') ?? findEstimatedTime(MaintenanceMonitoringStepsEnum.SCREENING)) +
                (convertTimeToMinutes(ticket?.release?.estimatedTime ?? '0:0') ?? findEstimatedTime(MaintenanceMonitoringStepsEnum.RELEASE));

            setTotalTime((done + progress) > estimatedTime ? (done + progress) : estimatedTime);
            setOverTime((done + progress) - estimatedTime < 0 ? 0 : (done + progress) - estimatedTime);
        }, 1000);
        return () => clearInterval(interval);
    }, [
        step, timeline,
        ticket?.repair?.estimatedTime,
        ticket?.inspection?.estimatedTime,
        ticket?.screening?.estimatedTimeTroubleshooting,
        ticket?.release?.estimatedTime,
    ]);

    return {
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
    }
}

export function useTicketFormTimeline(ticket: Ticket | undefined, progressTime: number) {
    const getStepIcon = (step: MaintenanceMonitoringStepsEnum) => {
        switch (step) {
            case MaintenanceMonitoringStepsEnum.TICKET:
                return 'rioglyph-warning-sign';
            case MaintenanceMonitoringStepsEnum.SCREENING:
                return 'rioglyph-transfer';
            case MaintenanceMonitoringStepsEnum.REPAIR:
                return 'rioglyph-workshop';
            case MaintenanceMonitoringStepsEnum.INSPECTION:
                return 'rioglyph-maintenance-components';
            case MaintenanceMonitoringStepsEnum.RELEASE:
                return 'rioglyph-area-out';
            default:
                return '';
        }
    }

    const getFormattedTime = (time: number): string => {
        return `${time < 60 ?
            `${time} min` :
            `${Math.floor(time / 60).toString().padStart(2, '0')} h ${(time % 60).toString().padStart(2, '0')} min`
            }`
    }

    const getStepEstimatedTime = (step: MaintenanceMonitoringTimelineStep): number => {
        const getStringTime = () => {
            switch (step.step) {
                case MaintenanceMonitoringStepsEnum.SCREENING:
                    return ticket?.screening?.estimatedTimeTroubleshooting || '00:00';
                case MaintenanceMonitoringStepsEnum.REPAIR:
                    return ticket?.repair?.estimatedTime || '00:00';
                case MaintenanceMonitoringStepsEnum.INSPECTION:
                    return ticket?.inspection?.estimatedTime || '00:00';
                case MaintenanceMonitoringStepsEnum.RELEASE:
                    return ticket?.release?.estimatedTime || '00:00';
                default:
                    return '00:00';
            }
        }

        return convertTimeToMinutes(getStringTime()) ?? step.estimatedTime;
    }

    const getStepTime = (step: MaintenanceMonitoringTimelineStep): number => {
        const stepTime = step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? progressTime : step.time;
        return stepTime ?? 0;
    }

    return {
        getStepIcon,
        getFormattedTime,
        getStepEstimatedTime,
        getStepTime,
    }
}
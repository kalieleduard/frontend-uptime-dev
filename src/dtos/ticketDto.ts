import { MaintenanceMonitoringStatusEnum, MaintenanceMonitoringStepsEnum } from "../enums/maintenanceMonitoring";
import { Ticket } from "../models/ticket";

const getStatus = (hasCheckIn: boolean, hasCheckOut: boolean): MaintenanceMonitoringStatusEnum => {
    if (hasCheckIn && hasCheckOut) {
        return MaintenanceMonitoringStatusEnum.DONE;
    } else if (hasCheckIn) {
        return MaintenanceMonitoringStatusEnum.IN_PROGRESS;
    } else {
        return MaintenanceMonitoringStatusEnum.PENDING;
    }
}

const getTime = (checkIn: Date, checkOut: Date): number => {
    return (checkOut.getTime() - checkIn.getTime()) / 60000;
}

export const initialTimeline = [
    {
        step: MaintenanceMonitoringStepsEnum.TICKET,
        estimatedTime: 90,
        status: MaintenanceMonitoringStatusEnum.PENDING,
    },
    {
        step: MaintenanceMonitoringStepsEnum.SCREENING,
        estimatedTime: 90,
        status: MaintenanceMonitoringStatusEnum.PENDING,
    },
    {
        step: MaintenanceMonitoringStepsEnum.REPAIR,
        estimatedTime: 90,
        status: MaintenanceMonitoringStatusEnum.PENDING,
    },
    {
        step: MaintenanceMonitoringStepsEnum.INSPECTION,
        estimatedTime: 90,
        status: MaintenanceMonitoringStatusEnum.PENDING,
    },
    {
        step: MaintenanceMonitoringStepsEnum.RELEASE,
        estimatedTime: 90,
        status: MaintenanceMonitoringStatusEnum.PENDING,
    },
];

export const ticketDto = (data: any): Ticket => {

    const request = data.status === 'TICKET' ? data.step : data.finishedSteps?.find((step: any) => step.maintenanceScheduleId);
    const screening = data.status === 'SCREENING' ? data.step : data.finishedSteps?.find((step: any) => step.corporateTaxId);

    return {
        id: data.id,
        step: data.status || 'TICKET',
        request: {
            schedulingId: data.maintenanceScheduleId,
            checkIn: request?.checkInDate ? new Date(request.checkInDate + 'T' + request.checkInHour) : undefined,
            checkOut: request?.checkOutDate ? new Date(request.checkOutDate + 'T' + request.checkOutHour) : undefined
        },
        screening: {
            dealership: screening?.dealership,
            corporateTaxId: screening?.corporateTaxId,
            location: screening?.location,
            agentName: screening?.agentName,
            checkIn: screening?.checkInDate ? new Date(screening?.checkInDate + 'T' + screening?.checkInHour) : undefined,
            checkOut: screening?.checkOutDate ? new Date(screening?.checkOutDate + 'T' + screening?.checkOutHour) : undefined,
            checkInDriverLocation: screening?.checkInDriverLocation,
            serviceOrder: screening?.serviceOrder,
            serviceOrderDate: screening?.serviceOrderDate ? new Date(screening?.serviceOrderDate + 'T' + screening?.serviceOrderHour) : undefined,
            failIndication: screening?.failIndication,
            failCode: screening?.failCode,
            diagnosisTool: screening?.diagnosisTool,
            diagnosisReport: screening?.diagnosisReport,
            troubleshootingDoc: screening?.troubleshootingDoc,
            estimatedTimeTroubleshooting: screening?.estimatedTimeTroubleshooting,
            estimatedTimeBoxEntry: screening?.estimatedTimeBoxEntry,
            estimatedTimeRepair: screening?.estimatedTimeRepair,
            report: screening?.report
        },
        timeline: [
            {
                step: MaintenanceMonitoringStepsEnum.TICKET,
                estimatedTime: 90,
                status: getStatus(!!request?.checkInDate, !!request?.checkOutDate),
                date: request?.checkInDate ? new Date(data.step.checkInDate + 'T' + request?.checkInHour) : undefined,
                time: request?.checkOutDate ? getTime(new Date(data.step.checkInDate + 'T' + request?.checkInHour), new Date(data.step.checkOutDate + 'T' + request?.checkOutHour)) : undefined
            },
            {
                step: MaintenanceMonitoringStepsEnum.SCREENING,
                estimatedTime: 90,
                status: getStatus(!!screening?.checkInDate, !!screening?.checkOutDate),
                date: screening?.checkInDate ? new Date(data.step.checkInDate + 'T' + screening?.checkInHour) : undefined,
                time: screening?.checkOutDate ? getTime(new Date(data.step.checkInDate + 'T' + screening?.checkInHour), new Date(data.step.checkOutDate + 'T' + screening?.checkOutHour)) : undefined
            },
            {
                step: MaintenanceMonitoringStepsEnum.REPAIR,
                estimatedTime: 90,
                status: MaintenanceMonitoringStatusEnum.PENDING,
            },
            {
                step: MaintenanceMonitoringStepsEnum.INSPECTION,
                estimatedTime: 90,
                status: MaintenanceMonitoringStatusEnum.PENDING,
            },
            {
                step: MaintenanceMonitoringStepsEnum.RELEASE,
                estimatedTime: 90,
                status: MaintenanceMonitoringStatusEnum.PENDING,
            },
        ]
    };
}
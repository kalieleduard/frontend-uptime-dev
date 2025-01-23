import { useEffect, useState } from "react";
import { StatusBar } from "@rio-cloud/rio-uikit";
import { MaintenanceMonitoringStepsEnum, MaintenanceMonitoringStatusEnum } from "../../../../enums/maintenanceMonitoring";
import { MaintenanceMonitoringTimelineStep, Ticket } from "../../../../models/ticket";

interface ITimelineProps {
    step: number;
    setStep: (step: number) => void;
    currentStatusStep: number | undefined;
    timeline: MaintenanceMonitoringTimelineStep[];
    ticket: Ticket | undefined;
}

const Timeline = ({ step, setStep, currentStatusStep, timeline }: ITimelineProps) => {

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

    return (
        <div>
            <div
                className="display-grid grid-cols-5 margin-auto margin-top-20 width-100pct"
            // style={{ maxWidth: '1280px' }}
            >
                {
                    timeline.map((step: MaintenanceMonitoringTimelineStep, index) => (
                        <div
                            key={`step_${index}`}
                            className={`
                                    padding-15 border-width-1 rounded text-color-gray margin-x-15 cursor-pointer
                                    ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ?
                                    'border-color-primary bg-white' :
                                    step.status === MaintenanceMonitoringStatusEnum.DONE ? 'border-color-success bg-white' : 'border-color-gray bg-lightest'
                                }
                                `}
                            onClick={() => setStep(index)}
                        >
                            <div className="flex items-center">
                                <div>
                                    <i
                                        className={`
                                                rioglyph 
                                                ${step.status === MaintenanceMonitoringStatusEnum.DONE ? 'rioglyph-ok' : getStepIcon(step.step)} 
                                                ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'text-color-primary' :
                                                step.status === MaintenanceMonitoringStatusEnum.DONE ? 'text-color-success' : 'text-color-gray'
                                            }
                                            `}
                                        style={{ fontSize: '25px' }}
                                    />
                                </div>
                                <div className="flex flex-col margin-left-20 width-100pct">
                                    <div className="border border-bottom-only flex justify-between padding-y-5">
                                        <span
                                            className={`
                                                    font-bold 
                                                    ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'text-color-primary' :
                                                    step.status === MaintenanceMonitoringStatusEnum.DONE ? 'text-color-success' : 'text-color-gray'
                                                }
                                                    `}
                                        >
                                            {step.step}
                                        </span>
                                        <span>
                                            <i className="rioglyph rioglyph-time-alt"></i>{' '}
                                            {Math.floor(step.estimatedTime / 60).toString().padStart(2, '0')}:{(step.estimatedTime % 60).toString().padStart(2, '0')}h
                                        </span>
                                    </div>
                                    <div
                                        className={`
                                                flex justify-between padding-y-5
                                                ${step.status === MaintenanceMonitoringStatusEnum.DONE ? 'text-color-success' : ''}
                                            `}
                                    >
                                        <span>
                                            {
                                                step.date ?
                                                    `${step.date.getDate().toString().padStart(2, '0')}/${(step.date.getMonth() + 1).toString().padStart(2, '0')}/${step.date.getFullYear()}`
                                                    : '--/--/----'
                                            }
                                        </span>
                                        <span>
                                            <i className="rioglyph rioglyph-time-alt"></i>{' '}
                                            {
                                                step.time
                                                    ? `${Math.floor(step.time / 60).toString().padStart(2, '0')}:${(step.time % 60).toString().padStart(2, '0')}h`
                                                    : '--:--h'
                                            }
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div
                                className={`
                                        margin-top-10 width-100pct rounded-circle border-width-1 text-center padding-2
                                        ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'bg-highlight-lightest border-color-highlight-light text-color-highlight-dark text-bold' :
                                        step.status === MaintenanceMonitoringStatusEnum.DONE ? 'bg-emerald-50 border-emerald-300 text-color-success text-bold' : 'bg-decent border-color-gray'
                                    }
                                    `}
                            >{step.status}</div>
                        </div>
                    ))}
            </div>

            <div className="margin-top-20 margin-bottom-10">
                Tempo em {timeline[step ?? 0]?.step}
            </div>
            <StatusBar
                icon={{ name: 'rioglyph rioglyph-time', color: 'text-color-status-working' }}
                label={{
                    value: `${progressTime < 60 ? 
                        `${progressTime} min` : 
                        `${Math.floor(progressTime / 60).toString().padStart(2, '0')} h ${(progressTime % 60).toString().padStart(2, '0')} min`
                    }`,
                    alignment: 'left', color: 'text-color-status-working'
                }}
                progress={[
                    {
                        percentage: (progressTime / timeline[step ?? 0]?.estimatedTime) * 100,
                        color: 'progress-bar-status-working',
                    },
                    {
                        percentage: (1 - (progressTime / timeline[step ?? 0]?.estimatedTime)) * 100,
                        color: 'progress-bar-light',
                    },
                ]}
            />
        </div>
    )
};

export default Timeline;
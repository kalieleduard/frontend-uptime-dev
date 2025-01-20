import { StatusBar } from "@rio-cloud/rio-uikit";
import { MaintenanceMonitoringStepsEnum, MaintenanceMonitoringStatusEnum } from "../../../../enums/maintenanceMonitoring";

interface IMaintenanceMonitoringStep {
    step: MaintenanceMonitoringStepsEnum;
    estimatedTime: number;
    date?: Date;
    time?: number;
    status: MaintenanceMonitoringStatusEnum;
}

interface ITimelineProps {
    setStep: (step: number) => void;
}

const Timeline = ({ setStep }: ITimelineProps) => {
    const steps: IMaintenanceMonitoringStep[] = [
        {
            step: MaintenanceMonitoringStepsEnum.REQUEST,
            estimatedTime: 90,
            date: new Date(),
            time: 90,
            status: MaintenanceMonitoringStatusEnum.DONE,
        },
        {
            step: MaintenanceMonitoringStepsEnum.SCREENING,
            estimatedTime: 90,
            status: MaintenanceMonitoringStatusEnum.IN_PROGRESS,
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

    const getStepIcon = (step: MaintenanceMonitoringStepsEnum) => {
        switch (step) {
            case MaintenanceMonitoringStepsEnum.REQUEST:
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

    return (
        <div>
            <div
                className="display-grid grid-cols-5 margin-auto margin-top-20 width-100pct"
            // style={{ maxWidth: '1280px' }}
            >
                {
                    steps.map((step: IMaintenanceMonitoringStep, index) => (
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
                Tempo em Chamado
            </div>
            <StatusBar
                icon={{ name: 'rioglyph rioglyph-time', color: 'text-color-status-working' }}
                label={{
                    value: `${steps.reduce((prev, current) => prev += (current.status === MaintenanceMonitoringStatusEnum.DONE ? current.time! : 0), 0)} min`,
                    alignment: 'left', color: 'text-color-status-working'
                }}
                progress={[
                    {
                        percentage: steps.reduce((prev, current) => prev += (current.status === MaintenanceMonitoringStatusEnum.DONE ? current.time! : 0), 0) / steps.reduce((prev, current) => prev += current.estimatedTime, 0) * 100,
                        color: 'progress-bar-status-working',
                        tooltip: <span>{steps.reduce((prev, current) => prev += (current.status === MaintenanceMonitoringStatusEnum.DONE ? current.time! : 0), 0) / steps.reduce((prev, current) => prev += current.estimatedTime, 0) * 100}%</span>
                    },
                    {
                        percentage: steps.reduce((prev, current) => prev += (current.status !== MaintenanceMonitoringStatusEnum.DONE ? current.time! : 0), 0) / steps.reduce((prev, current) => prev += current.estimatedTime, 0) * 100,
                        color: 'progress-bar-light',
                        tooltip: <span>{steps.reduce((prev, current) => prev += (current.status !== MaintenanceMonitoringStatusEnum.DONE ? current.time! : 0), 0) / steps.reduce((prev, current) => prev += current.estimatedTime, 0) * 100}%</span>
                    },
                ]}
            />
        </div>
    )
};

export default Timeline;
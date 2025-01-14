import { MaintenanceMonitoringStepsEnum, MaintenanceMonitoringStatusEnum } from "../../../../enums/maintenanceMonitoring";

interface IMaintenanceMonitoringStep {
    step: MaintenanceMonitoringStepsEnum;
    estimatedTime: number;
    date?: Date;
    time?: number;
    status: MaintenanceMonitoringStatusEnum;
}

const Timeline = () => {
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
        <div className="display-grid gap-20 grid-cols-5 margin-top-20">
            {
                steps.map((step: IMaintenanceMonitoringStep, index) => (
                    <div
                        key={`step_${index}`}
                        className={
                            `padding-15 border-width-1 rounded text-color-gray
                                        ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'border-color-primary bg-white' : 'border-color-gray bg-lightest'}
                                        `
                        }
                    >
                        <div className="flex items-center">
                            <div>
                                <i
                                    className={`rioglyph ${getStepIcon(step.step)} ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'text-color-primary' : ''}`}
                                    style={{ fontSize: '25px' }}
                                />
                            </div>
                            <div className="flex flex-col margin-left-20 width-100pct">
                                <div className="border border-bottom-only flex justify-between padding-y-5">
                                    <span className={`font-bold ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'text-color-primary' : ''}`}>
                                        {step.step}
                                    </span>
                                    <span>
                                        <i className="rioglyph rioglyph-time-alt"></i>{' '}
                                        {Math.floor(step.estimatedTime / 60).toString().padStart(2, '0')}:{(step.estimatedTime % 60).toString().padStart(2, '0')}h
                                    </span>
                                </div>
                                <div className="flex justify-between padding-y-5">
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
                                            ${step.status === MaintenanceMonitoringStatusEnum.IN_PROGRESS ? 'bg-highlight-lighter border-color-highlight-dark text-color-highlight-dark text-bold' : 'bg-decent border-color-gray'}
                                        `}
                        >{step.status}</div>
                    </div>
                ))}
        </div>
    )
};

export default Timeline;
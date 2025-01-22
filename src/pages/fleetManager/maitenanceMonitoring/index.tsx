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
import { MaintenanceMonitoringStatusEnum, MaintenanceMonitoringStepsEnum } from "../../../enums/maintenanceMonitoring";

export interface IMaintenanceMonitoringTimelineStep {
    step: MaintenanceMonitoringStepsEnum;
    estimatedTime: number;
    date?: Date;
    time?: number;
    status: MaintenanceMonitoringStatusEnum;
}

const MaintenanceMonitoring = () => {
    const [searchParams] = useSearchParams();

    const [step, setStep] = useState<number | undefined>(undefined);
    const [currentStatusStep, setCurrentStatusStep] = useState<number | undefined>(undefined);
    const [scheduling, setScheduling] = useState<Scheduling | undefined>(undefined);

    useEffect(() => {
        const fetchData = async () => {
            const schedulingId = searchParams.get("scheduling-id");
            if (schedulingId) {
                const scheduling = await fetchScheduling(schedulingId);
                if (scheduling) setScheduling(scheduling);
                setStep(0)
                setCurrentStatusStep(0);
            } else {
                setStep(0);
                setCurrentStatusStep(0);
            }
        }

        fetchData();
    }, [searchParams]);

    const [timeline, setTimeline] = useState<IMaintenanceMonitoringTimelineStep[]>([
        {
            step: MaintenanceMonitoringStepsEnum.REQUEST,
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
    ]);

    return (
        <AppLayout>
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
                                    setStep={(step: number) => setStep(step)}
                                    currentStatusStep={currentStatusStep}
                                    timeline={timeline}
                                />

                                <Divider className="margin-top-20" />

                                {step === 0 && <MaintenanceRequest scheduling={scheduling} fanceData={undefined} />}
                                {step === 3 && <Inspection />}
                            </div>
                        </>
                    )
                }
            </>
        </AppLayout>
    );
}

export default MaintenanceMonitoring;
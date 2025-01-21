import { useEffect, useState } from "react";
import AppLayout from "../../../layout/AppLayout";
import Timeline from "./components/timeline";
import Submenu from "./components/submenu";
import { Divider } from "@rio-cloud/rio-uikit";
import MaintenanceRequest, { mockFanceData } from "./components/maintenanceRequest";
import Inspection from "./components/inspection";
import { fetchScheduling } from "../../../api/fleetManager/fetchScheduling";
import { useSearchParams } from "react-router-dom";
import { Scheduling } from "../../../models/dealership/schedule";
import { Loading } from "../../../utils/loading";

const MaintenanceMonitoring = () => {
    const [searchParams] = useSearchParams();
    
    const [step, setStep] = useState<number | undefined>(undefined);
    const [scheduling, setScheduling] = useState<Scheduling | undefined>(undefined);

    useEffect(() => {
            const fetchData = async () => {
                const schedulingId = searchParams.get("scheduling-id");
                if(schedulingId) {
                    const scheduling = await fetchScheduling(schedulingId);
                    if(scheduling) setScheduling(scheduling);
                    setStep(0)
                } else setStep(0);
            }
    
            fetchData();
        }, [searchParams]);

    return (
        <AppLayout>
            <>
                <Submenu />
                <div className="container bg-white padding-20 width-100pct margin-top-20">
                    <h3>Progresso da manutenção</h3>
                    <Timeline setStep={(step: number) => setStep(step)} />

                    <Divider className="margin-top-20" />

                    {step === undefined && <Loading label="Carregando dados..." />}
                    {step === 0 && <MaintenanceRequest scheduling={scheduling} fanceData={mockFanceData} />}
                    {step === 3 && <Inspection />}
                </div>
            </>
        </AppLayout>
    );
}

export default MaintenanceMonitoring;
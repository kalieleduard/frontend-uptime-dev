import { useState } from "react";
import AppLayout from "../../../layout/AppLayout";
import Timeline from "./components/timeline";
import Submenu from "./components/submenu";
import { Divider } from "@rio-cloud/rio-uikit";
import MaintenanceRequest, { mockFanceData, mockScheduling } from "./components/maintenanceRequest";
import Inspection from "./components/inspection";

const MaintenanceMonitoring = () => {
    const [step, setStep] = useState<number>(0);

    return (
        <AppLayout>
            <>
                <Submenu />
                <div className="container bg-white padding-20 width-100pct margin-top-20">
                    <h3>Progresso da manutenção</h3>
                    <Timeline setStep={(step: number) => setStep(step)} />

                    <Divider className="margin-top-20" />

                    {step === 0 && <MaintenanceRequest scheduling={mockScheduling} fanceData={mockFanceData} />}
                    {step === 3 && <Inspection />}
                </div>
            </>
        </AppLayout>
    );
}

export default MaintenanceMonitoring;
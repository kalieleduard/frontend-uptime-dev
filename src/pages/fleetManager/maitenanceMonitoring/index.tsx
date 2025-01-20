import AppLayout from "../../../layout/AppLayout";
import Timeline from "./components/timeline";
import Submenu from "./components/submenu";
import { Divider } from "@rio-cloud/rio-uikit";
import MaintenanceRequest, { mockFanceData, mockScheduling } from "./components/maintenanceRequest";

const MaintenanceMonitoring = () => {
    

    return (
        <AppLayout>
            <>
                <Submenu />
                <div className="container bg-white padding-20 width-100pct margin-top-20">
                    <h3>Progresso da manutenção</h3>
                    <Timeline />

                    <Divider className="margin-top-20" />

                    <MaintenanceRequest scheduling={mockScheduling} fanceData={mockFanceData} />
                </div>
            </>
        </AppLayout>
    );
}

export default MaintenanceMonitoring;
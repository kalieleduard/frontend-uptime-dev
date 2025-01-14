import AppLayout from "../../../layout/AppLayout";
import Timeline from "../../dealership/maitenanceMonitoring/components/timeline";
import Submenu from "./components/submenu";

const MaintenanceMonitoring = () => {
    

    return (
        <AppLayout>
            <>
                <Submenu />
                <div className="container bg-white padding-20 width-100pct margin-top-20">
                    <h3>Progresso da manutenção</h3>
                    <Timeline />
                </div>
            </>
        </AppLayout>
    );
}

export default MaintenanceMonitoring;
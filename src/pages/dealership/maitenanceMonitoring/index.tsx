import Page from "../Page";
import Submenu from "./components/submenu";
import Timeline from "./components/timeline";

const MaintenanceMonitoring = () => {
    return (
        <Page>
            <>
                <Submenu />
                <div className="container bg-white padding-20 width-100pct margin-top-20">
                    <h3>Progresso da manutenção</h3>
                    <Timeline />
                </div>
            </>
        </Page>
    );
}

export default MaintenanceMonitoring;
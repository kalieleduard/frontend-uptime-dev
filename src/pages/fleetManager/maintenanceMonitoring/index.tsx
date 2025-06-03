import AppLayout from "../../../layout/AppLayout";
import KanbanPage from "../../../components/kanban";

const MaintenanceMonitoring = () => {
    return (
        <AppLayout>
            <KanbanPage persona="MANAGER" />
        </AppLayout>
    );
};

export default MaintenanceMonitoring;
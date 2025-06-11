import Page from "../Page";
import KanbanPage from "../../../components/kanban";

const KanbanComponent = (props: any) => {
    return (
        <KanbanPage persona="TOWER" assetIds={props.assetIds} />
    );
};

const MaintenanceMonitoring = () => {
    return (
        <Page>
            <KanbanComponent />
        </Page>
    );
};

export default MaintenanceMonitoring;
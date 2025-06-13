import Page from "../Page";
import KanbanPage from "../../../components/kanban";

const KanbanComponent = (props: any) => {
    return (
        <KanbanPage persona="PARTNERSHIP" assetIds={props.assetIds} />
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
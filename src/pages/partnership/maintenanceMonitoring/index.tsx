import KanbanPage from "../../../components/kanban";

const KanbanComponent = (props: any) => {
    return (
        <KanbanPage persona="PARTNERSHIP" assetIds={props.assetIds} />
    );
};

const MaintenanceMonitoring = () => {
    return <KanbanComponent />;
};

export default MaintenanceMonitoring;
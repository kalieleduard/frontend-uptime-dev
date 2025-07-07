import KanbanPage from "../../../components/kanban";

const KanbanComponent = (props: any) => {
    return (
        <KanbanPage persona="TOWER" assetIds={props.assetIds} />
    );
};

const MaintenanceMonitoring = (props: any) => {
    return <KanbanComponent {...props} />;
};

export default MaintenanceMonitoring;
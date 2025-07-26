import KanbanPage from "../../../../components/kanban";

const History = (props: any) => {
    return <KanbanPage persona="MANAGER" finalized={true} {...props} />;
};

export default History;
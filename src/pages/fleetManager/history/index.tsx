import KanbanPage from "../../../components/kanban";
import AppLayout from "../../../layout/AppLayout";

const History = () => {
    return (
        <AppLayout>
            <KanbanPage persona="MANAGER" finalized={true} />
        </AppLayout>
    );
};

export default History;
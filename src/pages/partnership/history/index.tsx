import Page from "../Page";
import KanbanPage from "../../../components/kanban";

const History = () => {
    return (
        <Page>
            <KanbanPage persona="PARTNERSHIP" finalized={true} />
        </Page>
    );
};

export default History;
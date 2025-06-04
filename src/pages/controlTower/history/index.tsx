import Page from "../Page";
import KanbanPage from "../../../components/kanban";

const History = () => {
    return (
        <Page>
            <KanbanPage persona="TOWER" finalized={true} />
        </Page>
    );
};

export default History;
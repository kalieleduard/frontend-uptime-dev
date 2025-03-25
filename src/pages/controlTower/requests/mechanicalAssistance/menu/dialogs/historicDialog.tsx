import { Dialog } from "@rio-cloud/rio-uikit";

interface IHistoricDialogProps {
    open: boolean;
    onClose: () => void;
}

const HistoricDialog = (props: IHistoricDialogProps) => {
    return (
      <Dialog
        show={props.open}
        title="Histórico da solicitação"
        bsSize="sm"
        onClose={props.onClose}
        body={
          <div></div>
        }
      />
    );
  };
  
  export default HistoricDialog;
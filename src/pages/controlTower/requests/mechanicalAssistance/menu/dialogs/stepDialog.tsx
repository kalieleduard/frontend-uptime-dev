import { Dialog } from "@rio-cloud/rio-uikit";

interface IStepDialogProps {
    open: boolean;
    onClose: () => void;
}

const StepDialog = (props: IStepDialogProps) => {
    return (
      <Dialog
        show={props.open}
        title="Etapas do acionamento"
        bsSize="sm"
        onClose={props.onClose}
        body={
          <div></div>
        }
      />
    );
  };
  
  export default StepDialog;
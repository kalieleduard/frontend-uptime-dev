import { Dialog } from "@rio-cloud/rio-uikit";
import CallForm from "../components/form/callForm";
import { MechanicalService } from "../../../../../models/mechanicalService";
import { useMechanicalServiceForm } from "../../../../../hooks/useMechanicalServiceForm";
import { useEffect } from "react";

interface IFormDialogProps {
    showDialog: boolean;
    onClose: () => void;
    service: MechanicalService | null;
}

export const FormDialog = ({ showDialog, onClose, service }: IFormDialogProps) => {
    const { service: serviceForm, setService: setServiceForm } = useMechanicalServiceForm();

    useEffect(() => {
        if (service) {
            setServiceForm(service);
        }
    }, [service]);
    
    return (
        <Dialog 
            title="Dados da ocorrência"
            show={showDialog}
            onClose={onClose}
            bsSize="xl"
            body={(
                <CallForm service={serviceForm} setService={setServiceForm} />
            )}
        />
    );
};
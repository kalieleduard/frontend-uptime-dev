import Button from "@rio-cloud/rio-uikit/Button";
import Dialog from "@rio-cloud/rio-uikit/Dialog";
import { Asset } from "../../../models/fleetManager/asset";

interface ICheckupDetailDialogProps {
    asset?: Asset;
    showCheckupDetailDialog: boolean;
    setShowCheckupDetailDialog: (show: boolean) => void;
}

const CheckupDetailDialog = ({ asset, showCheckupDetailDialog, setShowCheckupDetailDialog }: ICheckupDetailDialogProps) => {
    if(!asset || (asset.nextCheckups.length === 0)) return null;

    return (
        <Dialog
            show={showCheckupDetailDialog}
            title="Detalhes da revisão"
            subtitle="Confira abaixo as informações sobre sua revisão:"
            footer={
                <Button
                    onClick={() => setShowCheckupDetailDialog(false)}
                    className="btn btn-primary"
                    bsSize="lg"
                >
                    Fechar
                </Button>
            }
            body={
                <div className="w-full mx-auto bg-white rounded-lg p-6">
                    <h1 className="text-size-20 font-bold mb-4">Plano de Revisão</h1>

                    <section className="margin-bottom-20">
                        <h2 className="text-size-16 font-semibold mb-2">
                            Revisão {asset.nextCheckups[0].checkup.name} {asset.nextCheckups[0].checkup.odometer} km
                        </h2>
                        <ul className="list-disc list-inside space-y-1">
                            {
                                asset.nextCheckups[0].checkup.services
                                    .filter((service) => !service.isOilChange)
                                    .map((service, index) => (
                                        <li key={index}>
                                            {service.description}
                                        </li>
                                    ))
                            }
                        </ul>
                    </section>

                    <section className="margin-bottom-20">
                        <h2 className="text-size-16 font-semibold mb-2">
                            Revisão de Lubrificação
                        </h2>
                        <ul className="list-disc list-inside space-y-1">
                            {
                                asset.nextCheckups[0].checkup.services
                                    .filter((service) => service.isOilChange)
                                    .map((service, index) => (
                                        <li key={index}>
                                            {service.description}
                                        </li>
                                    ))
                            }
                        </ul>
                    </section>
                </div>
            }
            onCloseValidation={() => {
                setShowCheckupDetailDialog(false)
                return true;
            }}
            className="dialog-agendamento"
            showCloseButton
        />
    );
}

export default CheckupDetailDialog;
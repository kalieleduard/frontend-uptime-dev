import { useState } from "react";
import { Select } from "@rio-cloud/rio-uikit";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import { mechanicalServiceSteps } from "../../../../../hooks/useMechanicalServiceList";
import { MechanicalService } from "../../../../../models/mechanicalService";
import ErrorDialog from "../../../../../components/dialogs/ErrorDialog";

interface IChangeStepFormProps {
    step: MechanicalServiceSteps;
    service: MechanicalService | null;
    checkInService: (service: MechanicalService, step: MechanicalServiceSteps) => Promise<boolean>;
    checkOutService: (service: MechanicalService, step: MechanicalServiceSteps) => Promise<boolean>;
    onClose: () => void;
}

const ChangeStepForm = ({ step, service, checkInService, checkOutService, onClose }: IChangeStepFormProps) => {
    const stepFound = mechanicalServiceSteps.find((s) => s.step === step);
    const stepHistory = service?.steps?.find((s) => s.step === step)?.checkHistory;

    const [nextStep, setNextStep] = useState<MechanicalServiceSteps | null>(null);
    const [loading, setLoading] = useState(false);
    const [errorDialog, setErrorDialog] = useState({ show: false, title: '', body: '' });

    return <div className="w-full">
        <div className="text-size-h4 font-bold">Avançar etapa</div>
        <div className="text-color-status-resting text-size-14 mb-8">Selecione a etapa que o item será movido</div>

        <div className="w-full border border-sky-600 rounded p-4">
            <div className="text-bold mb-4">{stepFound && stepFound.label?.charAt(0).toUpperCase() + stepFound.label?.slice(1).toLowerCase()}: {service?.vehicleName}</div>
            <hr />
            <div>
                <div className="flex justify-between py-4">
                    <div>Início:</div>
                    <div>{stepHistory?.[0]?.checkInAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>
                </div>
                <div className="flex justify-between py-4">
                    <div>Conclusão:</div>
                    <div>{stepHistory?.[stepHistory?.length - 1]?.checkOutAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) ?? 'Não concluído'}</div>
                </div>
                <div className="flex justify-between py-4">
                    <div>Duração:</div>
                    <div>{stepHistory?.[stepHistory?.length - 1]?.checkOutAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })} - {stepHistory?.[0]?.checkInAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>
                </div>

            </div>
            <div className="p-1 mt-4 border rounded-full text-sky-600 w-full border-sky-300 text-center bg-sky-50">Em progresso</div>
        </div>

        <div className="flex justify-between w-full gap-6 mt-8">
            <div className="form-group form-group-lg w-full">
                <label htmlFor="nextStep">Próxima etapa</label>
                <Select
                    id="nextStep"
                    options={mechanicalServiceSteps
                        .filter((s) => s.step && s.step !== step)
                        .map((s) => ({
                            label: s.label?.charAt(0).toUpperCase() + s.label?.slice(1).toLowerCase(),
                            value: s.step,
                            id: s.step!.toString(),
                        }))}
                    value={nextStep ? [nextStep.toString()] : []}
                    onChange={(e) => setNextStep(e?.value ?? null)}
                    placeholder="Selecione a próxima etapa"
                    className="w-full"
                />
            </div>
        </div>

        <div className="flex justify-end mt-2">
            <button
                className={`btn btn-primary w-[150px] ${loading ? "btn-loading disabled" : ""}`}
                type="button"
                disabled={!nextStep}
                onClick={async () => {
                    if (!service || !nextStep) return;
                    setLoading(true);

                    const checkInSuccess = await checkInService(service, nextStep);
                    if (!checkInSuccess) {
                        setLoading(false);
                        setErrorDialog({ show: true, title: 'Erro ao avançar etapa', body: 'Verifique os dados e tente novamente ou entre em contato com o suporte.' });
                        return;
                    }
                    const checkOutSuccess = await checkOutService(service, step);
                    if (!checkOutSuccess) {
                        setLoading(false);
                        setErrorDialog({ show: true, title: 'Erro ao avançar etapa', body: 'Verifique os dados e tente novamente ou entre em contato com o suporte.' });
                        return;
                    }

                    onClose();
                    setLoading(false);
                }}
            >Salvar</button>
        </div>

        <ErrorDialog
            show={errorDialog.show}
            title={errorDialog.title}
            body={errorDialog.body}
            onClose={() => setErrorDialog({ show: false, title: '', body: '' })}
        />
    </div>;
};

export default ChangeStepForm;
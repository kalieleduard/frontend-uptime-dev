import { useState } from "react";
import { Select } from "@rio-cloud/rio-uikit";
import { MechanicalServiceStepEnum } from "../../../../../../enums/mechanicalServiceStep";
import { MechanicalService } from "../../../../../../models/mechanicalService";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

interface IChangeStepFormProps {
    step: MechanicalServiceStepEnum;
    stepId: string;
    mechanicalService: MechanicalService | null;
    changeStep: (service: MechanicalService, from: MechanicalServiceStepEnum, to: MechanicalServiceStepEnum) => Promise<boolean>;
    onClose: () => void;
    requiredFields: string[];
    isValidStep: (requiredFields: string[]) => boolean;
}

const ChangeStepForm = (props: IChangeStepFormProps) => {
    const stepFound = Object.values(MechanicalServiceStepEnum).find((s) => s === props.step);
    const step = props.mechanicalService?.steps?.find((s) => s.id === props.stepId);

    const [nextStep, setNextStep] = useState<MechanicalServiceStepEnum | null>(null);
    const [loading, setLoading] = useState(false);
    const [errorDialog, setErrorDialog] = useState({ show: false, title: '', body: '' });

    return <div className="w-full">
        <div className="text-size-h4 font-bold">Avançar etapa</div>
        <div className="text-color-status-resting text-size-14 mb-8">Selecione a etapa que o item será movido</div>

        <div className="w-full border border-sky-600 rounded p-4">
            <div className="text-bold mb-4">{stepFound}: {props.mechanicalService?.vehicleName}</div>
            <hr />
            <div>
                <div className="flex justify-between py-4">
                    <div>Início:</div>
                    <div>{step?.checkInAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>
                </div>
                <div className="flex justify-between py-4">
                    <div>Conclusão:</div>
                    <div>{step?.checkOutAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) ?? 'Não concluído'}</div>
                </div>
                <div className="flex justify-between py-4">
                    <div>Duração:</div>
                    <div>{step?.checkOutAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) ?? 'Não concluído'} - {step?.checkInAt?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>
                </div>

            </div>
            <div className="p-1 mt-4 border rounded-full text-sky-600 w-full border-sky-300 text-center bg-sky-50">Em progresso</div>
        </div>

        <div className="flex justify-between w-full gap-6 mt-8">
            <div className="form-group form-group-lg w-full">
                <label htmlFor="nextStep">Próxima etapa</label>
                <Select
                    id="nextStep"
                    options={Object.values(MechanicalServiceStepEnum)
                        .filter((s) => s !== props.step)
                        .map((s) => ({
                            label: s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
                            value: s as MechanicalServiceStepEnum,
                            id: s,
                        }))}
                    value={nextStep ? [nextStep] : []}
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
                    if (!props.mechanicalService || !nextStep) return;

                    if (!props.isValidStep(props.requiredFields)) {
                        setErrorDialog({ show: true, title: 'Erro ao alterar etapa', body: 'É necessário preencher todos os campos obrigatórios para avançar/retroceder de etapa.' });
                        return;
                    }

                    setLoading(true);

                    const success = await props.changeStep(props.mechanicalService, props.step, nextStep);
                    if (!success) {
                        setLoading(false);
                        setErrorDialog({ show: true, title: 'Erro ao alterar etapa', body: 'Verifique os dados e tente novamente ou entre em contato com o suporte.' });
                        return;
                    }
                    
                    props.onClose();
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
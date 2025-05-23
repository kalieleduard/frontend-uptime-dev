import { useState } from "react";
import { Select } from "@rio-cloud/rio-uikit";
import { OccurrenceStepEnum, OccurrenceStepLabelEnum } from "../../../../../../enums/occurrenceStep";
import { Occurrence, OccurrenceStep } from "../../../../../../models/occurrence";
import ErrorDialog from "../../../../../../components/dialogs/ErrorDialog";

interface IChangeStepFormProps {
    step: OccurrenceStep;
    occurrence: Occurrence | null;
    changeStep: (service: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum) => Promise<boolean>;
    onClose: () => void;
    requiredFields: string[];
    isValidStep: (requiredFields: string[]) => boolean;
}

const ChangeStepForm = (props: IChangeStepFormProps) => {
    const stepFound = Object.values(OccurrenceStepLabelEnum).find((s) => s === props.step.name);
    const step = props.occurrence?.steps?.find((s) => s.step === props.step.step);

    const [nextStep, setNextStep] = useState<OccurrenceStepEnum | null>(null);
    const [loading, setLoading] = useState(false);
    const [errorDialog, setErrorDialog] = useState({ show: false, title: '', body: '' });

    return <div className="w-full">
        <div className="text-size-h4 font-bold">Avançar etapa</div>
        <div className="text-color-status-resting text-size-14 mb-8">Selecione a etapa que o item será movido</div>

        <div className="w-full border border-sky-600 rounded p-4">
            <div className="text-bold mb-4">{stepFound}: {props.occurrence?.vehicleName}</div>
            <hr />
            <div>
                <div className="flex justify-between py-4">
                    <div>Início:</div>
                    <div>{step?.dtStart?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>
                </div>
                <div className="flex justify-between py-4">
                    <div>Conclusão:</div>
                    <div>{step?.dtEnd?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) ?? 'Não concluído'}</div>
                </div>
                <div className="flex justify-between py-4">
                    <div>Duração:</div>
                    <div>{step?.dtEnd?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) ?? 'Não concluído'} - {step?.dtStart?.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</div>
                </div>

            </div>
            <div className="p-1 mt-4 border rounded-full text-sky-600 w-full border-sky-300 text-center bg-sky-50">Em progresso</div>
        </div>

        <div className="flex justify-between w-full gap-6 mt-8">
            <div className="form-group form-group-lg w-full">
                <label htmlFor="nextStep">Próxima etapa</label>
                <Select
                    id="nextStep"
                    options={Object.keys(OccurrenceStepEnum)
                        .filter((s) => s !== props.step.step)
                        .map((s) => ({
                            label: OccurrenceStepLabelEnum[s as keyof typeof OccurrenceStepLabelEnum],
                            value: OccurrenceStepEnum[s as keyof typeof OccurrenceStepEnum],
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
                    if (!props.occurrence || !nextStep || !props.step.step) return;

                    if (!props.isValidStep(props.requiredFields)) {
                        setErrorDialog({ show: true, title: 'Erro ao alterar etapa', body: 'É necessário preencher todos os campos obrigatórios para avançar/retroceder de etapa.' });
                        return;
                    }

                    setLoading(true);

                    const success = await props.changeStep(props.occurrence, props.step.step, nextStep);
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
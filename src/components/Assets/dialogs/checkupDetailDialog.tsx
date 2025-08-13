import Button from "@rio-cloud/rio-uikit/Button";
import Dialog from "@rio-cloud/rio-uikit/Dialog";

export type ExportStage =
  | "maintenance"
  | "complementary"
  | "checkups"
  | "rioplans"
  | "writing"
  | "done"
  | "error";

interface IExportProgressDialogProps {
  show: boolean;
  stage: ExportStage;
  progress: number; // 0..100
  detail?: string;
  errorMessage?: string;
  onClose: () => void;
}

const STAGE_LABEL: Record<ExportStage, string> = {
  maintenance: "Carregando manutenção",
  complementary: "Carregando complementos",
  checkups: "Carregando revisões",
  rioplans: "Carregando planos RIO",
  writing: "Gerando arquivo",
  done: "Concluído",
  error: "Erro ao exportar",
};

const ExportProgressDialog = ({
  show,
  stage,
  progress,
  detail,
  errorMessage,
  onClose,
}: IExportProgressDialogProps) => {
  return (
    <Dialog
      show={show}
      title="Exportando planilha"
      subtitle="Aguarde enquanto preparamos o arquivo para download."
      footer={
        <Button onClick={onClose} className="btn btn-primary" bsSize="lg">
          {stage === "done" ? "Fechar" : "Ocultar"}
        </Button>
      }
      body={
        <div className="w-full mx-auto bg-white rounded-lg p-6">
          {/* Texto da etapa atual */}
          <div className="text-size-14 text-color-secondary mb-3">
            {STAGE_LABEL[stage]}
            {detail ? ` — ${detail}` : ""}
          </div>

          {/* Barra de progresso */}
          <div className="h-[10px] w-full rounded bg-gray-200 overflow-hidden mb-2">
            <div
              className="h-full bg-green-500 transition-all duration-200"
              style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
            />
          </div>

          {/* Percentual */}
          <div className="text-right text-size-12 text-color-secondary mb-2">
            {Math.round(progress)}%
          </div>

          {/* Mensagem de erro */}
          {stage === "error" && (
            <div className="text-color-danger text-size-14">
              {errorMessage || "Algo deu errado ao gerar a planilha."}
            </div>
          )}
        </div>
      }
      onCloseValidation={() => {
        onClose();
        return true;
      }}
      className="dialog-agendamento"
      showCloseButton
    />
  );
};

export default ExportProgressDialog;

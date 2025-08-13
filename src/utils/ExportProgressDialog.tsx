// components/ExportProgressDialog.tsx
import React from "react";

type Stage =
  | "maintenance"
  | "complementary"
  | "checkups"
  | "rioplans"
  | "writing"
  | "done"
  | "error";

export interface ExportProgressDialogProps {
  open: boolean;
  stage: Stage;
  progress: number; // 0..100
  detail?: string; // ex: "3/8"
  onClose: () => void;
  errorMessage?: string;
}

const stageLabel: Record<Stage, string> = {
  maintenance: "Carregando manutenção",
  complementary: "Carregando complementos",
  checkups: "Carregando revisões",
  rioplans: "Carregando planos RIO",
  writing: "Gerando arquivo",
  done: "Concluído",
  error: "Erro ao exportar",
};

export default function ExportProgressDialog({
  open,
  stage,
  progress,
  detail,
  onClose,
  errorMessage,
}: ExportProgressDialogProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* card */}
      <div className="relative z-10 w-[520px] max-w-[92vw] rounded-xl bg-white shadow-lg">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="m-0 text-lg font-semibold">Exportando planilha</h2>
          <button
            className="btn btn-default"
            onClick={onClose}
            aria-label="Fechar"
          >
            ✕
          </button>
        </div>

        <div className="px-5 py-6">
          <div className="mb-2 text-sm text-gray-600">
            {stageLabel[stage]}
            {detail ? ` — ${detail}` : ""}
          </div>

          {/* barra */}
          <div className="h-3 w-full rounded bg-gray-200 overflow-hidden">
            <div
              className="h-3 bg-[#27AE60]"
              style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
            />
          </div>

          <div className="mt-2 text-right text-sm text-gray-600">
            {Math.round(progress)}%
          </div>

          {stage === "error" && (
            <div className="mt-4 text-sm text-red-600">
              {errorMessage || "Algo deu errado ao gerar a planilha."}
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-gray-200 flex justify-end gap-2">
          <button className="btn btn-default" onClick={onClose}>
            {stage === "done" ? "Fechar" : "Ocultar"}
          </button>
        </div>
      </div>
    </div>
  );
}

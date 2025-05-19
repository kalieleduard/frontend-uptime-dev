import React from "react";

type CardStatus = "Concluído" | "Em progresso" | "Não iniciado";

interface CardData {
  inicio?: string;
  conclusao?: string;
  tempoEstimado?: string;
  tempoCorrido?: string;
  status: CardStatus;
}

const statusStyles = {
  Concluído: {
    border: "border-color-primary",
    bg: "bg-green-50",
    text: "text-green-700",
    ring: "border-green-200",
    cardBg: "bg-white",
  },
  "Em progresso": {
    border: "border-color-info",
    bg: "bg-blue-50",
    text: "text-blue-700",
    ring: "border-blue-200",
    cardBg: "bg-white",
  },
  "Não iniciado": {
    border: "border-color-darkest",
    bg: "bg-gray-200",
    text: "text-gray-600",
    ring: "border-gray-300",
    cardBg: "bg-transparent",
  },
};

export const GenericCards = () => {
  const cards: CardData[] = [
    {
      inicio: "10/10/24 - 17:00",
      conclusao: "10/10/24 - 20:00",
      tempoEstimado: "03:00h",
      tempoCorrido: "03:00h",
      status: "Concluído",
    },
    {
      inicio: "10/10/24 - 17:00",
      conclusao: "10/10/24 - 20:00",
      tempoEstimado: "03:00h",
      tempoCorrido: "03:00h",
      status: "Concluído",
    },
    {
      inicio: "10/10/24 - 17:00",
      conclusao: "-",
      tempoEstimado: "03:00h",
      tempoCorrido: "03:00h",
      status: "Em progresso",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
    {
      inicio: "-",
      conclusao: "-",
      tempoEstimado: "-",
      tempoCorrido: "-",
      status: "Não iniciado",
    },
  ];

  return (
    <div className="flex" style={{ borderBottom: "16px solid #FFFFFF" }}>
      {cards.map((card, idx) => {
        const styles = statusStyles[card.status];

        return (
          <div
            className="p-[10px]"
            style={{
              backgroundColor: "#C7D1D9",
              height: "169px",
            }}
          >
            <div
              key={idx}
              className={`width-300 border ${styles.border} rounded-lg p-4 ${styles.cardBg} text-size-14 text-gray-800 space-y-3`}
              style={{ height: "149px" }}
            >
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Início:</span>
                  <span>{card.inicio ?? "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Conclusão:</span>
                  <span>{card.conclusao ?? "-"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tempo estimado:</span>
                  <div className="flex items-center gap-1 text-gray-500">
                    <span className="rioglyph rioglyph-time-alt" />
                    <span>{card.tempoEstimado ?? "-"}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tempo corrido:</span>
                  <div className="flex items-center gap-1 font-bold">
                    <span className="rioglyph rioglyph-time-alt" />
                    <span>{card.tempoCorrido ?? "-"}</span>
                  </div>
                </div>
              </div>

              <div
                className={`mt-3 w-full text-center py-1.5 rounded-full font-medium ${styles.bg} ${styles.text} ${styles.ring}`}
              >
                {card.status}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

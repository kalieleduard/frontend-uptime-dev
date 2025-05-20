import React, { useState } from "react";
import BarChart from "@rio-cloud/rio-uikit/BarChart";
import Bar from "@rio-cloud/rio-uikit/Bar";

// Lista de status/etapas
const statusData = [
  { key: "chamado", label: "Chamado", time: "18h00" },
  { key: "triagem", label: "Triagem", time: "02h00" },
  { key: "deslocamento", label: "Deslocamento", time: "05h10" },
  { key: "remocao", label: "Remoção", time: "05h37" },
  { key: "diag2", label: "2º Diagnose", time: "01h00" },
  { key: "diag3", label: "3º Diagnose", time: "01D. 03h16" },
  { key: "diag4", label: "4º Diagnose", time: "05h04" },
  { key: "garantia", label: "Análise garantia", time: "09h58" },
  { key: "cliente", label: "Ok do cliente", time: "12h12" },
  { key: "pecas", label: "Peças", time: "15h39" },
  { key: "pecas_transito", label: "Peças em trânsito", time: "02h00" },
  { key: "aguard_reparo", label: "Aguard. reparo", time: "19h01" },
  { key: "reparo", label: "Reparo", time: "21h27" },
  { key: "liberacao", label: "Liberação", time: "23h00" },
];

// Dados por status
const barChartData: Record<string, { time: string; label: string }[]> = {
  chamado: [
    { time: "18h00", label: "VW29.530" },
    { time: "12h23", label: "VW15.190" },
    { time: "14h45", label: "VW18.280" },
    { time: "10h30", label: "VW13.160" },
    { time: "08h10", label: "VW20.250" },
    { time: "16h55", label: "VW24.250" },
    { time: "17h40", label: "VW26.260" },
    { time: "09h15", label: "VW35.400" },
    { time: "07h30", label: "VW10.180" },
    { time: "11h50", label: "VW19.360" },
    { time: "13h20", label: "VW14.190" },
    { time: "15h05", label: "VW17.230" },
    { time: "06h40", label: "VW11.180" },
    { time: "19h00", label: "VW27.390" },
    { time: "20h45", label: "VW33.320" },
  ],
  triagem: [
    { time: "06h23", label: "VW13.190" },
    { time: "16h00", label: "VW10.180" },
    { time: "14h30", label: "VW29.530" },
    { time: "13h45", label: "VW35.400" },
    { time: "12h00", label: "VW14.190" },
    { time: "09h30", label: "VW26.260" },
    { time: "07h55", label: "VW24.280" },
    { time: "08h15", label: "VW18.280" },
    { time: "15h10", label: "VW19.360" },
    { time: "11h25", label: "VW20.250" },
    { time: "10h50", label: "VW33.320" },
    { time: "13h05", label: "VW17.230" },
    { time: "16h40", label: "VW11.180" },
    { time: "17h55", label: "VW15.190" },
    { time: "18h30", label: "VW27.390" },
  ],
  deslocamento: [
    { time: "16h10", label: "VW17.230" },
    { time: "09h00", label: "VW18.280" },
    { time: "08h10", label: "VW24.280" },
    { time: "11h45", label: "VW15.190" },
    { time: "10h10", label: "VW29.530" },
    { time: "13h30", label: "VW35.400" },
    { time: "12h25", label: "VW10.180" },
    { time: "07h45", label: "VW20.250" },
    { time: "06h55", label: "VW13.160" },
    { time: "15h50", label: "VW27.390" },
    { time: "14h15", label: "VW26.260" },
    { time: "17h20", label: "VW11.180" },
    { time: "18h35", label: "VW33.320" },
    { time: "19h10", label: "VW19.360" },
    { time: "20h00", label: "VW14.190" },
  ],
  remocao: [
    { time: "18h00", label: "VW19.360" },
    { time: "18h00", label: "VW24.250" },
    { time: "17h30", label: "VW20.250" },
    { time: "16h45", label: "VW26.260" },
    { time: "15h10", label: "VW10.180" },
    { time: "14h30", label: "VW35.400" },
    { time: "13h15", label: "VW29.530" },
    { time: "12h50", label: "VW27.390" },
    { time: "11h05", label: "VW15.190" },
    { time: "10h20", label: "VW18.280" },
    { time: "09h40", label: "VW33.320" },
    { time: "08h55", label: "VW14.190" },
    { time: "07h25", label: "VW11.180" },
    { time: "06h35", label: "VW13.160" },
    { time: "05h50", label: "VW17.230" },
  ],
  diag2: [
    { time: "11h00", label: "VW27.390" },
    { time: "05h12", label: "VW35.400" },
    { time: "06h00", label: "VW14.190" },
    { time: "07h15", label: "VW29.530" },
    { time: "08h20", label: "VW10.180" },
    { time: "09h10", label: "VW15.190" },
    { time: "10h45", label: "VW17.230" },
    { time: "12h30", label: "VW18.280" },
    { time: "13h50", label: "VW11.180" },
    { time: "14h40", label: "VW13.160" },
    { time: "15h25", label: "VW33.320" },
    { time: "16h55", label: "VW24.250" },
    { time: "17h35", label: "VW19.360" },
    { time: "18h50", label: "VW20.250" },
    { time: "19h30", label: "VW26.260" },
  ],
  diag3: [
    { time: "01D. 03h16", label: "VW29.530" },
    { time: "14h22", label: "VW35.400" },
    { time: "13h05", label: "VW10.180" },
    { time: "12h12", label: "VW14.190" },
    { time: "11h30", label: "VW15.190" },
    { time: "10h45", label: "VW24.250" },
    { time: "09h55", label: "VW26.260" },
    { time: "08h15", label: "VW20.250" },
    { time: "07h50", label: "VW33.320" },
    { time: "06h35", label: "VW17.230" },
    { time: "05h20", label: "VW19.360" },
    { time: "04h10", label: "VW18.280" },
    { time: "03h45", label: "VW11.180" },
    { time: "02h30", label: "VW13.160" },
    { time: "01h15", label: "VW27.390" },
  ],
  diag4: [
    { time: "05h04", label: "VW29.530" },
    { time: "06h00", label: "VW17.230" },
    { time: "07h20", label: "VW24.250" },
    { time: "08h15", label: "VW35.400" },
    { time: "09h30", label: "VW15.190" },
    { time: "10h45", label: "VW18.280" },
    { time: "11h00", label: "VW10.180" },
    { time: "12h15", label: "VW14.190" },
    { time: "13h40", label: "VW33.320" },
    { time: "14h25", label: "VW19.360" },
    { time: "15h10", label: "VW20.250" },
    { time: "16h35", label: "VW11.180" },
    { time: "17h50", label: "VW13.160" },
    { time: "18h05", label: "VW26.260" },
    { time: "19h45", label: "VW27.390" },
  ],
  garantia: [
    { time: "10h11", label: "VW24.280" },
    { time: "09h20", label: "VW29.530" },
    { time: "08h30", label: "VW35.400" },
    { time: "11h15", label: "VW26.260" },
    { time: "12h10", label: "VW18.280" },
    { time: "13h45", label: "VW20.250" },
    { time: "14h50", label: "VW14.190" },
    { time: "15h55", label: "VW33.320" },
    { time: "16h35", label: "VW27.390" },
    { time: "17h05", label: "VW11.180" },
    { time: "18h25", label: "VW19.360" },
    { time: "19h40", label: "VW15.190" },
    { time: "20h15", label: "VW10.180" },
    { time: "21h10", label: "VW17.230" },
    { time: "22h00", label: "VW13.160" },
  ],
  cliente: [
    { time: "12h12", label: "VW11.180" },
    { time: "13h15", label: "VW14.190" },
    { time: "14h00", label: "VW18.280" },
    { time: "15h30", label: "VW20.250" },
    { time: "16h45", label: "VW24.250" },
    { time: "17h25", label: "VW26.260" },
    { time: "18h55", label: "VW27.390" },
    { time: "19h10", label: "VW29.530" },
    { time: "20h20", label: "VW10.180" },
    { time: "21h30", label: "VW13.160" },
    { time: "22h45", label: "VW15.190" },
    { time: "23h00", label: "VW33.320" },
    { time: "08h00", label: "VW17.230" },
    { time: "09h25", label: "VW19.360" },
    { time: "10h50", label: "VW35.400" },
  ],
  pecas: [
    { time: "15h39", label: "VW14.190" },
    { time: "16h50", label: "VW18.280" },
    { time: "17h40", label: "VW20.250" },
    { time: "18h55", label: "VW26.260" },
    { time: "19h05", label: "VW10.180" },
    { time: "20h20", label: "VW11.180" },
    { time: "21h30", label: "VW13.160" },
    { time: "22h45", label: "VW15.190" },
    { time: "23h55", label: "VW17.230" },
    { time: "01h10", label: "VW19.360" },
    { time: "02h20", label: "VW24.250" },
    { time: "03h30", label: "VW27.390" },
    { time: "04h40", label: "VW29.530" },
    { time: "05h50", label: "VW33.320" },
    { time: "07h00", label: "VW35.400" },
  ],
  pecas_transito: Array(15).fill({ time: "02h00", label: "VW13.160" }),
  aguard_reparo: Array(15).fill({ time: "19h01", label: "VW24.280" }),
  reparo: Array(15).fill({ time: "21h27", label: "VW17.210" }),
  liberacao: Array(15).fill({ time: "23h00", label: "VW26.260" }),
};

// Converte tempo ("18h00", "01D. 03h16", etc.) para minutos
const parseTimeToMinutes = (time: string): number => {
  const dayMatch = time.match(/(\d+)D\.\s*(\d{1,2})h(\d{1,2})/);
  if (dayMatch) {
    const [, d, h, m] = dayMatch;
    return parseInt(d) * 24 * 60 + parseInt(h) * 60 + parseInt(m);
  }

  const match = time.match(/(\d{1,2})h(\d{1,2})/);
  if (match) {
    const [, h, m] = match;
    return parseInt(h) * 60 + parseInt(m);
  }

  return 0;
};

// Componente principal
export const StepCharts = () => {
  const [activeTab, setActiveTab] = useState(statusData[0].key);

  // Dados da aba ativa
  const rawData = barChartData[activeTab] || [];

  const chartData = rawData.map((item) => ({
    label: item.label,
    costs: parseTimeToMinutes(item.time),
    original: item.time,
  }));

  // Componente de label personalizado
  const CustomLabel = ({ x, y, width, index }: any) => {
    const label = chartData[index]?.original;
    return (
      <text
        x={x + width / 2}
        y={y - 6}
        textAnchor="middle"
        fill="#a7afbb"
        fontSize="16px"
      >
        {label}
      </text>
    );
  };

  return (
    <div className="bg-white p-4 shadow rounded text-sm mb-[40px]">
      <span className="flex w-full text-size-16 font-semibold py-[8px] border-b-2 mb-[16px] border-gray-100">
        Tempo médio por etapa de reparo
      </span>

      {/* Tabs */}
      <div className="flex items-center justify-between overflow-x-auto pb-2 mb-4">
        {statusData.map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveTab(item.key)}
            className={`flex flex-col justify-center gap-1 w-full border border-gray-200 text-center transition bg-gray-100 h-[88px] text-size-14 ${
              activeTab === item.key
                ? "bg-white text-color-primary"
                : "hover:bg-gray-100 text-color-gray"
            }`}
          >
            <div>{item.label}</div>
            <div className="font-semibold text-size-16">{item.time}</div>
          </button>
        ))}
      </div>

      {/* BarChart */}
      <div className="height-300 overflow-x-auto max-w-full">
        <BarChart
          data={chartData}
          dataKey="label"
          xAxisOptions={{ dataKey: "label" }}
          showYAxis={false}
          margin={{ bottom: 15 }}
          style={{ color: "#a7afbb", fontSize: 14 }}
          bars={[
            <Bar
              key="bar"
              dataKey="costs"
              fill="#4F46E5"
              unit="min"
              radius={[3, 3, 0, 0]}
              label={<CustomLabel />}
            />,
          ]}
        />
      </div>
    </div>
  );
};

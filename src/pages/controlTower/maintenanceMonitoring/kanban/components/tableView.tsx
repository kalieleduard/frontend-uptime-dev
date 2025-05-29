import { fixedColumns, scrollableColumns } from "./tableConfigs";
import {
  renderTableCaption,
  renderTableHead,
} from "../../../../../utils/tableUtils";

import "../styles.scss";

export const mockAssets = [
  {
    id: "1",
    criticidade: "Muito urgente",
    veiculo: "VW29.530\nMeteor",
    chassi: "9536H8342MR031321",
    odometro: "7.000 KM",
    horimetro: "147:26:59",
    tempo: "24:26:59",
    chamado: "Concluído\n03:00h",
    triagem: "Em progresso\n03:00h",
    deslocamento: "Não iniciado",
    remocao: "Não iniciado",
    diagnose2nivel: "Não iniciado",
    diagnose3nivel: "Não iniciado",
    diagnose4nivel: "Não iniciado",
    analiseGarantia: "Não iniciado",
    okCliente: "Não iniciado",
    pecas: "Não iniciado",
    pecasTransito: "Não iniciado",
    aguardandoReparo: "Não iniciado",
    reparo: "Não iniciado",
    liberacao: "Não iniciado",
  },
  {
    id: "2",
    criticidade: "Muito urgente",
    veiculo: "VW29.530\nMeteor",
    chassi: "9536G8241LR021010",
    odometro: "140.020 KM",
    horimetro: "147:26:59",
    tempo: "24:26:59",
    chamado: "Concluído\n03:00h",
    triagem: "Em progresso\n03:00h",
    deslocamento: "Não iniciado",
    remocao: "Não iniciado",
    diagnose2nivel: "Não iniciado",
    diagnose3nivel: "Não iniciado",
    diagnose4nivel: "Não iniciado",
    analiseGarantia: "Não iniciado",
    okCliente: "Não iniciado",
    pecas: "Não iniciado",
    pecasTransito: "Não iniciado",
    aguardandoReparo: "Não iniciado",
    reparo: "Não iniciado",
    liberacao: "Não iniciado",
  },
  {
    id: "3",
    criticidade: "Muito urgente",
    veiculo: "VW29.530\nMeteor",
    chassi: "9536G8241LR021410",
    odometro: "24.500 KM",
    horimetro: "147:26:59",
    tempo: "24:26:59",
    chamado: "Concluído\n03:00h",
    triagem: "Em progresso\n03:00h",
    deslocamento: "Não iniciado",
    remocao: "Não iniciado",
    diagnose2nivel: "Não iniciado",
    diagnose3nivel: "Não iniciado",
    diagnose4nivel: "Não iniciado",
    analiseGarantia: "Não iniciado",
    okCliente: "Não iniciado",
    pecas: "Não iniciado",
    pecasTransito: "Não iniciado",
    aguardandoReparo: "Não iniciado",
    reparo: "Não iniciado",
    liberacao: "Não iniciado",
  },
  {
    id: "4",
    criticidade: "Muito urgente",
    veiculo: "e-Delivery 11\ne-Delivery",
    chassi: "9536G8241LR021810",
    odometro: "224.120 KM",
    horimetro: "147:26:59",
    tempo: "24:26:59",
    chamado: "Concluído\n03:00h",
    triagem: "Em progresso\n03:00h",
    deslocamento: "Não iniciado",
    remocao: "Não iniciado",
    diagnose2nivel: "Não iniciado",
    diagnose3nivel: "Não iniciado",
    diagnose4nivel: "Não iniciado",
    analiseGarantia: "Não iniciado",
    okCliente: "Não iniciado",
    pecas: "Não iniciado",
    pecasTransito: "Não iniciado",
    aguardandoReparo: "Não iniciado",
    reparo: "Não iniciado",
    liberacao: "Não iniciado",
  },
  {
    id: "5",
    criticidade: "Muito urgente",
    veiculo: "VW29.530\nMeteor",
    chassi: "9536G8241LR021710",
    odometro: "81.580 KM",
    horimetro: "147:26:59",
    tempo: "24:26:59",
    chamado: "Concluído\n03:00h",
    triagem: "Em progresso\n03:00h",
    deslocamento: "Não iniciado",
    remocao: "Não iniciado",
    diagnose2nivel: "Não iniciado",
    diagnose3nivel: "Não iniciado",
    diagnose4nivel: "Não iniciado",
    analiseGarantia: "Não iniciado",
    okCliente: "Não iniciado",
    pecas: "Não iniciado",
    pecasTransito: "Não iniciado",
    aguardandoReparo: "Não iniciado",
    reparo: "Não iniciado",
    liberacao: "Não iniciado",
  },
  {
    id: "6",
    criticidade: "Muito urgente",
    veiculo: "VW20.480\nConstellation",
    chassi: "9536G8241LR021610",
    odometro: "155.540 KM",
    horimetro: "147:26:59",
    tempo: "24:26:59",
    chamado: "Concluído\n03:00h",
    triagem: "Em progresso\n03:00h",
    deslocamento: "Não iniciado",
    remocao: "Não iniciado",
    diagnose2nivel: "Não iniciado",
    diagnose3nivel: "Não iniciado",
    diagnose4nivel: "Não iniciado",
    analiseGarantia: "Não iniciado",
    okCliente: "Não iniciado",
    pecas: "Não iniciado",
    pecasTransito: "Não iniciado",
    aguardandoReparo: "Não iniciado",
    reparo: "Não iniciado",
    liberacao: "Não iniciado",
  },
];

const renderCellContent = (column: string, value: string) => {
  if (column === "criticidade") {
    return (
      <div className="flex items-center gap-4">
        <span className="w-[9px] h-[9px] rounded-full bg-[#FDC275] inline-block" />
        <span>{value}</span>
      </div>
    );
  }

  if (column === "veiculo") {
    const [modelo, linha] = value.split("\n");
    return (
      <div className="flex flex-col text-[#2C3E50] leading-tight">
        <span className="text-sm font-medium">{modelo}</span>
        <span className="text-[#556677]">{linha}</span>
      </div>
    );
  }

  if (["chamado", "triagem"].includes(column)) {
    const [status, time] = value.split("\n");
    const badgeColor =
      status === "Concluído"
        ? "bg-[#ECFDF3] text-[#067647] border border-[#ABEFC6]"
        : status === "Em progresso"
        ? "bg-[#F0F9FF] text-[#026AA2] border border-[#B9E6FE]"
        : "bg-gray-200 text-gray-600";

    return (
      <div className="flex gap-[5px]">
        <span
          className={`px-2 py-[2px] rounded-full font-medium w-[100px] text-center ${badgeColor}`}
        >
          {status}
        </span>
        {time && (
          <span className="flex items-center gap-1 font-semibold">
            <span className="rioglyph rioglyph-time-line" />
            {time}
          </span>
        )}
      </div>
    );
  }

  if (
    [
      "deslocamento",
      "remocao",
      "diagnose2nivel",
      "diagnose3nivel",
      "diagnose4nivel",
      "analiseGarantia",
      "okCliente",
      "pecas",
      "pecasTransito",
      "aguardandoReparo",
      "reparo",
      "liberacao",
    ].includes(column)
  ) {
    return <span className="px-2 py-[2px]">{value}</span>;
  }

  if (["tempo"].includes(column)) {
    return (
      <span className="flex items-center gap-2">
        <span className="rioglyph rioglyph-time-alt text-size-18" />
        {value}
      </span>
    );
  }

  return value;
};

const TableKanbanView = () => {
  return (
    <div id="TableCommonDemo">
      <div className="tables-row">
        <div className="tables-row__fixed w-[48%]">
          <table className="table table-layout-fixed table-bordered">
            <colgroup>
              {fixedColumns.map((column) =>
                renderTableCaption(column.value, column.details)
              )}
            </colgroup>
            <thead>
              <tr>
                {fixedColumns.map((column) =>
                  renderTableHead(
                    column.value,
                    column.label,
                    "veiculo",
                    () => {}
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {mockAssets.map((asset, assetIndex) => (
                <tr key={assetIndex}>
                  {fixedColumns.map((column, colIndex) => (
                    <td
                      key={`${column.value}-${assetIndex}-${colIndex}`}
                      data-field={column.label}
                      style={
                        column.value !== "veiculo"
                          ? { whiteSpace: "nowrap" }
                          : {}
                      }
                    >
                      {renderCellContent(
                        column.value,
                        asset[column.value as keyof typeof asset]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="scrollabe-table ml-[49.7%]">
          <table
            className="table table-layout-fixed table-column-overflow-hidden table-bordered table-head-filled"
            style={{ minWidth: "2000px" }}
          >
            <colgroup>
              {scrollableColumns.map((column) =>
                renderTableCaption(column.value, column.details)
              )}
            </colgroup>
            <thead>
              <tr>
                {scrollableColumns.map((column) =>
                  renderTableHead(
                    column.value,
                    column.label,
                    "veiculo",
                    () => {}
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {mockAssets.map((asset, assetIndex) => (
                <tr key={assetIndex}>
                  {scrollableColumns.map((column, colIndex) => (
                    <td
                      key={`${column.value}-${assetIndex}-${colIndex}`}
                      data-field={column.label}
                    >
                      {renderCellContent(
                        column.value,
                        asset[column.value as keyof typeof asset]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TableKanbanView;

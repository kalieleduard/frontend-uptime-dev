import React, { useState } from "react";
import omit from "lodash/fp/omit";
import isEmpty from "lodash/fp/isEmpty";
import classNames from "classnames";

import TableToolbar from "@rio-cloud/rio-uikit/TableToolbar";
import TableViewToggles, {
  type TableViewTogglesViewType,
} from "@rio-cloud/rio-uikit/TableViewToggles";
import TableSearch from "@rio-cloud/rio-uikit/TableSearch";
import TableCardsSorting from "@rio-cloud/rio-uikit/TableCardsSorting";
import TableSettingsDialog from "@rio-cloud/rio-uikit/TableSettingsDialog";
import SortDirection, {
  type SortDirectionType,
} from "@rio-cloud/rio-uikit/SortDirection";
import SortArrows from "@rio-cloud/rio-uikit/SortArrows";
import NotFoundState from "@rio-cloud/rio-uikit/NotFoundState";

interface ChamadoPorGrupo {
  id: string;
  grupo: string;
  unidade: string;
  quantidade: number;
  isGrupo?: boolean;
  isTotal?: boolean;
}

const chamados: ChamadoPorGrupo[] = [
  {
    id: "bravo-header",
    grupo: "Bravo",
    unidade: "",
    quantidade: 10,
    isGrupo: true,
  },
  { id: "bravo-01", grupo: "", unidade: "010993- Bvr", quantidade: 3 },
  { id: "bravo-02", grupo: "", unidade: "010593- Bvr", quantidade: 3 },
  { id: "bravo-03", grupo: "", unidade: "01095- Bvr", quantidade: 3 },
  { id: "bravo-04", grupo: "", unidade: "010943- Bvr", quantidade: 1 },
  {
    id: "rezende-header",
    grupo: "Rezende",
    unidade: "",
    quantidade: 5,
    isGrupo: true,
  },
  { id: "rezende-01", grupo: "", unidade: "010993- Rzde", quantidade: 4 },
  { id: "total", grupo: "Total", unidade: "", quantidade: 88, isTotal: true },
];

const columnLabels: { [key: string]: string } = {
  grupo: "Grupo",
  unidade: "Unidade",
  quantidade: "Qtde. Chamados",
};

const defaultColumnOrder = ["grupo", "unidade", "quantidade"];

const GroupTable = () => {
  const [searchValue, setSearchValue] = useState("");
  const [columnOrder, setColumnOrder] = useState<string[]>(defaultColumnOrder);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [sortByColumn, setSortByColumn] = useState<string>("grupo");
  const [sortDirection, setSortDirection] = useState<SortDirectionType>(
    SortDirection.ASCENDING
  );
  const [viewType, setViewType] = useState(TableViewToggles.VIEW_TYPE_TABLE);

  const handleSortChange = (event: React.MouseEvent<HTMLElement>) => {
    const column = event.currentTarget.getAttribute("data-sortby") || "";
    if (sortByColumn === column) {
      setSortDirection(
        sortDirection === SortDirection.ASCENDING
          ? SortDirection.DESCENDING
          : SortDirection.ASCENDING
      );
    } else {
      setSortByColumn(column);
      setSortDirection(SortDirection.ASCENDING);
    }
  };

  const tableHeadClassNames = classNames("user-select-none", "sort-column");
  const columns = columnOrder.filter((col) => !hiddenColumns.includes(col));
  const filteredRows = omit(hiddenColumns, chamados);
  const rows = filteredRows;

  return (
    <div id="group-table">
      <table className="table table-layout-fixed table-column-overflow-hidden table-striped table-head-filled">
        <colgroup>
          <col style={{ width: "60%" }} />
          <col style={{ width: "40%" }} />
        </colgroup>
        <thead>
          <tr>
            {[
              { column: "grupo", label: columnLabels.grupo },
              { column: "quantidade", label: columnLabels.quantidade },
            ].map(({ column, label }) => (
              <th
                key={column}
                className={tableHeadClassNames}
                onClick={handleSortChange}
                data-field={column}
                data-sortby={column}
                title={label}
              >
                <span className="flex items-center gap-[6px]">
                  {sortByColumn === column ? (
                    <SortArrows direction={sortDirection} />
                  ) : (
                    <SortArrows />
                  )}
                  <span className="my-th">{label}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isEmpty(rows) ? (
            <tr>
              <td colSpan={columns.length + 1}>
                <NotFoundState
                  headline="Nenhum dado encontrado"
                  message="Busque novamente"
                />
              </td>
            </tr>
          ) : (
            chamados.map((row) => (
              <tr
                key={row.id}
                className={
                  row.isGrupo || row.isTotal ? "bg-[#F6F6F6] font-semibold" : ""
                }
              >
                {row.isGrupo || row.isTotal ? (
                  <>
                    <td>{row.grupo}</td>
                    <td>{row.quantidade.toString().padStart(2, "0")}</td>
                  </>
                ) : (
                  <>
                    <td>{row.unidade}</td>
                    <td>{row.quantidade.toString().padStart(2, "0")}</td>
                  </>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default GroupTable;

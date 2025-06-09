import React, { useState } from "react";
import omit from "lodash/fp/omit";
import isEmpty from "lodash/fp/isEmpty";
import classNames from "classnames";
import SortDirection, {
  type SortDirectionType,
} from "@rio-cloud/rio-uikit/SortDirection";
import SortArrows from "@rio-cloud/rio-uikit/SortArrows";
import NotFoundState from "@rio-cloud/rio-uikit/NotFoundState";
import { formatMilisecondsInDaysHoursMinutes } from "../../../utils/dateUtils";

const columnLabels: { [key: string]: string } = {
  group: "Grupo",
  und: "Unidade",
  qtd: "Qtde. Chamados",
};

const defaultColumnOrder = ["group", "und", "qtd"];

interface IGroupTable {
  metric: "average" | "quantity";
  data: {
    group: string;
    items: {
      name: string;
      qtd: number;
      averageTime?: string;
    }[];
  }[];
}

const GroupTable = (props: IGroupTable) => {
  const [columnOrder, setColumnOrder] = useState<string[]>(defaultColumnOrder);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [sortByColumn, setSortByColumn] = useState<string>("group");
  const [sortDirection, setSortDirection] = useState<SortDirectionType>(
    SortDirection.ASCENDING
  );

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
  const rows = omit(hiddenColumns, props.data);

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
              { column: "group", label: columnLabels.group },
              { column: "qtd", label: columnLabels.qtd },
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
            props.data.map((row, index) => (
              <>
                <tr className="bg-[#F6F6F6] font-semibold">
                  <td>{row.group}</td>
                  <td>
                    {row.items
                      .reduce((acc, curr) => acc + curr.qtd, 0)
                      .toString()
                      .padStart(2, "0")}
                  </td>
                </tr>
                {row.items.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td>{item.name}</td>
                      <td>
                        {props.metric === "average"
                          ? formatMilisecondsInDaysHoursMinutes(
                              (Number(item.averageTime) || 0) * 60000
                            )
                          : item.qtd.toString().padStart(2, "0")}
                      </td>
                    </tr>
                  );
                })}
              </>
            ))
          )}

          {props.data.length ? (
            <tr>
              <td>
                <strong>
                  {props.metric === "average" ? "Média Total" : "Total"}
                </strong>
              </td>
              <td>
                <strong>
                  {props.metric === "average"
                    ? formatMilisecondsInDaysHoursMinutes(
                        props.data
                          .map((e) => e.items)
                          .flat()
                          .reduce(
                            (acc, curr) =>
                              acc + (Number(curr.averageTime) || 0),
                            0
                          ) * 60000
                      )
                    : props.data
                        .map((e) => e.items)
                        .flat()
                        .reduce((acc, curr) => acc + curr.qtd, 0)
                        .toString()
                        .padStart(2, "0")}
                </strong>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};

export default GroupTable;

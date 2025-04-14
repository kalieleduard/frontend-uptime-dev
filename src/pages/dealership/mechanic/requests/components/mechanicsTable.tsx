import { useState } from "react";
import omit from "lodash/fp/omit";
import isEmpty from "lodash/fp/isEmpty";
import classNames from "classnames";
import TableViewToggles, {
  type TableViewTogglesViewType,
} from "@rio-cloud/rio-uikit/TableViewToggles";
import TableCardsSorting from "@rio-cloud/rio-uikit/TableCardsSorting";
import SortDirection, {
  type SortDirectionType,
} from "@rio-cloud/rio-uikit/SortDirection";
import SortArrows from "@rio-cloud/rio-uikit/SortArrows";
import NotFoundState from "@rio-cloud/rio-uikit/NotFoundState";
import { naturalSortByProperty } from "@rio-cloud/rio-uikit/SortUtils";
import UnavailabilityDialog from "../dialogs/unavailabilityDialog";
import InfoDialog from "../dialogs/infoDialog";

const defaultColumnOrder = [
  "vehicle",
  "scheduling",
  "destiny",
  "infos",
  "status",
  "time",
  "schedule",
  "unavailability",
];

type ColumnLabel = {
  [key: string]: string;
};

const columnLabels: ColumnLabel = {
  vehicle: "Veículo",
  scheduling: "Agendamento",
  destiny: "Destino",
  infos: "Informações",
  status: "Status",
  time: "Tempo",
  schedule: "Agendamento",
  unavailability: "Indisponibilidade",
};

type ColumnDetails = {
  [key: string]: number;
};

type ColumnDetailsMap = {
  [key: string]: ColumnDetails;
};

const demoColumnsDetails: ColumnDetailsMap = {
  vehicle: {
    width: 200,
  },
  scheduling: {
    width: 250,
  },
  destiny: {
    width: 200,
  },
  infos: {
    width: 200,
  },
  status: {
    width: 180,
  },
  time: {
    width: 130,
  },
  schedule: {
    width: 200,
  },
  unavailability: {
    width: 200,
  },
};

type Vehicle = {
  vehicle: string;
  scheduling: string;
  destiny: string;
  infos: string;
  status: string;
  time: number | null;
  schedule: string;
  unavailability: string;
};

const vehicleList: Vehicle[] = [
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Atribuir mecânico",
    time: 17,
    schedule: "Atribuir mecânico",
    unavailability: "Não disponível",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Atribuir mecânico",
    time: 12,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Aguardando mecânico",
    time: 5,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Aguardando mecânico",
    time: 2,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
  {
    vehicle: "Meteor VW29.530 2024",
    scheduling: "16/10/2024 09:00 ás 12:00",
    destiny: "Jundiaí, SP, Brasil",
    infos: "Visualizar infos",
    status: "Finalizado",
    time: null,
    schedule: "Visualizar viagem",
    unavailability: "N/A",
  },
];

const getSortDir = (
  sortDir: SortDirectionType,
  sortBy: string,
  previousSortBy: string
) => {
  if (sortBy === previousSortBy) {
    return sortDir === SortDirection.ASCENDING
      ? SortDirection.DESCENDING
      : SortDirection.ASCENDING;
  }
  return SortDirection.ASCENDING;
};

export type TableCommonDemoProps = {
  viewType: TableViewTogglesViewType;
};

const MechanicsTable = (props: TableCommonDemoProps) => {
  const { viewType: externalViewType } = props;

  const [searchValue, setSearchValue] = useState("");
  const [sortBy, setSortBy] = useState("protocolNumber");
  const [sortDir, setSortDir] = useState<SortDirectionType>(
    SortDirection.ASCENDING
  );
  const [showTableSettingsDialog, setShowTableSettingsDialog] = useState(false);
  const [columnOrder, setColumnOrder] = useState<string[]>(defaultColumnOrder);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [columnsDetails, setColumnsDetails] = useState(demoColumnsDetails);
  const [viewType, setViewType] = useState(
    externalViewType || TableViewToggles.VIEW_TYPE_TABLE
  );
  const [showDialog, setShowDialog] = useState(false);
  const [showInfoDialog, setShowInfoDialog] = useState(false);

  const handleSortChange = (event: React.MouseEvent<HTMLElement>) => {
    const newSortBy = event.currentTarget.getAttribute("data-sortby");
    if (newSortBy) {
      handleCardSortChange(newSortBy, getSortDir(sortDir, newSortBy, sortBy));
    }
  };

  const handleCardSortChange = (
    newSortBy: string,
    newSortDir: SortDirectionType
  ) => {
    setSortBy(newSortBy);
    setSortDir(newSortDir);
  };

  const renderTableHead = (
    column: string,
    label: string,
    sortByColumn: string,
    sortDirection: SortDirectionType
  ) => {
    const tableHeadClassNames = classNames("user-select-none", "sort-column");

    return (
      <th
        key={column}
        className={tableHeadClassNames}
        onClick={handleSortChange}
        data-field={column}
        data-sortby={column}
        title={label}
      >
        <span>
          {sortByColumn === column ? (
            <SortArrows direction={sortDirection} />
          ) : (
            <SortArrows />
          )}
          <span>{label}</span>
        </span>
      </th>
    );
  };

  const renderTableCaption = (column: string, columnDetails: ColumnDetails) => {
    const style = columnDetails?.width
      ? {
          minWidth: columnDetails.width,
          width: columnDetails.width,
        }
      : {};

    return <col key={column} style={style} />;
  };

  // filter for hidden columns
  const columns = columnOrder.filter((name) => !hiddenColumns.includes(name));

  // filter data to omit hidden columns
  const withoutHidden = omit(hiddenColumns);
  const filteredRows = vehicleList.map((vehicle) => ({
    ...withoutHidden(vehicle),
  })) as Vehicle[];

  // in case a search value is given, filter the data accordingly
  const searchResult = !searchValue
    ? filteredRows
    : filteredRows.filter((row: Partial<Vehicle>) =>
        columns.some((col) => {
          const value = row[col as keyof Vehicle];
          if (value == null) {
            return false;
          }
          row[col as keyof Vehicle]
            ?.toString()
            .toLowerCase()
            .includes(searchValue.toLowerCase());
        })
      );

  // Sort rows according to the sortBy and sortDir settings
  const rows = sortBy
    ? naturalSortByProperty(searchResult, sortBy as keyof Vehicle, sortDir)
    : searchResult;

  const tableClassNames = classNames(
    "table",
    "table-layout-fixed",
    "table-column-overflow-hidden",
    "table-bordered",
    "table-sticky",
    "table-head-filled",
    viewType === TableViewToggles.VIEW_TYPE_SINGLE_CARD &&
      "table-cards table-single-card",
    viewType === TableViewToggles.VIEW_TYPE_MULTI_CARDS &&
      "table-cards table-multi-cards"
  );

  const isViewTypeTable = viewType === TableViewToggles.VIEW_TYPE_TABLE;

  const cardSortingSelectOptions = columns.map((column) => {
    return {
      id: column,
      label: columnLabels[column],
      selected: column === sortBy,
      disabled: false,
    };
  });

  return (
    <div id="TableCommonDemo" style={{ marginTop: 10 }}>
      {sortBy && !isViewTypeTable && (
        <TableCardsSorting
          selectOptions={cardSortingSelectOptions}
          sortName={sortBy}
          sortOrder={sortDir}
          onSortChange={handleCardSortChange}
        />
      )}
      <div>
        {isEmpty(rows) && !isViewTypeTable && (
          <NotFoundState
            headline="Nothing found"
            message="Please refine your search"
          />
        )}
        <table className={tableClassNames}>
          <colgroup>
            {columns.map((column) =>
              renderTableCaption(column, columnsDetails[column])
            )}
          </colgroup>
          <thead>
            <tr>
              {columns.map((column) =>
                renderTableHead(column, columnLabels[column], sortBy, sortDir)
              )}
            </tr>
          </thead>
          <tbody>
            {isEmpty(rows) && isViewTypeTable && (
              <tr>
                <td colSpan={columns.length + 1}>
                  <NotFoundState
                    outerClassName="border-none"
                    headline="Nothing found"
                    message="Please refine your search"
                  />
                </td>
              </tr>
            )}
            {rows.map((row: Vehicle, index: number) => (
              <tr key={index}>
                {columns.map((col) => (
                  <td key={col} data-field={columnLabels[col]}>
                    <div className="flex items-center">
                      {col === "vehicle" && (
                        <span className="rioglyph rioglyph-truck padding-right-5" />
                      )}
                      {col === "scheduling" && (
                        <span className="rioglyph rioglyph-calendar padding-right-5" />
                      )}
                      {col === "status" ? (
                        <button
                          className={classNames(
                            "px-3 py-2 text-medium rounded-circle w-full",
                            {
                              "bg-success": row.status === "Finalizado",
                              "bg-light":
                                row.status === "Aguardando mecânico" ||
                                row.status === "Atribuir mecânico",
                            }
                          )}
                        >
                          <span>{row.status}</span>
                        </button>
                      ) : col === "time" ? (
                        <span
                          className={classNames(
                            "px-3 py-2 text-medium rounded-circle w-full text-center",
                            {
                              "bg-danger": row.time !== null && row.time >= 15,
                              "bg-yellow":
                                row.time !== null &&
                                row.time > 5 &&
                                row.time < 15,
                              "bg-light": row.time !== null && row.time <= 5,
                            }
                          )}
                        >
                          <span>{row.time}</span>
                        </span>
                      ) : col === "schedule" ? (
                        <span
                          className={classNames("p3 text-medium btn", {
                            "btn-primary": row.schedule === "Atribuir mecânico",
                            "btn-default": row.schedule === "Visualizar viagem",
                          })}
                        >
                          <span>{row.schedule}</span>
                        </span>
                      ) : col === "unavailability" ? (
                        <span
                          className={classNames("p3 text-medium", {
                            "bg-warning btn":
                              row.unavailability === "Não disponível",
                          })}
                          onClick={() => setShowDialog(true)}
                        >
                          <span>{row.unavailability}</span>
                        </span>
                      ) : col === "infos" ? (
                        <div
                          style={{ cursor: "pointer" }}
                          onClick={() => setShowInfoDialog(true)}
                        >
                          <span className="rioglyph rioglyph-clipboard text-size-20 text-decoration-none" />
                          <span className="text-decoration-underline">
                            {row.infos}
                          </span>
                        </div>
                      ) : (
                        <span>{row[col as keyof Vehicle]}</span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
            {/* Placeholder workaround for equal with cards of the last row */}
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
            <tr className="table-card-placeholder" />
          </tbody>
        </table>
      </div>
      <UnavailabilityDialog
        showInfoDialog={showDialog}
        setShowInfoDialog={setShowDialog}
      />
      <InfoDialog
        showInfoDialog={showInfoDialog}
        setShowInfoDialog={setShowInfoDialog}
      />
    </div>
  );
};

export default MechanicsTable;

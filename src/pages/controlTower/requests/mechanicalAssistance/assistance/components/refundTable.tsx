import { useState } from "react";
import omit from "lodash/fp/omit";
import isEmpty from "lodash/fp/isEmpty";
import classNames from "classnames";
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
import ButtonDropdown from "@rio-cloud/rio-uikit/ButtonDropdown";
import NotFoundState from "@rio-cloud/rio-uikit/NotFoundState";
import NoData from "@rio-cloud/rio-uikit/NoData";
import { naturalSortByProperty } from "@rio-cloud/rio-uikit/SortUtils";
import Button from "@rio-cloud/rio-uikit/Button";

const defaultColumnOrder = [
  "protocolNumber",
  "name",
  "city",
  "state",
  "payment",
  "payFor",
];

type ColumnLabel = {
  [key: string]: string;
};
const columnLabels: ColumnLabel = {
  protocolNumber: "Nº Protocolo",
  name: "Cliente (Ocorrência)",
  city: "Cidade SOS (Acionamento)",
  state: "Estado",
  payment: "Liberar pagamento",
  payFor: "Pago por",
};

type ColumnDetails = {
  [key: string]: number;
};

type ColumnDetailsMap = {
  [key: string]: ColumnDetails;
};

const demoColumnsDetails: ColumnDetailsMap = {
  protocolNumber: {
    width: 200,
    defaultWidth: 200,
    maxWidth: 300,
  },
  name: {
    width: 200,
    defaultWidth: 200,
    maxWidth: 350,
  },
  city: {
    width: 200,
    defaultWidth: 200,
    maxWidth: 350,
  },
  state: {
    width: 200,
    defaultWidth: 200,
    maxWidth: 350,
  },
  payment: {
    width: 200,
    defaultWidth: 200,
    maxWidth: 350,
  },
  payFor: {
    width: 200,
    defaultWidth: 200,
    maxWidth: 350,
  },
};

type Vehicle = {
  protocolNumber: string;
  name: string;
  city: string;
  state: string;
  payment: string;
  payFor: string;
};

const vehicleList: Vehicle[] = [
  {
    protocolNumber: "18-42MR031321",
    name: "Volkswagen",
    city: "Osasco",
    state: "SP",
    payment: "Sim",
    payFor: "ChameVolks",
  },
];

const dummyActionOptions = [
  { value: "Option 1", onSelect: () => {} },
  { value: "Option 2", onSelect: () => {} },
  { value: "Option 3", onSelect: () => {} },
  { divider: true },
  { value: "Option 4", onSelect: () => {}, disabled: true },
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

const RefundTable = (props: TableCommonDemoProps) => {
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

  const handleToggleTableSettingsDialog = () =>
    setShowTableSettingsDialog(!showTableSettingsDialog);
  const handleViewTypeChange = (newViewType: TableViewTogglesViewType) =>
    setViewType(newViewType);
  const handleSearchValueChange = (newSearchValue: string) =>
    setSearchValue(newSearchValue);

  const handleColumnChange = (
    newColumnOrder: string[],
    newHiddenColumns: string[],
    newColumnsDetails = columnsDetails
  ) => {
    setColumnOrder(newColumnOrder);
    setHiddenColumns(newHiddenColumns);
    setColumnsDetails(newColumnsDetails);
  };

  // For immediate effect
  const handleColumnDetailsChange = (
    column: string,
    newColumnDetails: ColumnDetails
  ) => {
    const updatedColumnsDetails = { ...columnsDetails };
    updatedColumnsDetails[column] = newColumnDetails;
    setColumnsDetails(updatedColumnsDetails);
  };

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

  // May be extracted as a dedicated component but for demo purpose it's shown here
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
    <div id="TableCommonDemo" style={{ marginTop: 40 }}>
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
                    <span>{row[col as keyof Vehicle]}</span>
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
    </div>
  );
};

const DummyRowDropdown = () => (
  <span>
    <ButtonDropdown
      title={<span className="rioglyph rioglyph-option-vertical" />}
      variant="link"
      iconOnly
      items={[
        {
          value: (
            <div className="display-flex align-items-center gap-10">
              <span className="rioglyph rioglyph-pencil" />
              <span>Edit</span>
            </div>
          ),
        },
        {
          value: (
            <div className="display-flex align-items-center gap-10">
              <span className="rioglyph rioglyph-duplicate" />
              <span>Duplicate</span>
            </div>
          ),
        },
        {
          value: (
            <div className="display-flex align-items-center gap-10">
              <span className="rioglyph rioglyph-trash" />
              <span>Delete</span>
            </div>
          ),
        },
      ]}
    />
  </span>
);

export default RefundTable;

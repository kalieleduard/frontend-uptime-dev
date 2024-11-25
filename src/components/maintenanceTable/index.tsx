import { useState } from 'react';
import omit from 'lodash/fp/omit';
import isEmpty from 'lodash/fp/isEmpty';
import classNames from 'classnames';
import TableToolbar from '@rio-cloud/rio-uikit/TableToolbar';
import TableViewToggles, {
  type TableViewTogglesViewType,
} from '@rio-cloud/rio-uikit/TableViewToggles';
import TableSearch from '@rio-cloud/rio-uikit/TableSearch';
import TableSettingsDialog from '@rio-cloud/rio-uikit/TableSettingsDialog';
import SortDirection, {
  type SortDirectionType,
} from '@rio-cloud/rio-uikit/SortDirection';
import SortArrows from '@rio-cloud/rio-uikit/SortArrows';
import NotFoundState from '@rio-cloud/rio-uikit/NotFoundState';
import { naturalSortByProperty } from '@rio-cloud/rio-uikit/SortUtils';
import './styles.css';
import { textAlign } from '@mui/system';
import RightSidebar from '../templates/RightSidebar';
import VehicleAlerts from '../vehicleAlerts';
import PeriodicReviews from '../periodicReviews';
import Inspections from '../inspections';
import ScheduleModal from '../scheduleModal';

const defaultColumnOrder = [
  'agendamento',
  'veiculo',
  'chassi',
  'odometro',
  'horimetro',
];

const disabledColumns = ['vin'];

type ColumnLabel = {
  [key: string]: string;
};

const columnLabels: ColumnLabel = {
  agendamento: 'Agendamento',
  veiculo: 'Veículo',
  chassi: 'Chassi',
  odometro: 'Odômetro',
  horimetro: 'Horímetro',
};

type ColumnDetails = {
  [key: string]: number;
};

type ColumnDetailsMap = {
  [key: string]: ColumnDetails;
};

const demoColumnsDetails: ColumnDetailsMap = {
  agendamento: {
    width: 60,
    defaultWidth: 60,
    maxWidth: 300,
  },
  veiculo: {
    width: 0,
    defaultWidth: 200,
    maxWidth: 350,
  },
  chassi: {
    width: 0,
    defaultWidth: 0,
    maxWidth: 350,
  },
  odometro: {
    width: 0,
    defaultWidth: 0,
    maxWidth: 350,
  },
  horimetro: {
    width: 0,
    defaultWidth: 0,
    maxWidth: 350,
  },
};

type Vehicle = {
  agendamento: boolean;
  veiculo: React.ReactNode;
  chassi: React.ReactNode;
  odometro: string;
  horimetro: string;
};

const vehicleList: Vehicle[] = [
  {
    agendamento: false,
    veiculo: 'VW29.530 Meteor',
    chassi: '9536G8241LR021210',
    odometro: '5.000 KM',
    horimetro: '1.357:26:59',
  },
  {
    agendamento: false,
    veiculo: 'VW29.530 Meteor',
    chassi: '9536G8241LR021210',
    odometro: '5.000 KM',
    horimetro: '2.034:26:59',
  },
  {
    agendamento: false,
    veiculo: 'VW20.480 Constellation',
    chassi: '9536G8241LR021210',
    odometro: '14.000 KM',
    horimetro: '3.508:26:59',
  },
  {
    agendamento: true,
    veiculo: 'e-Delivery 11 e-Delivery',
    chassi: '9536G8241LR021210',
    odometro: '5.000 KM',
    horimetro: '456:26:59',
  },
  {
    agendamento: true,
    veiculo: 'e-Delivery 11 e-Delivery',
    chassi: '9536G8241LR021210',
    odometro: '224.102 KM',
    horimetro: '2.034:26:59',
  },
  {
    agendamento: true,
    veiculo: 'VW29.530 Meteor',
    chassi: '9536G8241LR021210',
    odometro: '81.580 KM',
    horimetro: '147:26:59',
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

const secondTableColumnOrder = [
  'acoes',
  'revisoes',
  'score',
  'grupoManutencao',
  'statusGarantia',
  'rio',
  'status',
  'volksTotal',
  'ultimaRevisao',
  'proximaRevisao',
];

const secondTableColumnsDetails: ColumnDetailsMap = {
  acoes: {
    width: 90,
    defaultWidth: 90,
    maxWidth: 100,
  },
  revisoes: {
    width: 120,
    defaultWidth: 120,
    maxWidth: 150,
  },
  score: {
    width: 100,
    defaultWidth: 100,
    maxWidth: 150,
  },
  grupoManutencao: {
    width: 130,
    defaultWidth: 130,
    maxWidth: 150,
  },
  statusGarantia: {
    width: 100,
    defaultWidth: 100,
    maxWidth: 100,
  },
  rio: {
    width: 80,
    defaultWidth: 80,
    maxWidth: 100,
  },
  status: {
    width: 80,
    defaultWidth: 80,
    maxWidth: 100,
  },
  volksTotal: {
    width: 100,
    defaultWidth: 100,
    maxWidth: 120,
  },
  ultimaRevisao: {
    width: 140,
    defaultWidth: 140,
    maxWidth: 160,
  },
  proximaRevisao: {
    width: 140,
    defaultWidth: 140,
    maxWidth: 160,
  },
};

const secondTableColumnLabels: ColumnLabel = {
  acoes: 'Ações de Oficina',
  revisoes: 'Revisões Periódicas',
  score: 'Vehicle score',
  grupoManutencao: 'Grupo Manutencao',
  statusGarantia: 'Status Garantia',
  rio: 'RIO',
  status: 'Status',
  volksTotal: 'Volks Total',
  ultimaRevisao: 'Última Revisão',
  proximaRevisao: 'Próxima Revisão',
};

// Array de dados para a segunda tabela
type Product = {
  acoes: string;
  revisoes: string;
  score: number;
  grupoManutencao: string;
  statusGarantia: string;
  rio: string;
  status: string;
  volksTotal: string;
  ultimaRevisao: [{ value: string; status: string }];
  proximaRevisao: [{ value: string; status: string }];
};

const secondTableList: Product[] = [
  {
    acoes: 'Notebook',
    revisoes: '5',
    score: 57,
    grupoManutencao: 'Rodoviário',
    statusGarantia: 'Em Garantia',
    rio: 'Premium',
    status: 'Online',
    volksTotal: '',
    ultimaRevisao: [
      {
        value: '',
        status: '',
      },
    ],
    proximaRevisao: [
      {
        value: 'Assentamento',
        status: 'Disponível para agendar',
      },
    ],
  },
  {
    acoes: 'Notebook',
    revisoes: '5',
    score: 74,
    grupoManutencao: 'Rodoviário',
    statusGarantia: 'Em Garantia',
    rio: 'Basic',
    status: 'Offline',
    volksTotal: 'Prev',
    ultimaRevisao: [
      {
        value: 'Intermediária 3',
        status: 'Realizada',
      },
    ],
    proximaRevisao: [
      {
        value: 'MP1',
        status: 'Disponível para agendar',
      },
    ],
  },
  {
    acoes: 'Notebook',
    revisoes: '5',
    score: 23,
    grupoManutencao: 'Especial',
    statusGarantia: 'Em Garantia',
    rio: '',
    status: '-',
    volksTotal: 'Plus',
    ultimaRevisao: [
      {
        value: 'Assentamento',
        status: 'Realizada',
      },
    ],
    proximaRevisao: [
      {
        value: 'Intermediária 1',
        status: 'Disponível para agendar',
      },
    ],
  },
  {
    acoes: 'Notebook',
    revisoes: '5',
    score: 12,
    grupoManutencao: 'Rodoviário',
    statusGarantia: 'Expirada',
    rio: 'E-fleet',
    status: 'Online',
    volksTotal: 'Max',
    ultimaRevisao: [
      {
        value: 'L3',
        status: 'Realizada',
      },
    ],
    proximaRevisao: [
      {
        value: 'Intermediária 5',
        status: 'Agendada para 16/10/2024',
      },
    ],
  },
  {
    acoes: 'Notebook',
    revisoes: '5',
    score: 98,
    grupoManutencao: 'Misto',
    statusGarantia: 'Expirada',
    rio: 'Premium',
    status: 'Offline',
    volksTotal: 'Prev',
    ultimaRevisao: [
      {
        value: 'Intermediária 3',
        status: 'Vencido',
      },
    ],
    proximaRevisao: [
      {
        value: 'Intermediária 2',
        status: '',
      },
    ],
  },
  {
    acoes: 'Notebook',
    revisoes: '5',
    score: 44,
    grupoManutencao: 'Severo',
    statusGarantia: 'Expirada',
    rio: '',
    status: '-',
    volksTotal: '',
    ultimaRevisao: [
      {
        value: 'Intermediária 3',
        status: 'Vencido',
      },
    ],
    proximaRevisao: [
      {
        value: 'MP1',
        status: '',
      },
    ],
  },
];

const TableCommonDemo = (props: TableCommonDemoProps) => {
  const { viewType: externalViewType } = props;
  const [searchValue, setSearchValue] = useState('');
  const [sortBy, setSortBy] = useState('vehicleId');
  const [sortDir, setSortDir] = useState<SortDirectionType>(
    SortDirection.ASCENDING
  );
  const [showTableSettingsDialog, setShowTableSettingsDialog] = useState(false);
  const [columnOrder, setColumnOrder] = useState<string[]>(defaultColumnOrder);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [columnsDetails, setColumnsDetails] = useState(demoColumnsDetails);
  const [secondTableColumns, setSecondTableColumns] = useState(
    secondTableColumnsDetails
  );
  const [viewType, setViewType] = useState(
    externalViewType || TableViewToggles.VIEW_TYPE_TABLE
  );
  const [isSidebarVisible, setSidebarVisible] = useState(false);
  const [sidebarContent, setSidebarContent] = useState<string | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const showSidebar = (content: string) => {
    setSidebarContent(content); // Define o conteúdo da sidebar
    setSidebarVisible(true);
  };

  const hideSidebar = () => {
    setSidebarVisible(false); // Esconde o sidebar
    setSidebarContent(null);
  };

  const handleItemClick = (type: string) => {
    if (isSidebarVisible) {
      // Alterna entre os conteúdos com base no tipo
      if (type === 'warning-vehicle' && sidebarContent !== 'warning-vehicle') {
        showSidebar('warning-vehicle');
      } else if (
        type === 'revisoes-periodicas' &&
        sidebarContent !== 'revisoes-periodicas'
      ) {
        showSidebar('revisoes-periodicas');
      } else if (
        type === 'acoes-oficina' &&
        sidebarContent !== 'acoes-oficina'
      ) {
        showSidebar('acoes-oficina');
      } else {
        hideSidebar(); // Fecha o sidebar se o mesmo conteúdo for clicado
      }
    } else {
      // Se o sidebar não estiver visível, exibe o conteúdo adequado
      if (type === 'warning-vehicle') {
        showSidebar('warning-vehicle');
      } else if (type === 'revisoes-periodicas') {
        showSidebar('revisoes-periodicas');
      } else if (type === 'acoes-oficina') {
        showSidebar('acoes-oficina');
      }
    }
  };

  // Renderização do conteúdo da sidebar
  const renderSidebarContent = () => {
    if (sidebarContent === 'warning-vehicle') {
      return <VehicleAlerts />;
    } else if (sidebarContent === 'revisoes-periodicas') {
      return <PeriodicReviews />;
    } else if (sidebarContent === 'acoes-oficina') {
      return (
        <Inspections closeSidebar={() => handleItemClick('acoes-oficina')} />
      );
    }
    return null;
  };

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
    setSecondTableColumns(newColumnsDetails);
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
    const newSortBy = event.currentTarget.getAttribute('data-sortby');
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
    const tableHeadClassNames = classNames('user-select-none', 'sort-column');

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
    'table',
    'table-layout-fixed',
    'table-column-overflow-hidden',
    'table-bordered',
    'table-head-filled'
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
    <div id="TableCommonDemo">
      <TableToolbar>
        <div className="table-toolbar-container">
          <div className="table-toolbar-group-left">
            <TableSearch
              value={searchValue}
              onChange={handleSearchValueChange}
              placeholder="Busque"
            />
          </div>
          <div className="table-toolbar-group-right">
            <div className="table-toolbar-column table-toolbar-column-spacer"></div>
          </div>
          {showTableSettingsDialog && (
            <TableSettingsDialog
              show={showTableSettingsDialog}
              title="Table settings"
              onHide={handleToggleTableSettingsDialog}
              onColumnChange={handleColumnChange}
              defaultColumnOrder={defaultColumnOrder}
              defaultHiddenColumns={[]}
              columnOrder={columnOrder}
              hiddenColumns={hiddenColumns}
              columnLabels={columnLabels}
              disabledColumns={disabledColumns}
              closeButtonText="Close"
              resetButtonText="Reset to default"
              searchPlaceholder="Search by column name"
              notFoundMessage="No column found for this search value"
              columnsDetails={columnsDetails}
              autoLabel="Auto"
              onColumnDetailsChange={handleColumnDetailsChange}
              onSearchChange={(val: string) => console.log(val)}
              immediateChange
            />
          )}
        </div>
      </TableToolbar>
      <div className="tables-row">
        <div className="tables-row__fixed">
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
              {rows.map((row: Vehicle, rowIndex: number) => (
                <tr key={rowIndex}>
                  {columns.map((col, colIndex) => (
                    <td
                      key={`${col}-${rowIndex}-${colIndex}`}
                      data-field={columnLabels[col]}
                    >
                      {col === 'agendamento' ? (
                        row.agendamento ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setShowScheduleModal(true)}
                            >
                              <span className="rioglyph rioglyph-calendar active" />
                            </button>
                          </>
                        ) : (
                          <span className="rioglyph rioglyph-calendar" />
                        )
                      ) : col === 'veiculo' ? (
                        row.veiculo ? (
                          <div className="warning-vehicle">
                            {row.veiculo}
                            <button
                              type="button"
                              className="btn btn-secondary btn-action text-size-h6"
                              onClick={() => handleItemClick('warning-vehicle')}
                            >
                              <span
                                className="rioglyph rioglyph-warning-sign"
                                aria-hidden="true"
                              ></span>
                            </button>
                          </div>
                        ) : (
                          <span className="rioglyph rioglyph-calendar" />
                        )
                      ) : (
                        row[col as keyof Vehicle] // Renderiza o valor da célula para outras colunas
                      )}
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

        <div className="scrollabe-table">
          {isEmpty(rows) && !isViewTypeTable && (
            <NotFoundState
              headline="Nothing found"
              message="Please refine your search"
            />
          )}
          <table className={tableClassNames}>
            <colgroup>
              {secondTableColumnOrder.map((column) =>
                renderTableCaption(column, secondTableColumns[column])
              )}
            </colgroup>
            <thead>
              <tr>
                {secondTableColumnOrder.map((column) =>
                  renderTableHead(
                    column,
                    secondTableColumnLabels[column],
                    sortBy,
                    sortDir
                  )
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
              {secondTableList.map((item, index) => (
                <tr key={index}>
                  {secondTableColumnOrder.map((col) => (
                    <td key={col}>
                      {(() => {
                        if (col === 'acoes') {
                          return (
                            item?.acoes && (
                              <div
                                className="acoes-oficina cursor-pointer"
                                onClick={() => handleItemClick('acoes-oficina')}
                              >
                                <span className="rioglyph rioglyph-calendar-today" />
                                <span className="alert-info">3</span>
                              </div>
                            )
                          );
                        }
                        if (col === 'revisoes') {
                          return (
                            item.revisoes && (
                              <div className="revisoes-periodicas">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-action text-size-22"
                                  onClick={() =>
                                    handleItemClick('revisoes-periodicas')
                                  }
                                >
                                  <span
                                    className="rioglyph rioglyph-book"
                                    aria-hidden="true"
                                  ></span>
                                </button>
                              </div>
                            )
                          );
                        }

                        if (col === 'statusGarantia') {
                          return (
                            <div className="status-garantia">
                              <span
                                className={
                                  item.statusGarantia === 'Em Garantia'
                                    ? 'text-color-garantia'
                                    : 'text-color-expirada'
                                }
                              >
                                {item.statusGarantia}
                              </span>
                            </div>
                          );
                        }

                        if (col === 'ultimaRevisao') {
                          return (
                            <div className="ultima-revisao">
                              {item.ultimaRevisao &&
                                item.ultimaRevisao.map((rev, index) => (
                                  <div
                                    className="display-flex flex-column"
                                    key={index}
                                  >
                                    <span>{rev.value}</span>
                                    <span
                                      className={
                                        rev.status === 'Realizada'
                                          ? 'text-color-info'
                                          : 'text-color-secondary'
                                      }
                                    >
                                      {rev.status}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          );
                        }
                        if (col === 'proximaRevisao') {
                          return (
                            <div className="proxima-revisao">
                              {item.proximaRevisao &&
                                item.proximaRevisao.map((rev, index) => (
                                  <div
                                    className="display-flex flex-column"
                                    key={index}
                                  >
                                    <span>{rev.value}</span>
                                    <span
                                      className={
                                        rev.status === 'Disponível para agendar'
                                          ? 'text-color-success'
                                          : 'text-color-black'
                                      }
                                    >
                                      {rev.status}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          );
                        }
                        return item[col as keyof Product] as React.ReactNode;
                      })()}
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
      {isSidebarVisible && (
        <div className="sidebar">{renderSidebarContent()}</div>
      )}
      <ScheduleModal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
      />
    </div>
  );
};

export default TableCommonDemo;

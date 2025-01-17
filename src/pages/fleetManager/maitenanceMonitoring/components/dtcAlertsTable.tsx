import { useState } from 'react';
import omit from 'lodash/fp/omit';
import isEmpty from 'lodash/fp/isEmpty';
import classNames from 'classnames';

import TableToolbar from '@rio-cloud/rio-uikit/TableToolbar';
import TableViewToggles, { type TableViewTogglesViewType } from '@rio-cloud/rio-uikit/TableViewToggles';
import TableSearch from '@rio-cloud/rio-uikit/TableSearch';
import TableCardsSorting from '@rio-cloud/rio-uikit/TableCardsSorting';
import TableSettingsDialog from '@rio-cloud/rio-uikit/TableSettingsDialog';
import SortDirection, { type SortDirectionType } from '@rio-cloud/rio-uikit/SortDirection';
import SortArrows from '@rio-cloud/rio-uikit/SortArrows';
import ButtonDropdown from '@rio-cloud/rio-uikit/ButtonDropdown';
import NotFoundState from '@rio-cloud/rio-uikit/NotFoundState';
import { naturalSortByProperty } from '@rio-cloud/rio-uikit/SortUtils';
import Button from '@rio-cloud/rio-uikit/Button';
import { Tag } from '@rio-cloud/rio-uikit';

const defaultColumnOrder = ['date', 'assetName', 'chassis', 'odometer', 'sa', 'spn', 'fmi', 'status'];

interface IColumnLabel {
    [key: string]: string;
}

interface IAlert {
    date: string;
    assetName: string;
    chassis: string;
    odometer: string;
    sa: string;
    spn: string;
    fmi: string;
    status: string;
}
const mockAlerts: IAlert[] = [
    { date: '2023-01-01', assetName: 'Veículo 1', chassis: 'ABC123', odometer: '10000', sa: 'SA1', spn: 'SPN1', fmi: 'FMI1', status: 'Ativo' },
    { date: '2023-01-02', assetName: 'Veículo 2', chassis: 'DEF456', odometer: '20000', sa: 'SA2', spn: 'SPN2', fmi: 'FMI2', status: 'Inativo' },
    { date: '2023-01-03', assetName: 'Veículo 3', chassis: 'GHI789', odometer: '30000', sa: 'SA3', spn: 'SPN3', fmi: 'FMI3', status: 'Ativo' },
];

const columnLabels: IColumnLabel = {
    date: 'Data',
    assetName: 'Veículo',
    chassis: 'Chassi',
    odometer: 'Odômetro',
    sa: 'SA',
    spn: 'Descrição SPN',
    fmi: 'Descrição FMI',
    status: 'Status do alerta',
};

type IColumnDetails = { [key: string]: number };

type IColumnDetailsMap = { [key: string]: IColumnDetails };

const defaultColumnsDetails: IColumnDetailsMap = {
    date: { width: 100 }, assetName: {}, chassis: {}, odometer: { with: 150 }, sa: { with: 100 }, spn: {}, fmi: {}, status: {}
};

const getSortDir = (sortDir: SortDirectionType, sortBy: string, previousSortBy: string) => {
    if (sortBy === previousSortBy) {
        return sortDir === SortDirection.ASCENDING ? SortDirection.DESCENDING : SortDirection.ASCENDING;
    }
    return SortDirection.ASCENDING;
};

export type TableCommonDemoProps = {
    viewType: TableViewTogglesViewType;
};

const DtcAlertsTable = (props: TableCommonDemoProps) => {
    const { viewType: externalViewType } = props;

    const [searchValue, setSearchValue] = useState('');
    const [sortBy, setSortBy] = useState('vehicleId');
    const [sortDir, setSortDir] = useState<SortDirectionType>(SortDirection.ASCENDING);
    const [showTableSettingsDialog, setShowTableSettingsDialog] = useState(false);
    const [columnOrder, setColumnOrder] = useState<string[]>(defaultColumnOrder);
    const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
    const [columnsDetails, setColumnsDetails] = useState(defaultColumnsDetails);
    const [viewType, setViewType] = useState(externalViewType || TableViewToggles.VIEW_TYPE_TABLE);

    const handleToggleTableSettingsDialog = () => setShowTableSettingsDialog(!showTableSettingsDialog);
    const handleViewTypeChange = (newViewType: TableViewTogglesViewType) => setViewType(newViewType);
    const handleSearchValueChange = (newSearchValue: string) => setSearchValue(newSearchValue);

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
    const handleColumnDetailsChange = (column: string, newColumnDetails: IColumnDetails) => {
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

    const handleCardSortChange = (newSortBy: string, newSortDir: SortDirectionType) => {
        setSortBy(newSortBy);
        setSortDir(newSortDir);
    };

    // May be extracted as a dedicated component but for demo purpose it's shown here
    const renderTableHead = (column: string, label: string, sortByColumn: string, sortDirection: SortDirectionType) => {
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
                    {sortByColumn === column ? <SortArrows direction={sortDirection} /> : <SortArrows />}
                    <span>{label}</span>
                </span>
            </th>
        );
    };

    const renderTableCaption = (column: string, columnDetails: IColumnDetails) => {
        const style = columnDetails?.width
            ? {
                minWidth: columnDetails.width,
                width: columnDetails.width,
            }
            : {};

        return <col key={column} style={style} />;
    };

    // filter for hidden columns
    const columns = columnOrder.filter(name => !hiddenColumns.includes(name));

    // filter data to omit hidden columns
    const withoutHidden = omit(hiddenColumns);
    const filteredRows = mockAlerts.map(mock => ({ ...withoutHidden(mock) })) as IAlert[];

    // in case a search value is given, filter the data accordingly
    const searchResult = !searchValue
        ? filteredRows
        : filteredRows.filter((row: Partial<IAlert>) =>
            columns.some(col => {
                const value = row[col as keyof IAlert];
                if (value == null) false;
                row[col as keyof IAlert]?.toString().toLowerCase().includes(searchValue.toLowerCase());
            })
        );

    // Sort rows according to the sortBy and sortDir settings
    const rows = sortBy ? naturalSortByProperty(searchResult, sortBy as keyof IAlert, sortDir) : searchResult;

    const tableClassNames = classNames(
        'table',
        'table-layout-fixed',
        'table-column-overflow-hidden',
        'table-bordered',
        'table-sticky',
        'table-head-filled',
        viewType === TableViewToggles.VIEW_TYPE_SINGLE_CARD && 'table-cards table-single-card',
        viewType === TableViewToggles.VIEW_TYPE_MULTI_CARDS && 'table-cards table-multi-cards'
    );

    const isViewTypeTable = viewType === TableViewToggles.VIEW_TYPE_TABLE;

    const cardSortingSelectOptions = columns.map(column => {
        return {
            id: column,
            label: columnLabels[column],
            selected: column === sortBy,
            disabled: false,
        };
    });

    const [alertTypeIndex, setAlertTypeIndex] = useState<number>(0);
    const alertTypes = [
        {
            value: <span><span className='rioglyph rioglyph-warning-sign margin-right-10 text-color-info' /> Todos os alertas</span>,
            onSelect: (index: any) => { setAlertTypeIndex(index as number) }
        },
        {
            value: <span><span className='rioglyph rioglyph-warning-sign margin-right-10 text-color-warning' /> Alertas de atenção</span>,
            onSelect: (index: any) => { setAlertTypeIndex(index as number) }
        },
        {
            value: <span><span className='rioglyph rioglyph-warning-sign margin-right-10 text-color-danger' /> Alertas críticos</span>,
            onSelect: (index: any) => { setAlertTypeIndex(index as number) }
        },
    ];

    const [expandedRows, setExpandedRows] = useState<string[]>([]);
    const handleToggleRow = (chassis: string) => {
        if (expandedRows.includes(chassis)) {
            setExpandedRows(expandedRows.filter(expanded => expanded !== chassis));
        } else {
            setExpandedRows([...expandedRows, chassis]);
        }
    };

    return (
        <div id='TableCommonDemo' className='margin-top-20'>
            <TableToolbar>
                <div className='table-toolbar-container'>
                    <div className='table-toolbar-group-left' style={{ height: '35px' }}>
                        <div className='table-toolbar-column'>
                            <div className='btn-toolbar table-btn-toolbar'>
                                <div className='table-toolbar-column'>
                                    <TableSearch
                                        value={searchValue}
                                        onChange={handleSearchValueChange}
                                        placeholder='Busque'
                                    />
                                </div>
                                <ButtonDropdown title={alertTypes[alertTypeIndex].value} bsSize='sm' items={alertTypes} className='width-600' />
                            </div>
                        </div>
                    </div>
                    <div className='table-toolbar-group-right' style={{ height: '35px' }}>
                        <div className='table-toolbar-column table-toolbar-column-spacer'>
                            <Button iconOnly iconName='rioglyph-cog' onClick={handleToggleTableSettingsDialog} />
                        </div>
                        <div className='table-toolbar-column'>
                            <TableViewToggles
                                initialViewType={viewType}
                                onViewTypeChange={handleViewTypeChange}
                                tableViewTooltipContent='Table view'
                                singleCardViewTooltipContent='List view'
                                multiCardsViewTooltipContent='Cards view'
                            />
                        </div>
                    </div>
                    {showTableSettingsDialog && (
                        <TableSettingsDialog
                            show={showTableSettingsDialog}
                            title='Configurar tabela'
                            onHide={handleToggleTableSettingsDialog}
                            onColumnChange={handleColumnChange}
                            defaultColumnOrder={defaultColumnOrder}
                            defaultHiddenColumns={[]}
                            columnOrder={columnOrder}
                            hiddenColumns={hiddenColumns}
                            columnLabels={columnLabels}
                            disabledColumns={[]}
                            closeButtonText='Fechar'
                            resetButtonText='Voltar para o padrão'
                            searchPlaceholder='Buscar por nome de coluna'
                            notFoundMessage='Nenhuma coluna encontrada'
                            columnsDetails={columnsDetails}
                            autoLabel='Auto'
                            onColumnDetailsChange={handleColumnDetailsChange}
                            onSearchChange={(val: string) => console.log(val)}
                            immediateChange
                        />
                    )}
                </div>
            </TableToolbar>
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
                    <NotFoundState headline='Nenhum dado encontrado' message='Busque novamente' />
                )}
                <table className={tableClassNames}>
                    <colgroup>
                        {columns.map(column => renderTableCaption(column, columnsDetails[column]))}
                        <col className='table-action' />
                    </colgroup>
                    <thead>
                        <tr>
                            {columns.map(column => renderTableHead(column, columnLabels[column], sortBy, sortDir))}
                            <th className='table-action' />
                        </tr>
                    </thead>
                    <tbody>
                        {isEmpty(rows) && isViewTypeTable && (
                            <tr>
                                <td colSpan={columns.length + 1}>
                                    <NotFoundState
                                        outerClassName='border-none'
                                        headline='Nenhum dado encontrado'
                                        message='Busque novamente'
                                    />
                                </td>
                            </tr>
                        )}
                        {rows.map((row: IAlert, index: number) => {
                            const isExpanded = expandedRows.includes(row.chassis);
                            return (
                                <>
                                    <tr key={index}>
                                        {columns.map(col => (
                                            <td key={col} data-field={columnLabels[col]}>
                                                {/* Icons */}
                                                {col === 'odometer' && <span className='rioglyph rioglyph-map-marker text-color-info margin-right-10 text-size-18' />}
                                                {col === 'spn' && <span className='rioglyph rioglyph-antenna text-color-secondary margin-right-10 text-size-20 text-bold' />}

                                                {col === 'status' ?
                                                    <span><Tag size='small' className='text-color-white text-bold bg-warning' muted>{row[col as keyof IAlert]}</Tag></span> :
                                                    <span>{row[col as keyof IAlert]}</span>
                                                }
                                            </td>
                                        ))}
                                        <td className='table-action' onClick={() => handleToggleRow(row.chassis)}>
                                            {viewType === TableViewToggles.VIEW_TYPE_TABLE && (
                                                <div className='indicated-button width-25'>
                                                    <div className='rounded-circle bg-primary width-25 height-25 d-flex justify-content-center align-items-center padding-top-3 cursor-pointer'>
                                                        <span className={`rioglyph ${isExpanded ? 'rioglyph-chevron-up' : 'rioglyph-chevron-down'} text-bold`} />
                                                    </div>
                                                    <span className="badge badge-danger badge-indicator badge-indicator-border">{rows.length}</span>
                                                </div>)}
                                        </td>
                                    </tr>
                                    {isExpanded &&
                                        rows.map(() => (
                                            <tr className='extendedRow' key={crypto.randomUUID()}>
                                                {columns.map(col => (
                                                    <td key={col} data-field={columnLabels[col]}>
                                                        {/* Icons */}
                                                        {col === 'odometer' && <span className='rioglyph rioglyph-map-marker text-color-info margin-right-10 text-size-18' />}
                                                        {col === 'spn' && <span className='rioglyph rioglyph-antenna text-color-secondary margin-right-10 text-size-20 text-bold' />}

                                                        {col === 'status' ?
                                                            <span><Tag size='small' className='text-color-white text-bold bg-warning' muted>{row[col as keyof IAlert]}</Tag></span> :
                                                            <span>{row[col as keyof IAlert]}</span>
                                                        }
                                                    </td>
                                                ))}
                                                <td className='table-action' />
                                            </tr>
                                        ))}
                                </>
                            )
                        }
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DtcAlertsTable;
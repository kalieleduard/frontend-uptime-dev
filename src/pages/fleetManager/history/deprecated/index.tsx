import {Fragment} from 'react';
import { Button, ClearableInput, Select } from "@rio-cloud/rio-uikit";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import AppLayout from '../../../../layout/AppLayout';
import moment from "../../../../utils/momentConfig";

import { Ticket } from '../../../../models/ticket';
import { MechanicalAssistance } from '../../../../models/mechanicalAssistance';

import SkeletonTable from './components/skeletonTable';

import useHistory from "../../../../hooks/useHistory";

import "./styles.scss";

const History = () => {

  const {
    history, getHistory,
    sortDirection, setSortDirection,
    searchByChassis,
    date, setDate, datePickerKey, clearDateFilter,
    loading, hasMoreData, hasMoreDataLoading,
    expandedRows, handleToggleRow,
    columns, renderTicketTableRow, renderTicketTableExtendedRow, renderAssistanceTableRow, renderAssistanceTableExtendedRow
  } = useHistory('fleet-manager');

  return <div className="appointment-list">
    <AppLayout>
      <>
        <div className="flex gap-6 margin-top-15 search-filter">
          <div className="form-group search-group">
            <div className="input-group">
              <span className="input-group-addon">
                <span className="rioglyph rioglyph-search" aria-hidden="true" />
              </span>
              <ClearableInput
                id="5"
                placeholder="Busque por chassi"
                onChange={(value: string) => searchByChassis(value)}
              />
            </div>
          </div>

          <div className="form-group search-group relative">
            <DatePicker
              key={datePickerKey}
              id="date-picker"
              inputProps={{ placeholder: "Escolha a data" }}
              dateFormat="DD-MM-YYYY"
              timeFormat={false}
              locale="pt-br"
              onChange={value => moment.isMoment(value) ? setDate(value) : setDate(null)}
              value={date ?? undefined}
            />

            {date && (
              <span
                className="rioglyph rioglyph-remove-sign absolute right-10 top-10 cursor-pointer text-color-gray"
                onClick={() => clearDateFilter()}
              />
            )}
          </div>

          <div className="form-group select-group">
            <Select
              id="sort-type"
              options={[
                { id: "asc", label: <span>Crescente</span>, selected: true },
                { id: "desc", label: <span>Decrescente</span>, selected: false },
              ]}
              value={[sortDirection]}
              onChange={(selected) => setSortDirection(selected?.id ?? 'asc')}
            />
          </div>
        </div>

        {!loading && <div className='table-responsive'>
          <table className='table table-head-filled'>
            <thead>
              <tr>
                {columns.map((column) => <th key={crypto.randomUUID()}>{column}</th>)}
                <th className='table-action' />
              </tr>
            </thead>
            <tbody>
              {history.map(data => {
                const isExpanded = expandedRows.includes(data.id);
                return (
                  <Fragment key={data.id}>
                    <tr className='compactRow h-24'>
                      {data.type === 'TICKET' && renderTicketTableRow(data.data as Ticket)}
                      {data.type === 'ASSISTANCE' && renderAssistanceTableRow(data.data as MechanicalAssistance)}
                      <td className='table-action' onClick={() => handleToggleRow(data.id)}>
                        <span>
                          <span className='btn btn-muted btn-icon-only'>
                            <span
                              className={`rioglyph ${isExpanded ? 'rioglyph-chevron-up' : 'rioglyph-chevron-down'
                                }`}
                            />
                          </span>
                        </span>
                      </td>
                    </tr>

                    {isExpanded && data.type === 'TICKET' ? renderTicketTableExtendedRow(data.data as Ticket): null}
                    {isExpanded && data.type === 'ASSISTANCE' ? renderAssistanceTableExtendedRow(data.data as MechanicalAssistance) : null}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>}

        {loading ? <SkeletonTable columns={columns} onlyRows={false} /> : null}
        {!loading && hasMoreDataLoading ? <SkeletonTable columns={columns} onlyRows={true} /> : null}

        {hasMoreData && !hasMoreDataLoading ?
          <div className="flex justify-center padding-top-20">
            <Button
              bsStyle={Button.PRIMARY}
              variant={Button.VARIANT_LINK}
              iconName='rioglyph-arrow-down'
              onClick={() => getHistory()}
            >
              Carregar mais
            </Button>
          </div> : null}
      </>
    </AppLayout>
  </div>
};

export default History;

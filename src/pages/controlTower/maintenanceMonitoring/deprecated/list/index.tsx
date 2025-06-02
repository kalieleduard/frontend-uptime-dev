import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import {
  Button,
  ClearableInput,
  DatePicker,
  Select,
} from "@rio-cloud/rio-uikit";
import Page from "../../../Page";

import MaintenanceMonitoringCard from "../../../../../components/maintenanceMonitoringCard";
import MaintenanceMonitoringCardSkeleton from "../../../../../components/maintenanceMonitoringCard/maintenanceMonitoringCardSkeleton";
import moment from "moment";

import useTickets from "../../../../../hooks/useTickets";

import "./styles.scss";

export const MonitoringListContent = (props: any) => {
  const {
    tickets,
    getTickets,
    sortDirection,
    setSortDirection,
    searchByChassis,
    date,
    setDate,
    datePickerKey,
    clearDateFilter,
    loading,
    hasMoreData,
  } = useTickets("control-tower");

  return (
    <div className="maintenance-monitoring-list">
      <div className={`flex gap-6 margin-top-15 search-filter ${isMobile() ? "flex-wrap" : ""}`}>
        <div className={`form-group search-group ${isMobile() ? "!w-full !mb-0" : ""}`}>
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

        <div className={`form-group search-group relative ${isMobile() ? "!w-full !mb-0" : ""}`}>
          <DatePicker
            key={datePickerKey}
            id="date-picker"
            inputProps={{ placeholder: "Escolha a data" }}
            dateFormat="DD-MM-YYYY"
            timeFormat={false}
            locale="pt-br"
            onChange={(value) =>
              moment.isMoment(value) ? setDate(value) : setDate(null)
            }
            value={date || undefined}
          />

          {date && (
            <span
              className="rioglyph rioglyph-remove-sign absolute right-10 top-10 cursor-pointer text-color-gray"
              onClick={clearDateFilter}
            />
          )}
        </div>

        <div className={`form-group select-group ${isMobile() ? "!w-full !mb-2" : ""}`}>
          <Select
            id="sort-type"
            options={[
              { id: "asc", label: <span>Crescente</span>, selected: true },
              { id: "desc", label: <span>Decrescente</span>, selected: false },
            ]}
            value={[sortDirection]}
            onChange={(selected) => setSortDirection(selected?.id ?? "asc")}
          />
        </div>
      </div>

      {!loading && tickets && tickets.length === 0 ? (
        <div className="flex justify-center padding-top-10">
          <span className="text-color-gray">Sem manutenções no momento.</span>
        </div>
      ) : null}

      {tickets &&
        tickets.map((ticket) => (
          <MaintenanceMonitoringCard
            schedule={ticket.scheduling}
            userType="control-tower"
            ticket={ticket.ticket}
          />
        ))}

      {loading
        ? Array.from({ length: 10 }).map((_, index) => (
            <MaintenanceMonitoringCardSkeleton id={index.toString()} />
          ))
        : null}

      {hasMoreData && !loading ? (
        <div className="flex justify-center padding-top-20">
          <Button
            bsStyle={Button.PRIMARY}
            variant={Button.VARIANT_LINK}
            iconName="rioglyph-arrow-down"
            onClick={() => getTickets()}
          >
            Carregar mais
          </Button>
        </div>
      ) : null}
    </div>
  );
};

const MonitoringList = () => {
  return (
    <Page>
      <MonitoringListContent />
    </Page>
  );
};

export default MonitoringList;

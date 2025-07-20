import Select from "@rio-cloud/rio-uikit/Select";
import "./styles.css";
import { ScheduleViewType } from "../..";
import SearchAutocomplete from "../../../../../../components/form/searchAutocomplete";
import { ServiceBaySchedule } from "../../../../../../models/serviceBay";

interface ICalendarTitleProps {
  currentDate: Date;
  firstWeekDay: Date;
  lastWeekDay: Date;
  handleScheduleSidebar: () => void;
  scheduleViewType: ScheduleViewType;
  setScheduleViewType: (scheduleViewType: ScheduleViewType) => void;
  onCreateSchedule: () => void;
  consultantMonthSchedule: ServiceBaySchedule[];
  goToDate: (date: Date) => void;
  openScheduleModal: (schedule: ServiceBaySchedule) => void;
}

const Title = ({
  currentDate,
  firstWeekDay,
  lastWeekDay,
  scheduleViewType,
  handleScheduleSidebar,
  setScheduleViewType,
  onCreateSchedule,
  consultantMonthSchedule,
  goToDate,
  openScheduleModal
}: ICalendarTitleProps) => {

  const getFormatedFirstWeekDay = () => {
    if (firstWeekDay.getMonth() !== lastWeekDay.getMonth()) {
      return firstWeekDay
        .toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })
        .replace(/ de /g, " ");
    } else {
      return firstWeekDay.toLocaleDateString("pt-BR", { day: "2-digit" });
    }
  };

  const renderFirstWeekFullYear = () => {
    return (
      <span className="text-normal">
        {firstWeekDay.getFullYear() !== lastWeekDay.getFullYear()
          ? firstWeekDay.getFullYear()
          : ""}
      </span>
    );
  };

  return (
    <div
      className="height-80 width-100pct display-grid gap-20 grid-cols-2-1fr-auto"
      style={{ borderBottomWidth: 1 }}
    >
      <div className="display-flex align-items-center">
        <span
          className="rioglyph rioglyph-th-list padding-15 text-size-20 cursor-pointer"
          onClick={handleScheduleSidebar}
        />

        {scheduleViewType === "month" && (
          <span className="padding-15 text-medium text-capitalize week-calendar-title">
            {currentDate.toLocaleDateString("pt-BR", { month: "long" })}{" "}
            <span className="text-normal">{lastWeekDay.getFullYear()}</span>
          </span>
        )}

        {scheduleViewType === "week" && (
          <span className="padding-15 text-medium text-capitalize week-calendar-title">
            {getFormatedFirstWeekDay()}
            {renderFirstWeekFullYear()}-
            {lastWeekDay
              .toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })
              .replace(/ de /g, " ")}{" "}
            <span className="text-normal">{lastWeekDay.getFullYear()}</span>
          </span>
        )}

        {scheduleViewType === "day" && (
          <span className="padding-15 text-medium text-capitalize week-calendar-title">
            <span className="text-normal">
              {currentDate.toLocaleDateString("pt-BR", { weekday: "long" })},{" "}
            </span>
            {currentDate
              .toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })
              .replace(/ de /g, " ")}
            <span className="text-normal"> {currentDate.getFullYear()}</span>
          </span>
        )}

        <Select
          placeholder="Tipo de cronograma"
          options={[
            { id: "month", label: "Mês" },
            { id: "week", label: "Semana" },
            { id: "day", label: "Dia" },
          ]}
          onChange={(item) => setScheduleViewType(item!.id as ScheduleViewType)}
          btnClassName="btn btn-primary btn-outline"
          value={[scheduleViewType]}
        />

        <div className="w-[300px] ml-4">
          <SearchAutocomplete
            id="5"
            placeholder="Busque por chassi"
            fetchOptions={async (searchTerm: string) => {
              return consultantMonthSchedule
                .filter((schedule) => schedule.occurrence?.vehicleChassis?.includes(searchTerm))
                .map((schedule) => ({
                  vehicleChassis: schedule.occurrence?.vehicleChassis,
                  box: schedule.serviceBay?.name,
                  schedule: schedule
                }));
            }}
            optionLabel={{
              vehicleChassis: 'Chassi',
              box: 'Box',
            }}
            onSelectedOption={(e) => {
              if (e.schedule?.startDate) {
                goToDate(e.schedule?.startDate);
              }
              
              if (e.schedule) {
                openScheduleModal(e.schedule);
              }
            }}
            overlay
            overlayClassName="!w-[300px]"
          />
        </div>
      </div>

      <div className="display-flex align-items-center padding-20">
        <button
          type="button"
          className="btn bg-highlight-darker padding-7"
          onClick={onCreateSchedule}
        >
          <span className="text-capitalize padding-right-5">
            Criar agendamento
          </span>
          <span className="rioglyph rioglyph-plus-sign" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default Title;

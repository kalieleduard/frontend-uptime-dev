import Page from "../Page";

import MonthCalendar from "./components/monthCalendar";
import NextSchedulings from "./components/nextSchedulings";
import Schedule from "./components/schedule";
import BigNumbers from "./components/bigNumbers";
import NewSchedulingDetailDialog from "./components/schedule/dialogs/NewSchedulingDetailDialog";

import { getFirstDayOfWeek, getLastDayOfWeek } from "../../../../utils/dateUtils";
import { Loading } from "../../../../utils/loading";

import { useDealershipConsultantSchedule } from "../../../../hooks/useDealershipConsultantSchedule";

const MaintenanceControl = () => {
  const {
    loading,
    currentDate,
    scheduleSidebar,
    consultantMonthSchedule,
    scheduleViewType,
    showNewConsultantSchedule,
    newConsultantScheduleData,
    setCurrentDate,
    setScheduleSidebar,
    setScheduleViewType,
    handleDialogClose
  } = useDealershipConsultantSchedule();

  return (
    <Page>
      {loading ? (
        <Loading label="Carregando agenda..." />
      ) : (
        <>
          <BigNumbers
            consultantMonthSchedule={consultantMonthSchedule}
            firstWeekDay={getFirstDayOfWeek(currentDate)}
            currentDate={currentDate}
            scheduleViewType={scheduleViewType}
          />

          <div className="text-size-18 text-bold padding-y-10">
            Agenda de controle das manutenções
          </div>
          <div className="panel panel-default panel-body shadow-default padding-0">
            <div className="display-flex gap-10">
              {scheduleSidebar && (
                <div className="flex-basis-250">
                  <MonthCalendar
                    dayChoosed={currentDate}
                    chooseDay={(date) => setCurrentDate(date)}
                  />
                  <NextSchedulings
                    now={currentDate}
                    consultantMonthSchedule={consultantMonthSchedule}
                  />
                </div>
              )}

              <div style={{ borderLeftWidth: 1 }} className="width-100pct">
                <Schedule
                  firstWeekDay={getFirstDayOfWeek(currentDate)}
                  lastWeekDay={getLastDayOfWeek(currentDate)}
                  consultantMonthSchedule={consultantMonthSchedule}
                  currentDate={currentDate}
                  setCurrentDate={setCurrentDate}
                  handleScheduleSidebar={() => setScheduleSidebar(!scheduleSidebar)}
                  scheduleViewType={scheduleViewType}
                  setScheduleViewType={setScheduleViewType}
                />
              </div>
            </div>
          </div>

          {showNewConsultantSchedule && (
            <NewSchedulingDetailDialog
              show={!!showNewConsultantSchedule}
              onClose={handleDialogClose}
              newConsultantSchedule={newConsultantScheduleData}
            />
          )}
        </>
      )}
    </Page>
  );
};

export default MaintenanceControl;

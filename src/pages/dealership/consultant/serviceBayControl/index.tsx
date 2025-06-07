import { useState } from "react";
import Page from "../Page";

import MonthCalendar from "./components/monthCalendar";
import NextSchedulings from "./components/nextSchedulings";
import Schedule from "./components/schedule";
import UnviwedSchedulingsDialog from "./components/schedule/dialogs/UnviwedSchedulingsDialog";
import ServiceBayScheduleModal from "./components/schedule/dialogs/ServiceBayScheduleModal";

import { getFirstDayOfWeek, getLastDayOfWeek } from "../../../../utils/dateUtils";
import { Loading } from "../../../../utils/loading";

import { useDealershipConsultantSchedule } from "../../../../hooks/useDealershipConsultantSchedule";
import ServiceBayList from "./components/serviceBayList";
import useServiceBay from "../../../../hooks/useServiceBay";
import { ServiceBay } from "../../../../models/serviceBay";

const ServiceBayControl = () => {
  const {
    loading,
    currentDate,
    scheduleSidebar,
    consultantMonthSchedule,
    scheduleViewType,
    unviewedScheduleModal,
    unviwedSchedulings,
    setCurrentDate,
    setScheduleSidebar,
    setScheduleViewType,
    closeUnviewdSchedulingsDialog,
  } = useDealershipConsultantSchedule();

  const { 
    serviceBays,
    serviceBayIdsSelected,
    setServiceBayIdsSelected,
    save,
    remove,
   } = useServiceBay();

  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const handleSaveSchedule = (data: any) => {
    console.log("Novo agendamento:", data);
  };

  return (
    <Page>
      {loading ? (
        <Loading label="Carregando agenda..." />
      ) : (
        <>
          <div className="text-size-18 text-bold padding-y-10">
            Agenda de controle de Box
          </div>
          <div className="panel panel-default panel-body shadow-default padding-0">
            <div className="display-flex gap-10">
              {scheduleSidebar && (
                <div className="flex-basis-250">
                  <MonthCalendar
                    dayChoosed={currentDate}
                    chooseDay={setCurrentDate}
                  />
                  <NextSchedulings
                    now={currentDate}
                    consultantMonthSchedule={consultantMonthSchedule}
                  />
                  <ServiceBayList
                    serviceBays={serviceBays}
                    serviceBayIdsSelected={serviceBayIdsSelected}
                    selectServiceBay={(serviceBayId) => {
                      setServiceBayIdsSelected((prev) => {
                        if (prev.includes(serviceBayId)) {
                          return prev.filter((id) => id !== serviceBayId);
                        }
                        return [...prev, serviceBayId];
                      });
                    }}
                    onCreateServiceBay={async (name) => await save({ name } as ServiceBay)}
                    onRemoveServiceBay={remove}
                  />
                </div>
              )}

              <div style={{ borderLeftWidth: 1 }}>
                <Schedule
                  serviceBays={serviceBays}
                  firstWeekDay={getFirstDayOfWeek(currentDate)}
                  lastWeekDay={getLastDayOfWeek(currentDate)}
                  consultantMonthSchedule={consultantMonthSchedule}
                  currentDate={currentDate}
                  setCurrentDate={setCurrentDate}
                  handleScheduleSidebar={() =>
                    setScheduleSidebar(!scheduleSidebar)
                  }
                  scheduleViewType={scheduleViewType}
                  setScheduleViewType={setScheduleViewType}
                  onCreateSchedule={() => setShowScheduleModal(true)}
                />
              </div>
            </div>
          </div>

          <UnviwedSchedulingsDialog
            show={!!unviewedScheduleModal}
            onClose={closeUnviewdSchedulingsDialog}
            unviwedSchedulings={unviwedSchedulings}
          />

          <ServiceBayScheduleModal
            isOpen={showScheduleModal}
            onClose={() => setShowScheduleModal(false)}
            onSave={handleSaveSchedule}
          />
        </>
      )}
    </Page>
  );
};

export default ServiceBayControl;

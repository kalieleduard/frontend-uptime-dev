import { useState } from "react";
import Page from "../Page";

import MonthCalendar from "./components/monthCalendar";
import NextSchedulings from "./components/nextSchedulings";
import Schedule from "./components/schedule";
import UnviwedSchedulingsDialog from "./components/schedule/dialogs/UnviwedSchedulingsDialog";
import BoxScheduleModal from "./components/schedule/dialogs/BoxScheduleModal";

import { getFirstDayOfWeek, getLastDayOfWeek } from "../../../utils/dateUtils";
import { Loading } from "../../../utils/loading";

import { useDealershipConsultantSchedule } from "../../../hooks/useDealershipConsultantSchedule";
import SelectBox from "./components/selectBox";

const BoxControl = () => {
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

  const [boxes, setBoxes] = useState<string[]>(["Box 01", "Box 02", "Box 03"]);
  const [switchStates, setSwitchStates] = useState<{ [key: string]: boolean }>({
    switch1: true,
    switch2: true,
    switch3: false,
  });

  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const handleSwitchChange = (key: string) => {
    setSwitchStates((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const activeBoxes = boxes.filter((_, index) => {
    const key = `switch${index + 1}`;
    return switchStates[key];
  });

  const addBox = (name: string) => {
    setBoxes((prev) => [...prev, name]);
    const nextSwitchIndex = Object.keys(switchStates).length + 1;
    setSwitchStates((prev) => ({
      ...prev,
      [`switch${nextSwitchIndex}`]: true,
    }));
  };

  const removeBox = (indexToRemove: number) => {
    setBoxes((prev) => prev.filter((_, index) => index !== indexToRemove));

    setSwitchStates((prev) => {
      const updated: { [key: string]: boolean } = {};
      let newIndex = 1;
      boxes.forEach((_, idx) => {
        if (idx !== indexToRemove) {
          const key = `switch${idx + 1}`;
          updated[`switch${newIndex}`] = prev[key];
          newIndex++;
        }
      });
      return updated;
    });
  };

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
                  <SelectBox
                    boxes={boxes}
                    switchStates={switchStates}
                    onToggle={handleSwitchChange}
                    onAddBox={addBox}
                    onRemoveBox={removeBox}
                  />
                </div>
              )}

              <div style={{ borderLeftWidth: 1 }}>
                <Schedule
                  boxes={activeBoxes}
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

          <BoxScheduleModal
            isOpen={showScheduleModal}
            onClose={() => setShowScheduleModal(false)}
            onSave={handleSaveSchedule}
            occurrenceUuid={''}
            dn={''}
          />
        </>
      )}
    </Page>
  );
};

export default BoxControl;

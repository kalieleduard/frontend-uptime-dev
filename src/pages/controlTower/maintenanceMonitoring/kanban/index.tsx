import useOccurrence from "../../../../hooks/useOccurrence";
import { StepCharts } from "./components/stepCharts";
import { OccurrenceStep } from "../../../../models/occurrence";
import { Occurrence } from "../../../../models/occurrence";
import { OccurrenceStepLabelEnum } from "../../../../enums/occurrenceStep";

import Page from "../../Page";

import FilterRow from "./components/filterRow";

import "./styles.scss";
import NewOccurrenceButton from "./components/newOccurrenceButton";
import TypeButtonGroup from "./components/typeButtonGroup";
import CardView from "./components/cardView";
import EmptyData from "./components/emptyData";

export interface IForm {
  occurrence: Occurrence | null;
  step?: OccurrenceStep | null;
  parts?: { partNumber: string }[];
  dtcModules?: { module: string }[];
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: (occurrence: Occurrence) => Promise<boolean>;
  onClose: () => void;
  disabledAllFields?: boolean;
  setOccurrenceValue: (attr: string, value: any) => void;
  setOccurrenceStepValue: (
    step: OccurrenceStepLabelEnum,
    attr: string,
    value: any
  ) => void;
}

export interface IChildForm {
  parts?: { partNumber: string }[];
  dtcModules?: { module: string }[];
  hiddenFields: string[];
  disabledFields: string[];
  disabledAllFields?: boolean;
  occurrence: Occurrence | null;
  setOccurrenceValue: (attr: string, value: any) => void;
  requiredFields: string[];
  step?: OccurrenceStep | null;
  setOccurrenceStepValue: (
    step: OccurrenceStepLabelEnum,
    attr: string,
    value: any
  ) => void;
}

const KanbanPage = () => {
  const {
    viewType,
    setViewType,
    searchByChassis,
    setCriticalityFilter,
    setStartDateFilter,
    setUpdateDateFilter,
    occurrenceList,
    parts,
    dtcModules,
    isValidStep,
    loading,
    create,
    save,
    changeStep,
  } = useOccurrence();

  return (
    <Page>
      <>
        <StepCharts />

        <div className="flex items-center gap-4">
          <NewOccurrenceButton
            parts={parts}
            dtcModules={dtcModules}
            create={create}
            isValidStep={(requiredFields: string[], newOccurrence: Occurrence) => isValidStep(requiredFields, newOccurrence)}
          />

          <FilterRow
            searchByChassis={searchByChassis}
            setCriticalityFilter={setCriticalityFilter}
            setStartDateFilter={({ startDate, endDate }) => setStartDateFilter({ start: startDate, end: endDate })}
            setUpdateDateFilter={({ startDate, endDate }) => setUpdateDateFilter({ start: startDate, end: endDate })}
          />

          <TypeButtonGroup viewType={viewType} setViewType={setViewType} />
        </div>
        
        {occurrenceList.length === 0 ? <EmptyData /> : (
          <>
            {viewType === "card" && (
              <CardView
                occurrenceList={occurrenceList}
                parts={parts}
                dtcModules={dtcModules}
                isValidStep={isValidStep}
                loading={loading}
                save={save}
                changeStep={changeStep}
              />
            )}

            {viewType === "list" && (
              <div></div>
            )}
          </>)}
      </>
    </Page>
  );
};

export default KanbanPage;

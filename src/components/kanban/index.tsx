import useOccurrence from "../../hooks/useOccurrence";

import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { Button } from "@rio-cloud/rio-uikit";

import { StepCharts } from "./components/stepCharts";
import FilterRow from "./components/filterRow";
import NewOccurrenceButton from "./components/newOccurrenceButton";
import TypeButtonGroup from "./components/typeButtonGroup";
import CardView from "./components/cardView";
import EmptyData from "./components/emptyData";
import { OccurrenceDispatch, OccurrenceStep } from "../../models/occurrence";
import { Scheduling } from "../../models/schedule";
import { Occurrence } from "../../models/occurrence";
import {
  OccurrenceStepEnum,
  OccurrenceStepLabelEnum,
} from "../../enums/occurrenceStep";
import TableKanbanView from "./components/tableView";

import usePartner from "../../hooks/usePartner";
import { useOccurrenceExport } from "../../hooks/useOccurrenceExport";

import ExportProgressKanbanDialog from "../../components/exportProgressKanbanDialog";

import "./styles.scss";

export interface IForm {
  occurrence: Occurrence | null;
  step?: OccurrenceStep | null;
  partners?: { id: string; name: string }[];
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: (occurrence: Occurrence) => Promise<boolean>;
  create?: (
    occurrence: Occurrence
  ) => Promise<{ wasCreated: boolean; error?: string }>;
  onClose: () => void;
  disabledAllFields?: boolean;
  setOccurrence?: (updatedOccurrence: Partial<Occurrence>) => void;
  setOccurrenceValue: (attr: string, value: any) => void;
  setOccurrenceStepValue: (
    step: OccurrenceStepLabelEnum,
    attr: string,
    value: any
  ) => void;
  persona: "MANAGER" | "TOWER" | "CONSULTANT" | "PARTNERSHIP";
  finalized?: boolean;
  addDispatch?: (
    occurrence: Occurrence,
    dispatch: OccurrenceDispatch
  ) => Promise<{
    wasCreated: boolean;
    error?: string;
    dispatch?: OccurrenceDispatch;
  }>;
  cancelDispatch?: (
    occurrence: Occurrence,
    dispatch: OccurrenceDispatch,
    reason: string,
    description: string
  ) => Promise<{
    wasCanceled: boolean;
    error?: string;
    dispatch?: OccurrenceDispatch;
  }>;
  hiddenSaveButton?: boolean;
  changeStep?: (
    occurrence: Occurrence,
    from: OccurrenceStepEnum,
    to: OccurrenceStepEnum
  ) => Promise<Occurrence | null>;
  getNotFilledRequiredFields: (
    requiredFields: string[],
    occurrence: Occurrence
  ) => string[];
  scheduling?: Scheduling | null;
}

export interface IChildForm {
  partners?: { id: string; name: string }[];
  hiddenFields: string[];
  disabledFields: string[];
  disabledAllFields?: boolean;
  occurrence: Occurrence | null;
  setOccurrenceValue: (attr: string, value: any) => void;
  setOccurrence?: (updatedOccurrence: Partial<Occurrence>) => void;
  requiredFields: string[];
  step?: OccurrenceStep | null;
  setOccurrenceStepValue: (
    step: OccurrenceStepLabelEnum,
    attr: string,
    value: any
  ) => void;
  hasError?: boolean;
  addDispatch?: (
    occurrence: Occurrence,
    dispatch: OccurrenceDispatch
  ) => Promise<{
    wasCreated: boolean;
    error?: string;
    dispatch?: OccurrenceDispatch;
  }>;
  cancelDispatch?: (
    occurrence: Occurrence,
    dispatch: OccurrenceDispatch,
    reason: string,
    description: string
  ) => Promise<{
    wasCanceled: boolean;
    error?: string;
    dispatch?: OccurrenceDispatch;
  }>;
  persona?: "MANAGER" | "TOWER" | "CONSULTANT" | "PARTNERSHIP";
  setServiceBayScheduleWasUpdated?: (wasUpdated: boolean) => void;
  scheduling?: Scheduling | null;
}

export interface IKanbanPageProps {
  persona: "MANAGER" | "TOWER" | "CONSULTANT" | "PARTNERSHIP";
  finalized?: boolean;
  assetIds?: string[];
  chassisList?: string[];
}

const KanbanPage = (props: IKanbanPageProps) => {
  const {
    viewType,
    setViewType,
    searchByChassis,
    setCriticalityFilter,
    setStartDateFilter,
    setUpdateDateFilter,
    setTypeFilter,
    typeFilter,
    occurrenceList,
    isValidStep,
    loading,
    create,
    save,
    changeStep,
    getNotFilledRequiredFields,
    chartQuantityAnalytics,
    averageTimeAnalytics,
    finish,
    hasMoreData,
    loadingMoreData,
    getOccurrenceList,
    bigNumberAnalytics,
    getReview,
    review,
    reviewStep,
    occurrenceStepAvailable,
    addDispatch,
    cancelDispatch,
    setFinishedFilter,
    setDealershipFilter,
    fetchOccurrencePage,
  } = useOccurrence(
    props.persona,
    props.finalized,
    props.assetIds,
    props.chassisList
  );

  const { partners } = usePartner();

  const {
    open: exportOpen,
    stage: exportStage,
    progress: exportProgress,
    detail: exportDetail,
    errorMessage: exportError,
    close: closeExport,
    runAll: runExportAll,
  } = useOccurrenceExport();

  const handleExportAll = async () => {
    await runExportAll({
      pager: {
        fetchPage: (page, size) => fetchOccurrencePage({ page, size }),
      },
      occurrenceStepAvailable,
      filename: `kanban_${new Date().toISOString().slice(0, 10)}.xlsx`,
      estimatePages: 10,
      maxPages: 300,
      pageSize: 20,
      getKey: (o) => o.id ?? `${o.vehicleChassis ?? ""}-${o.createdAt ?? ""}`,
    });
  };

  const stageForDialog =
    (exportStage as unknown) === "paging" ? ("writing" as any) : exportStage;

  return (
    <>
      <StepCharts
        chartQuantityAnalytics={chartQuantityAnalytics}
        averageTimeAnalytics={averageTimeAnalytics}
        bigNumberAnalytics={bigNumberAnalytics}
        finalized={props.finalized}
        occurrenceStepAvailable={occurrenceStepAvailable}
      />
      <div
        className={`flex items-center justify-between gap-4 mt-4 relative ${
          isMobile() ? "flex-wrap" : ""
        }`}
      >
        <div className="absolute top-[30px]">
          {props.persona !== "MANAGER" &&
            props.persona !== "PARTNERSHIP" &&
            !props.finalized && (
              <NewOccurrenceButton
                partners={partners}
                create={create}
                isValidStep={(
                  requiredFields: string[],
                  newOccurrence: Occurrence
                ) => isValidStep(requiredFields, newOccurrence)}
                persona={props.persona}
              />
            )}
        </div>

        <FilterRow
          searchByChassis={searchByChassis}
          setCriticalityFilter={setCriticalityFilter}
          setStartDateFilter={({ startDate, endDate }) =>
            setStartDateFilter({ start: startDate, end: endDate })
          }
          setUpdateDateFilter={({ startDate, endDate }) =>
            setUpdateDateFilter({ start: startDate, end: endDate })
          }
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          setFinishedFilter={setFinishedFilter}
          setDealershipFilter={setDealershipFilter}
          persona={props.persona}
        />

        <div className="absolute flex gap-5 right-[0] top-[105px]">
          <TypeButtonGroup viewType={viewType} setViewType={setViewType} />
          <button
            className="btn btn-default mt-[6px]"
            onClick={handleExportAll}
          >
            <span className="rioglyph rioglyph-download !m-[0]"></span>
          </button>
        </div>
      </div>

      {!loading && occurrenceList.length === 0 ? (
        <EmptyData />
      ) : (
        <>
          {viewType === "card" && (
            <CardView
              occurrenceList={occurrenceList}
              partners={partners}
              isValidStep={isValidStep}
              loading={loading}
              save={save}
              changeStep={changeStep}
              getNotFilledRequiredFields={getNotFilledRequiredFields}
              finishOccurrence={finish}
              disabledAllFields={props.persona === "MANAGER" || props.finalized}
              persona={props.persona}
              finalized={props.finalized}
              review={review}
              reviewStep={reviewStep}
              getReview={getReview}
              occurrenceStepAvailable={occurrenceStepAvailable}
              addDispatch={addDispatch}
              cancelDispatch={cancelDispatch}
            />
          )}

          {viewType === "list" && (
            <TableKanbanView
              occurrenceList={occurrenceList}
              loading={loading}
              occurrenceStepAvailable={occurrenceStepAvailable}
            />
          )}

          {hasMoreData && !loading && !loadingMoreData ? (
            <div className="flex justify-center padding-top-20">
              <Button
                bsStyle={Button.PRIMARY}
                variant={Button.VARIANT_LINK}
                iconName="rioglyph-arrow-down"
                onClick={() => getOccurrenceList({})}
              >
                Carregar mais
              </Button>
            </div>
          ) : null}

          {loadingMoreData && (
            <div className="flex justify-center padding-top-20 text-color-primary">
              <div className="spinner">
                <div />
                <div />
                <div />
                <div />
              </div>
              <div className="spinnerText ml-4">Carregando mais dados...</div>
            </div>
          )}

          <ExportProgressKanbanDialog
            show={exportOpen}
            stage={stageForDialog as any}
            progress={exportProgress}
            detail={exportDetail}
            onClose={closeExport}
            errorMessage={exportError}
          />
        </>
      )}
    </>
  );
};

export default KanbanPage;

import { useState } from "react";
import { OccurrenceStep } from "../../../../../models/occurrence";
import { Occurrence } from "../../../../../models/occurrence";
import { OccurrenceStepEnum } from "../../../../../enums/occurrenceStep";
import { formatMilisecondsInDaysHoursMinutes } from "../../../../../utils/dateUtils";
import StepFormDialog from "../dialogs/stepFormDialog";

interface IGenericCardProps {
  occurrence: Occurrence;
  parts: {partNumber: string}[];
  dtcModules: {module: string}[];
  step: OccurrenceStep | undefined;
  setOccurrenceValue: (attr: string, value: any) => void;
  setOccurrenceStepValue: (step: OccurrenceStepEnum, attr: string, value: any) => void;
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: () => Promise<boolean>;
  changeStep: (service: Occurrence, from: OccurrenceStepEnum, to: OccurrenceStepEnum) => Promise<boolean>;
}

const statusStyles = {
  isCompleted: {
    border: "border-color-primary",
    bg: "bg-green-50",
    text: "text-green-700",
    ring: "border-green-200",
    cardBg: "bg-white",
  },
  isInProgress: {
    border: "border-color-info",
    bg: "bg-blue-50",
    text: "text-blue-700",
    ring: "border-blue-200",
    cardBg: "bg-white",
  },
  isOpen: {
    border: "border-color-darkest",
    bg: "bg-gray-200",
    text: "text-gray-600",
    ring: "border-gray-300",
    cardBg: "bg-transparent",
  },
};

export const GenericCard = (props: IGenericCardProps) => {
  const [showFormDialog, setShowFormDialog] = useState(false);

  const checkOutAt = props.step?.dtEnd;
  const completionTime = props.step?.dtEnd && props.step?.dtStart ? props.step?.dtEnd.getTime() - props.step?.dtStart.getTime() : 0;

  const isCompleted = checkOutAt !== undefined && checkOutAt !== null;
  const isInProgress = props.step && checkOutAt === undefined || checkOutAt === null;

  let styles = statusStyles.isOpen;
  if (isCompleted) {
    styles = statusStyles.isCompleted;
  } else if (isInProgress) {
    styles = statusStyles.isInProgress;
  }

  return (
    <>
      <div
        className="p-[10px]"
        style={{
          backgroundColor: "#C7D1D9",
          height: "169px",
        }}
      >
        <div
          key={props.occurrence.id}
          className={`width-300 border ${props.step ? "cursor-pointer" : ""} ${styles.border} rounded-lg p-4 ${styles.cardBg} text-size-14 text-gray-800 space-y-3`}
          style={{ height: "149px" }}
          onClick={() => setShowFormDialog(true)}
        >
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Início:</span>
              <span>{props.step?.dtStart?.toLocaleString() ?? '-'}</span>
            </div>
            <div className="flex justify-between">
              <span>Conclusão:</span>
              <span>{props.step?.dtEnd?.toLocaleString() ?? '-'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Tempo estimado:</span>
              <div className="flex items-center gap-1 text-gray-500">
                <span className="rioglyph rioglyph-time-alt" />
                <span>{props.step?.estimatedTime ?? '-'}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Tempo corrido:</span>
              <div className="flex items-center gap-1 font-bold">
                <span className="rioglyph rioglyph-time-alt" />
                <span>{completionTime ? formatMilisecondsInDaysHoursMinutes(parseInt(completionTime.toString())) : '-'}</span>
              </div>
            </div>
          </div>

          <div
            className={`mt-3 w-full text-center py-1.5 rounded-full font-medium ${styles.bg} ${styles.text} ${styles.ring}`}
          >
            {!props.step ? "Não iniciado" : isInProgress ? "Em progresso" : "Concluído"}
          </div>
        </div>
      </div>

      {props.step && <StepFormDialog
        showDialog={showFormDialog}
        onClose={() => setShowFormDialog(false)}
        occurrence={props.occurrence}
        parts={props.parts}
        dtcModules={props.dtcModules}
        setOccurrenceValue={props.setOccurrenceValue}
        step={props.step}
        setOccurrenceStepValue={props.setOccurrenceStepValue}
        isValidStep={props.isValidStep}
        loading={props.loading}
        save={props.save}
        disabledAllFields={!!props.step?.dtEnd}
        changeStep={props.changeStep}
      />}
    </>
  );
};

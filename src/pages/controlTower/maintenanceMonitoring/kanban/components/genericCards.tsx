import { useState } from "react";
import { MechanicalServiceStep } from "../../../../../models/mechanicalService";
import { MechanicalService } from "../../../../../models/mechanicalService";
import { MechanicalServiceSteps } from "../../../../../enums/mechanicalServiceSteps";
import { formatMilisecondsInDaysHoursMinutes } from "../../../../../utils/dateUtils";
import StepFormDialog from "../dialogs/stepFormDialog";

interface IGenericCardProps {
  mechanicalService: MechanicalService;
  step: MechanicalServiceStep | undefined;
  setMechanicalServiceValue: (attr: string, value: any) => void;
  setMechanicalServiceStepValue: (step: MechanicalServiceSteps, attr: string, value: any) => void;
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: () => Promise<boolean>;
  changeStep: (service: MechanicalService, from: MechanicalServiceSteps, to: MechanicalServiceSteps) => Promise<boolean>;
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

  const checkOutAt = props.step?.checkHistory && props.step?.checkHistory.length > 0 ? props.step?.checkHistory[props.step?.checkHistory.length - 1].checkOutAt : undefined;
  const completionTime = checkOutAt ? props.step?.checkHistory.reduce((acc: number, curr: any) => {
    return acc + (curr.checkOutAt.getTime() - curr.checkInAt.getTime());
  }, 0) : undefined;

  const isCompleted = props.step?.checkHistory && checkOutAt !== undefined && checkOutAt !== null;
  const isInProgress = props.step?.checkHistory && (checkOutAt === undefined || checkOutAt === null) && props.step?.checkHistory && props.step?.checkHistory.length > 0;
  const isOpen = props.step?.checkHistory.length === 0;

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
          key={props.mechanicalService.id}
          className={`width-300 border ${props.step ? "cursor-pointer" : ""} ${styles.border} rounded-lg p-4 ${styles.cardBg} text-size-14 text-gray-800 space-y-3`}
          style={{ height: "149px" }}
          onClick={() => setShowFormDialog(true)}
        >
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Início:</span>
              <span>{props.step?.checkHistory[0].checkInAt.toLocaleString() ?? '-'}</span>
            </div>
            <div className="flex justify-between">
              <span>Conclusão:</span>
              <span>{props.step?.checkHistory[props.step?.checkHistory.length - 1].checkOutAt?.toLocaleString() ?? '-'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Tempo estimado:</span>
              <div className="flex items-center gap-1 text-gray-500">
                <span className="rioglyph rioglyph-time-alt" />
                <span>{props.step?.estimatedCompletionTime ?? '-'}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Tempo corrido:</span>
              <div className="flex items-center gap-1 font-bold">
                <span className="rioglyph rioglyph-time-alt" />
                <span>{completionTime ? formatMilisecondsInDaysHoursMinutes(completionTime) : '-'}</span>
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
        mechanicalService={props.mechanicalService}
        setMechanicalServiceValue={props.setMechanicalServiceValue}
        step={props.step}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
        isValidStep={props.isValidStep}
        loading={props.loading}
        save={props.save}
        disabledAllFields={!!props.step.checkHistory[props.step.checkHistory.length - 1]?.checkOutAt}
        changeStep={props.changeStep}
      />}
    </>
  );
};

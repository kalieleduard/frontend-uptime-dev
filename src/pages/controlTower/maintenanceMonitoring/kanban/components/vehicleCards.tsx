import { useState } from "react";
import { MechanicalService } from "../../../../../models/mechanicalService";
import SummaryDialog from "../dialogs/summaryDialog";
import { MechanicalServiceStepEnum } from "../../../../../enums/mechanicalServiceStep";
interface IVehicleCardProps {
  mechanicalService: MechanicalService;
  index: number;
  setMechanicalServiceValue: (attr: string, value: any) => void;
  setMechanicalServiceStepValue: (
    step: MechanicalServiceStepEnum,
    attr: string,
    value: any
  ) => void;
  isValidStep: (requiredFields: string[]) => boolean;
  loading: boolean;
  save: () => Promise<boolean>;
}

export const VehicleCard = (props: IVehicleCardProps) => {
  const [showSummaryDialog, setShowSummaryDialog] = useState(false);

  const criticalityColorMap = {
    "3": "bg-red-500",
    "2": "bg-orange-400",
    "1": "bg-green-500",
  };

  const criticalityLabelMap = {
    "3": "Emergência",
    "2": "Muito urgente",
    "1": "Pouco urgente",
  };

  return (
    <>
      <div className="w-[300px]">
        <div
          onClick={() => setShowSummaryDialog(true)}
          className="p-[10px] cursor-pointer"
          style={{
            backgroundColor: "#C7D1D9",
            borderBottom: "16px solid #FFFFFF",
          }}
        >
          <div
            key={props.index}
            className="border border-black rounded-lg p-4 bg-white h-[149px]"
          >
            <div className="flex items-center justify-between pb-2">
              <div className="flex items-center space-x-2">
                <span className="rioglyph rioglyph-truck-baseline text-[20px]" />
                <span className="font-semibold text-[14px]">
                  {props.mechanicalService.vehicleModel}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span
                  className={`w-3 h-3 rounded-full ${
                    criticalityColorMap[
                      props.mechanicalService
                        .serviceCriticality as keyof typeof criticalityColorMap
                    ]
                  }`}
                ></span>
                <span className="text-gray-500 text-[14px] pl-1">
                  {
                    criticalityLabelMap[
                      props.mechanicalService
                        .serviceCriticality as keyof typeof criticalityLabelMap
                    ]
                  }
                </span>
              </div>
            </div>

            <hr style={{ margin: 0 }} />

            {/* Dados principais */}
            <div className="py-2 space-y-2 text-[14px]">
              <div className="flex justify-between text-gray-700">
                <span>{props.mechanicalService.chassis}</span>
                <span>{props.mechanicalService.licensePlate}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>{props.mechanicalService.odometer}</span>
                <span>{props.mechanicalService.hourmeter}</span>
              </div>

              <div className="flex justify-between items-center">
                <span>Tempo estimado:</span>
                <div className="flex items-center space-x-1">
                  <span className="rioglyph rioglyph-time-alt" />
                  <span>{props.mechanicalService.estimatedCompletionTime}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Tempo total:</span>
                <div className="flex items-center space-x-1 font-bold">
                  <span className="rioglyph rioglyph-time-alt" />
                  <span>{props.mechanicalService.completionTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SummaryDialog
        showDialog={showSummaryDialog}
        onClose={() => setShowSummaryDialog(false)}
        mechanicalService={props.mechanicalService}
        setMechanicalServiceValue={props.setMechanicalServiceValue}
        setMechanicalServiceStepValue={props.setMechanicalServiceStepValue}
        isValidStep={props.isValidStep}
        loading={props.loading}
        save={props.save}
      />
    </>
  );
};

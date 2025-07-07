import { useNavigate } from "react-router-dom";
import moment from "moment";
import { Button, ClearableInput, Select } from "@rio-cloud/rio-uikit";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";

import { BigNumbers } from "./components/bigNumbers";
import MechanicsTable from "./components/mechanicsTable";
// import MechanicalAssistanceCard from "./components/mechanicalAssistanceCard";
// import MechanicalAssistanceCardSkeleton from "./components/mechanicalAssistanceCardSkeleton";

// import useMechanicalAssistanceList from "../../../../../hooks/useMechanicalAssistanceList";

const MechanicSchedule = (props: any) => {
  const navigate = useNavigate();

  return (
    <div className="assistance">
      <div className="min-h-screen w-full flex justify-center">
        <div className="flex flex-column w-full">
          <BigNumbers {...props} />
          <div className="flex flex-column w-full">
            <div className="w-full">
              <h3 className="text-size-h5 font-bold">
                Controle de Mecânicos
              </h3>
              <MechanicsTable viewType={"TABLE"} {...props} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicSchedule;

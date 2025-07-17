import { useState, SetStateAction } from "react";
import Card from "./card";
import { Asset } from "../../../models/asset";
import { Scheduling } from "../../../models/schedule";
import { Loading } from "../../../utils/loading";

interface ICheckupsProps {
  asset: Asset | null;
  scheduleWasSigned: (scheduleId: string) => boolean;
  loading: boolean;
}

const Checkups = ({ asset, scheduleWasSigned, loading }: ICheckupsProps) => {
  const [order, setOrder] = useState<string>("down");
  const [activeTab, setActiveTab] = useState("tab1");

  const handleOrderChange = () => setOrder(order === "down" ? "up" : "down");

  const handleTabClick = (tab: SetStateAction<string>) => {
    setActiveTab(tab);
  };

  return (
    <div className="revision-content">
      {loading && <div className="flex justify-center items-center h-full">
        <Loading label="Carregando revisões..." />
      </div>}
      {!loading && activeTab === "tab1" && (
        <>
          <div className="flex justify-between items-center actions-row">
            <div />
            <div className="form-group">
              <div className="display-flex gap-10 align-items-end">
                <div className="form-group">
                  <button
                    type="button"
                    className="btn btn-default"
                    onClick={handleOrderChange}
                  >
                    Por ordem
                    <span
                      className={`rioglyph rioglyph-chevron-${order} padding-left-10`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 scrollable">
            {[
              ...(asset?.schedulings?.next ?? []),
              ...(asset?.schedulings?.previous ?? []),
            ]
              ?.sort((a, b) =>
                order === "up"
                  ? b.checkup!.odometer - a.checkup!.odometer
                  : a.checkup!.odometer - b.checkup!.odometer
              )
              .map((scheduleCheckup: Scheduling) => (
                <Card scheduling={scheduleCheckup} isOilChange={false} isSigned={scheduleWasSigned(scheduleCheckup.id) || scheduleCheckup.isSigned} />
              ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Checkups;

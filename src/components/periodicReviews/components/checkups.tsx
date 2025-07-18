import { useState } from "react";
import Card from "./card";
import { Asset } from "../../../models/asset";
import { Scheduling } from "../../../models/schedule";
import { Loading } from "../../../utils/loading";
import { EmptyNextSchedules } from "./emptySchedules";

interface ICheckupsProps {
  asset: Asset | null;
  scheduleWasSigned: (scheduleId: string) => boolean;
  loading: boolean;
}

const Checkups = ({ asset, scheduleWasSigned, loading }: ICheckupsProps) => {
  const [order, setOrder] = useState<string>("down");

  const handleOrderChange = () => setOrder(order === "down" ? "up" : "down");

  const handleDownload = () => {
    console.log("download");
  };

  return (
    <div className="revision-content mr-10">
      {loading && <div className="flex justify-center items-center h-full">
        <Loading label="Carregando revisões..." />
      </div>}
      {!loading && (
        <>
          <button
            type="button"
            className="btn btn-default mt-8"
            onClick={handleDownload}
          >
            Baixar
            <span
              className={`rioglyph rioglyph-download padding-left-10`}
              aria-hidden="true"
            />
          </button>

          <div className="flex justify-between items-center actions-row mt-10">
            <div>Revisões realizadas</div>
            <div className="form-group">
              <div className="display-flex gap-10 align-items-end">
                <div className="form-group">
                  <div onClick={handleOrderChange} className="cursor-pointer">
                    {order === "down" ? "Mais antigo" : "Mais recente"}
                    <span className={`rioglyph rioglyph-chevron-${order} padding-left-10`} aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 scrollable mt-8">
            {[
              ...(asset?.schedulings?.previous ?? []),
              ...(asset?.schedulings?.next ?? []),
            ]
              ?.sort((a, b) =>
                order === "up"
                  ? (b.odometer ?? 0) - (a.odometer ?? 0)
                  : (a.odometer ?? 0) - (b.odometer ?? 0)
              )
              .map((scheduleCheckup: Scheduling) => <Card scheduling={scheduleCheckup} isOilChange={false} isSigned={scheduleWasSigned(scheduleCheckup.id)} finished={scheduleCheckup.isFinished} />)}
          </div>

          {
            asset?.schedulings?.previous?.length === 0 && asset?.schedulings?.next?.length === 0 && (
              <div className="border rounded-lg p-4 w-full">
                <span className="text-size-14 text-color-dark">Não há revisões realizadas</span>
              </div>)
          }

          {asset?.schedulings?.next?.length === 0 && <EmptyNextSchedules />}
        </>
      )}
    </div>
  );
};

export default Checkups;

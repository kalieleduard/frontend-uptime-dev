import { useState } from "react";
import Card from "./card";
import { Asset } from "../../../models/asset";
import { Scheduling } from "../../../models/schedule";
import { Loading } from "../../../utils/loading";
import { EmptyNextSchedules } from "./emptySchedules";
import { useRef } from 'react';
import { useReactToPrint } from "react-to-print";
import PeriodicReviewsPdf from "./periodicReviewsPdf";
// import Html2Pdf from "js-html2pdf";

interface ICheckupsProps {
  asset: Asset | null;
  scheduleWasSigned: (scheduleId: string) => boolean;
  loading: boolean;
}

const Checkups = ({ asset, scheduleWasSigned, loading }: ICheckupsProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({
    contentRef,
    documentTitle: "Manutenções e Revisões",
    // print: async (printIframe) => {
    //   const document = printIframe.contentDocument;
    //   if (document) {
    //     const html = document.getElementById("contentRef");
    //     console.log(html);
    //     // const exporter = new Html2Pdf(html, { filename: "Manutenções e Revisões.pdf" });
    //     // exporter.getPdf(true);
    //   }
    // },
  });

  const [order, setOrder] = useState<string>("down");

  const handleOrderChange = () => setOrder(order === "down" ? "up" : "down");

  return (
    <div className="revision-content pr-10">
      {loading && <div className="flex justify-center items-center h-full">
        <Loading label="Carregando revisões..." />
      </div>}
      {!loading && (
        <div>
          <button
            type="button"
            className="btn btn-default mt-8"
            onClick={reactToPrintFn}
          >
            Baixar
            <span
              className={`rioglyph rioglyph-download padding-left-10`}
              aria-hidden="true"
            />
          </button>

          <div ref={contentRef} id="contentRef" className="printContent">
            <PeriodicReviewsPdf asset={asset} scheduleWasSigned={scheduleWasSigned} order={order} />
          </div>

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
        </div>
      )}
    </div>
  );
};

export default Checkups;

import { Scheduling } from "../../models/schedule";
import { useNavigate } from "react-router-dom";
import { MaintenanceMonitoringStepsEnum } from "../../enums/maintenanceMonitoring";
import { Ticket } from "../../models/ticket";
import { useEffect } from "react";
import { prop } from "lodash/fp";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";

export type userType = "fleet-manager" | "dealership" | "control-tower";

interface IAppointmentCardProps {
  schedule?: Scheduling;
  userType: userType;
  ticket?: Ticket;
}

const MaintenanceMonitoringCard = (props: IAppointmentCardProps) => {
  const navigate = useNavigate();

  const getCriticalityInfo = (criticity: number | undefined) => {
    switch (criticity) {
      case 1:
        return {
          label: "Não Urgente",
          className: "text-color-map-marker-route",
        };
      case 2:
        return {
          label: "Pouco Urgente",
          className: "text-color-rating-4",
        };
      case 3:
        return {
          label: "Urgente",
          className: "text-color-rating-3",
        };
      case 4:
        return {
          label: "Muito Urgente",
          className: "text-color-warning",
        };
      case 5:
        return {
          label: "Emergência",
          className: "text-color-danger",
        };
      default:
        return {
          label: "Não definida",
          className: "text-color-highlight-darkest",
        };
    }
  };

  return (
    <>
      <div
        key={props.schedule?.id}
        className="bg-white p-6 w-full margin-top-25 full-schedule"
      >
        <div className="flex padding-top-10 justify-between items-center mb-4">
          <div className="flex items-center space-x-2 w-9/12">
            <span
              className={`text-size-18 font-semibold text-color-map-marker-asset flex items-center ${
                isMobile() ? "w-full" : "w-3/12"
              } truncate`}
            >
              <span className="rioglyph rioglyph-calendar text-color-map-marker-asset"></span>
              {props.ticket?.schedulingDate?.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
            {!isMobile() ? (
              <div className="flex gap-6 schedule-tags w-9/12 media_leftRow">
                <div className="flex items-center justify-center gap-5 schedule-tags__card">
                  <span className="rioglyph rioglyph-time-alt"></span>
                  <span>
                    {props.ticket?.schedulingDate?.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                  <span className="rioglyph rioglyph-workshop padding-x-15 margin-right-5"></span>
                  <span className="truncate margin-right-10">
                    {props.schedule?.dealership?.name}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-5 schedule-tags__card truncate">
                  <span className="rioglyph rioglyph-pin padding-x-15 margin-right-5"></span>
                  <span className="truncate margin-right-10">
                    {props.schedule?.dealership?.address}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
          {!isMobile() ? (
            <div className="w-3/12 flex items-center gap-6 justify-end">
              <span className="flex items-center justify-center rounded-full payment-info text-center">
                Pagamento na concessionária
              </span>
            </div>
          ) : null}
        </div>

        <hr className="border-gray-200 my-2" />

        <div className="flex items-start justify-between mb-4 padding-top-25">
          {!isMobile() ? (
            <div className="flex space-x-2 w-9/12">
              <div className="flex flex-col w-3/12">
                <div className="flex items-center justify-center gap-6 payment-method">
                  <span className="text-size-16 font-bold text-color-map-marker-asset">
                    Valor a ser pago
                  </span>
                  <span className="text-size-14 font-bold flex items-center justify-around price-value">
                    {props.schedule?.totalPrice}
                  </span>
                </div>

                <div className="flex flex-col padding-top-25">
                  {props.schedule?.comments ? (
                    <>
                      <span className="text-size-14 font-semibold text-color-highlight-darkest">
                        Importante!
                      </span>
                      <span className="text-size-14 font-normal text-color-highlight-darkest">
                        {props.schedule?.comments}
                      </span>
                    </>
                  ) : null}
                </div>
              </div>
              <div className="flex flex-col padding-right-50 media_leftRow">
                <span className="text-size-14 font-semibold text-color-highlight-darkest">
                  Solicitante
                </span>
                <span className="text-size-14 font-normal text-color-highlight-darkest">
                  {props.schedule?.scheduledBy || props.schedule?.consultant}
                </span>
              </div>
              <div className="flex flex-col padding-right-50 ">
                <span className="text-size-14 font-semibold text-color-highlight-darkest">
                  Status da Manutenção
                </span>
                <span className="text-size-14 font-normal text-color-highlight-darkest">
                  {props.schedule?.maintenanceStatus
                    ? MaintenanceMonitoringStepsEnum[
                        props.schedule
                          ?.maintenanceStatus as keyof typeof MaintenanceMonitoringStepsEnum
                      ]
                    : "Status desconhecido"}
                </span>
              </div>
              <div className="flex flex-col padding-right-50 ">
                <span className="text-size-14 font-normal text-color-highlight-darkest">
                  <div className="flex flex-col padding-right-50">
                    <span className="text-size-14 font-semibold text-color-highlight-darkest">
                      Criticidade
                    </span>
                    <span className="text-size-14 font-normal text-color-highlight-darkest">
                      {props.ticket?.criticality !== undefined && (
                        <>
                          <span
                            className={`padding-right-5 rioglyph rioglyph-sphere ${
                              getCriticalityInfo(props.ticket.criticality)
                                .className
                            }`}
                          />
                          {getCriticalityInfo(props.ticket.criticality).label}
                        </>
                      )}
                    </span>
                  </div>
                </span>
              </div>
            </div>
          ) : null}
          <div
            className={`${
              isMobile() ? "!w-full" : "w-3/12"
            } flex items-center justify-end`}
          >
            <div className="flex gap-6 items-center">
              <img
                src="/assets/images/vehicle-thumb.png"
                alt="Veículo"
                className="w-16 h-16 rounded-md"
              />
              <div className="flex flex-col">
                <span className="text-size-14 font-semibold text-color-highlight-darkest">
                  {props.schedule?.asset?.name}
                </span>
                <span className="text-size-14 font-normal text-text-color-darker">
                  Chassi - {props.schedule?.asset?.chassis}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="display-flex gap-20 margin-top-25 margin-bottom-15">
          <button
            type="button"
            className="btn btn-secondary width-250"
            onClick={() =>
              navigate(
                `/${props.userType}/maintenance-monitoring/monitoring?scheduling-id=${props.schedule?.id}`
              )
            }
          >
            Acompanhar manutenção
          </button>
          {["fleet-manager"].includes(props.userType) ? (
            <button
              type="button"
              className="btn btn-primary width-250"
              disabled={
                props.ticket?.hasReview === true &&
                props.ticket?.status !== "FINISHED"
              }
              onClick={() =>
                navigate(
                  `/${props.userType}/maintenance-monitoring/assessment?scheduling-id=${props.schedule?.id}`
                )
              }
            >
              {props.ticket?.hasReview
                ? "Avaliação Concluída"
                : "Avaliar Manutenção"}
            </button>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default MaintenanceMonitoringCard;

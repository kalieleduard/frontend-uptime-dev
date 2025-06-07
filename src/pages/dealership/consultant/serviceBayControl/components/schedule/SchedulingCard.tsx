import {
  MaintenanceMonitoringStatusEnum,
  MaintenanceMonitoringStepsEnum,
} from "../../../../../../enums/maintenanceMonitoring";
import { ServiceBaySchedule } from "../../../../../../models/serviceBay";

import "./styles.css";

interface ISchedulingCardProps {
  serviceBaySchedule: ServiceBaySchedule;
  handleScheduling: (scheduling: ServiceBaySchedule) => void;
}

const SchedulingCard = (props: ISchedulingCardProps) => {
  return (
    <div className="padding-x-3 height-100pct">
      <div
        className={`container width-100pct height-100pct rounded border-2 display-flex align-items-center cursor-pointer border-color-highlight bg-highlight-lightest`}
        onClick={() => props.handleScheduling(props.serviceBaySchedule)}
      >
        <div className="text-size-10 width-100pct">
          <div className={`text-bold padding-bottom-5 text-capitalize truncate text-color-highlight-dark}`}>
            {props.serviceBaySchedule.occurrence?.vehicleModel || props.serviceBaySchedule.occurrence?.vehicleName || ''}
          </div>
          <div className="display-grid grid-cols-2-1fr-max-content truncate">
            <div className="truncate">
              {
                props.serviceBaySchedule.startDate?.toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                })
              }{' '}
              {
                props.serviceBaySchedule.startDate?.toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })
              }
              {' - '}
              {
                props.serviceBaySchedule.endDate?.toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                })
              }{' '}
              { 
                props.serviceBaySchedule.endDate?.toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulingCard;

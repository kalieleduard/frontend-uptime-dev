import { Occurrence } from "../../../../../../../../models/occurrence";

interface IActivationCardProps {
  occurrence?: Occurrence | null;
  hasMenu?: boolean;
}

const AssistanceActivationCard = (props: IActivationCardProps) => {
  return (
    <>
      <div>Dados do acionamento</div>
      <div className="border rounded-xl p-4 bg-white mt-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-gray-700 mr-[74px]">
              <div className="px-3 py-3 rounded-lg border border-gray-200 mr-4">
                <span className="rioglyph rioglyph-clipboard text-size-20 text-color-dark"></span>
              </div>
              <div className="text-medium">
                <div>Socorro mecânico</div>
                <div>
                  {props.occurrence?.activation?.expectedStartDate?.toLocaleDateString(
                    "pt-BR",
                    { day: "2-digit", month: "long", year: "numeric" }
                  )}
                </div>
              </div>
            </span>
            {props.occurrence?.activation?.expectedStartDate && (
              <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
                <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                  <span className="rioglyph rioglyph-time-alt text-size-18"></span>
                </div>
                <span className="text-medium">
                  {props.occurrence?.activation?.expectedStartDate?.toLocaleTimeString(
                    "pt-BR",
                    { hour: "2-digit", minute: "2-digit" }
                  )}{" "}
                  -{" "}
                  {props.occurrence?.activation?.expectedEndDate?.toLocaleTimeString(
                    "pt-BR",
                    { hour: "2-digit", minute: "2-digit" }
                  )}
                </span>
              </span>
            )}

            <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
              <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                <span className="rioglyph rioglyph-workshop text-size-18"></span>
              </div>
              <span className="text-medium">
                {props.occurrence?.activation?.dealership?.name}
              </span>
            </span>

            <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
              <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                <span className="rioglyph rioglyph-pin text-size-18"></span>
              </div>
              <span className="text-medium">
                {props.occurrence?.activation?.dealership?.city},{" "}
                {props.occurrence?.activation?.dealership?.state}
              </span>
            </span>

            {props.hasMenu !== false ? (
              <span className="flex items-center gap-1 bg-highlight-lightest px-3 py-2 rounded text-gray-700 border-2 border-color-highlight-lighter mr-4">
                <div className="px-2 py-1 rounded-lg border border-gray-200 mr-2 bg-white">
                  <span className="rioglyph rioglyph-time-alt text-size-18"></span>
                </div>
                <span className="text-decoration-underline text-medium">
                  Ver log
                </span>
              </span>
            ) : null}
          </div>

          {props.occurrence?.activation?.status && (
            <span className="bg-highlight-lightest px-3 py-1 rounded-full text-sm text-color-info border border-color-info ml-auto truncate">
              {props.occurrence?.activation?.status}
            </span>
          )}

          {/* {props.hasMenu !== false ? (
            <Menu assistance={props.occurrence} />
          ) : null} */}
        </div>

        <div className="border-t my-3"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <img
            src="/assets/images/vehicle-thumb.png"
            alt="Veículo"
            className="w-16 h-16 rounded-md mr-4"
          />

          <div className="mr-8">
            <p className="text-gray-800 font-semibold">
              {props.occurrence?.vehicleName || props.occurrence?.vehicleModel}{" "}
              | Placa:{" "}
              <span className="font-bold">
                {props.occurrence?.vehicleLicensePlate}
              </span>
            </p>
            <p className="text-gray-500">
              Chassi - {props.occurrence?.vehicleChassis}
            </p>
          </div>

          <div>
            <p>
              <strong>Localização do veículo</strong>
            </p>
            <p className="text-gray-600">
              {props.occurrence?.activation?.vehicleLocation?.street}{" "}
              {props.occurrence?.activation?.vehicleLocation?.neighbourhood},{" "}
              {props.occurrence?.activation?.vehicleLocation?.city},{" "}
              {props.occurrence?.activation?.vehicleLocation?.state}
            </p>
          </div>

          <div className="ml-auto mr-16">
            <p>
              <strong>Motorista</strong>
            </p>
            <p className="text-gray-600">{props.occurrence?.driverName}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AssistanceActivationCard;

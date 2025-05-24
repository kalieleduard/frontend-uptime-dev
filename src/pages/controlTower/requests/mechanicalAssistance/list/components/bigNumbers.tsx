import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";

export const BigNumbers = () => {
  return (
    <div className="overflow-x-auto w-full margin-bottom-50 margin-top-30">
      <div className={`flex gap-25 ${isMobile() ? "flex-wrap" : "justify-center"}`}>
        {[
          {
            title: "AGUARDANDO CONFIRMAÇÃO",
            value: 1,
            color: "danger",
            disabled: false,
            isLoading: false,
          },
          {
            title: "NOVO HORÁRIO PROPOSTO",
            value: 1,
            color: "warning",
            disabled: false,
            isLoading: false,
          },
          {
            title: "NOVA ATRIBUIÇÃO NECESSÁRIA",
            value: 1,
            color: "highlight",
            disabled: false,
            isLoading: false,
          },
        ].map((bigNumber, index) =>
          bigNumber.isLoading ? (
            <div
              key={index}
              className={`flex items-center shadow-smooth rounded bg-white justify-center h-[120px] ${isMobile() ? "w-full" : "w-[33%]"}`}
            >
              <div
                className={`padding-left-15  flex flex-col animate-pulse border-color`}
              >
                <div className="grid grid-cols-3">
                  <div className="col-span-2">
                    <div className="w-3/4 h-8 bg-gray-300 mb-2 rounded"></div>
                    <div className="w-1/2 h-8 bg-gray-300 rounded"></div>
                  </div>
                  <div className="w-3/4 h-16 bg-gray-300 mb-2 rounded"></div>
                </div>
              </div>
            </div>
          ) : (
            <div
              key={index}
              className={`flex items-center shadow-smooth rounded bg-white justify-center h-[120px] ${isMobile() ? "w-full" : "w-[33%]"}`}
            >
              <div
                className={`border-color-${bigNumber.color} ${
                  bigNumber.disabled ? "border-l-8" : "border-l-4"
                } text-size-h5 padding-left-25 text-color-dark flex items-center justify-between w-full`}
              >
                <div
                  className={`border-color text-size-h5 padding-left-25 text-color-dark flex items-center`}
                >
                  {bigNumber.title}
                </div>
                <div className="text-size-h2 text-bold padding-right-25 text-color-highlight flex items-center">
                  {bigNumber.value}
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

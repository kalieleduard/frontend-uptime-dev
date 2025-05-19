export const VehicleCard = () => {
  const vehicleData: {
    model: string;
    urgency: string;
    urgencyColor: keyof typeof urgencyColorMap;
    plate: string;
    chassi: string;
    km: string;
    time: string;
    estimatedTime: string;
    totalTime: string;
  }[] = [
    {
      model: "Meteor VW29.530",
      urgency: "Muito urgente",
      urgencyColor: "orange",
      plate: "QWR6F85",
      chassi: "9536H8342MR031321",
      km: "224.120 KM",
      time: "147:26:59",
      estimatedTime: "24:00h",
      totalTime: "24:00h",
    },
    {
      model: "Meteor VW29.530",
      urgency: "Emergência",
      urgencyColor: "red",
      plate: "QWR6F85",
      chassi: "9536H8342MR031321",
      km: "224.120 KM",
      time: "147:26:59",
      estimatedTime: "24:00h",
      totalTime: "24:00h",
    },
    {
      model: "Meteor VW29.530",
      urgency: "Pouco urgente",
      urgencyColor: "green",
      plate: "QWR6F85",
      chassi: "9536H8342MR031321",
      km: "224.120 KM",
      time: "147:26:59",
      estimatedTime: "24:00h",
      totalTime: "24:00h",
    },
    {
      model: "Meteor VW29.530",
      urgency: "Muito urgente",
      urgencyColor: "orange",
      plate: "QWR6F85",
      chassi: "9536H8342MR031321",
      km: "224.120 KM",
      time: "147:26:59",
      estimatedTime: "24:00h",
      totalTime: "24:00h",
    },
    {
      model: "Meteor VW29.530",
      urgency: "Muito urgente",
      urgencyColor: "orange",
      plate: "QWR6F85",
      chassi: "9536H8342MR031321",
      km: "224.120 KM",
      time: "147:26:59",
      estimatedTime: "24:00h",
      totalTime: "24:00h",
    },
    {
      model: "Meteor VW29.530",
      urgency: "Muito urgente",
      urgencyColor: "orange",
      plate: "QWR6F85",
      chassi: "9536H8342MR031321",
      km: "224.120 KM",
      time: "147:26:59",
      estimatedTime: "24:00h",
      totalTime: "24:00h",
    },
  ];

  const urgencyColorMap = {
    red: "bg-red-500",
    orange: "bg-orange-400",
    green: "bg-green-500",
  };

  return (
    <div className="w-[300px]">
      {vehicleData.map((vehicle, index) => (
        <div
          className="p-[10px]"
          style={{
            backgroundColor: "#C7D1D9",
            borderBottom: "16px solid #FFFFFF",
          }}
        >
          <div
            key={index}
            className="border border-black rounded-lg p-4 bg-white"
          >
            <div className="flex items-center justify-between pb-2">
              <div className="flex items-center space-x-2">
                <span className="rioglyph rioglyph-truck-baseline text-[20px]" />
                <span className="font-semibold text-[14px]">
                  {vehicle.model}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span
                  className={`w-3 h-3 rounded-full ${
                    urgencyColorMap[vehicle.urgencyColor]
                  }`}
                ></span>
                <span className="text-gray-500 text-[14px] pl-1">
                  {vehicle.urgency}
                </span>
              </div>
            </div>

            <hr />

            {/* Dados principais */}
            <div className="py-2 space-y-2 text-[14px]">
              <div className="flex justify-between text-gray-700">
                <span>{vehicle.chassi}</span>
                <span>{vehicle.plate}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>{vehicle.km}</span>
                <span>{vehicle.time}</span>
              </div>

              <div className="flex justify-between items-center">
                <span>Tempo estimado:</span>
                <div className="flex items-center space-x-1">
                  <span className="rioglyph rioglyph-time-alt" />
                  <span>{vehicle.estimatedTime}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Tempo total:</span>
                <div className="flex items-center space-x-1 font-bold">
                  <span className="rioglyph rioglyph-time-alt" />
                  <span>{vehicle.totalTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

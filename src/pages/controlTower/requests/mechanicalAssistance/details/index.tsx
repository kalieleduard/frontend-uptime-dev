import { useEffect, useState } from "react";
import Page from "../../../Page";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";
import { useParams } from "react-router-dom";
import { fetchMechanicalAssistance } from "../../../../../api/fetchMechanicalAssistance";
import { Loading } from "../../../../../utils/loading";
import { fetchMaintenance } from "../../../../../api/fetchMaintenance";

const Details = () => {
  const [loading, setLoading] = useState(false);
  const [assistance, setAssistance] = useState<MechanicalAssistance>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await fetchMechanicalAssistance(id!);
      if (!data) history.back();

      const [assetsFetched] = await fetchMaintenance({ ids: [data?.assetId!] });
      if (!assetsFetched.length) history.back();
      const asset = assetsFetched[0];

      setAssistance({
        ...data!,
        vehicle: {
          ...data!.vehicle!,
          name: asset.name,
          lat: asset.geoLocation?.lat,
          lng: asset.geoLocation?.lng,
        }
      });
      setLoading(false);
    }

    if (id) fetchData();
  }, []);

  return (
    <Page>
      {loading ?
        <Loading label="Carregando detalhes da solicitação..." /> :
        <div className="assistance-page resume-section p-10">
          <h2 className="text-size-h2 text-center text-color-black font-semibold padding-top-20 padding-bottom-20">
            Detalhes da solicitação
          </h2>
          <div className="resume-container">
            <h5 className="text-size-20 text-color-black font-bold margin-bottom-20 text-color-gray">
              AGD 001574
            </h5>

            <div className="row">
              <div className="col-4">
                <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                  Motorista
                </label>
                <div className="summary-field">
                  <div className="truncate">
                    {assistance?.driver?.name}
                  </div>
                </div>
              </div>
              <div className="col-2">
                <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                  CNH
                </label>
                <div className="summary-field">
                  <div className="truncate">
                    {assistance?.driver?.cnh}
                  </div>
                </div>
              </div>
              <div className="col-3">
                <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                  Telefone
                </label>
                <div className="summary-field">
                  <div className="truncate">
                    {assistance?.driver?.phone}
                  </div>
                </div>
              </div>
              <div className="col-3">
                <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                  E-mail
                </label>
                <div className="summary-field">
                  <div className="truncate">
                    {assistance?.driver?.email}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-lighter my-[32px] vehicle-detais">
              <div className="flex items-start gap-4">
                <img
                  src="/assets/images/vehicle-thumb.png"
                  alt="Vehicle"
                  className="w-20 h-20 rounded"
                />

                <div className="flex-1 padding-left-10">
                  <p className="text-color-black text-size-16 font-medium m-0">
                    {assistance?.vehicle?.name} | Placa:{" "}
                    {assistance?.vehicle?.vehiclePlate}
                  </p>
                  <p className="text-color-status-resting text-size-14 m-0">
                    Chassi - {assistance?.chassis}
                    <br />
                    Odômetro: {assistance?.vehicle?.odometer?.toLocaleString('pt-Br')} km
                    | Horímetro:{" "}
                    {assistance?.vehicle?.hourMeter?.toLocaleString('pt-Br')}
                  </p>
                </div>

                {(assistance?.vehicle?.plans?.length ?? 0) >
                  0 && (
                    <div className="flex gap-6 margin-bottom-20">
                      <span className="px-2 py-1 green-tag">RIO</span>
                      <span className="px-2 py-1 green-tag">Em Garantia</span>
                    </div>
                  )}
              </div>
            </div>

            <div className="mb-[32px]">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Tipo de agendamento
              </label>
              <div className="summary-field">
                SOS | Socorro mecânico
              </div>
            </div>

            <div className="mb-[32px]">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Local do veículo
              </label>
              <div className="summary-field">
                <div className="my-2">Data inicial: {assistance?.activation?.expectedStartDate?.toLocaleDateString('pt-Br')} | Data final: {assistance?.activation?.expectedEndDate?.toLocaleDateString('pt-Br')}</div>

                <div className="my-2">Hora inicial: {assistance?.activation?.expectedStartDate?.toLocaleTimeString('pt-Br', { hour: '2-digit', minute: '2-digit' })} | Hora final: {assistance?.activation?.expectedEndDate?.toLocaleTimeString('pt-Br', { hour: '2-digit', minute: '2-digit' })}</div>

                <div className="my-2">Local do veículo: {assistance?.activation?.vehicleLocation?.street} {assistance?.activation?.vehicleLocation?.neighbourhood}, {assistance?.activation?.vehicleLocation?.city}, {assistance?.activation?.vehicleLocation?.state}</div>

                <div className="my-2">Latitude: {assistance?.vehicle?.lat} | Latitude: {assistance?.vehicle?.lng}</div>
              </div>
            </div>

            <div className="mb-[32px]">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Descreva o acidente/problema ocorrido
              </label>
              <div className="summary-field">
                {assistance?.occurrence?.customerRequest}
              </div>
            </div>

            <div className="mb-[32px]">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Peças a serem substituídas
              </label>
              <div className="summary-field">
                {assistance?.occurrence?.partsCode}
              </div>
            </div>

            <div className="mb-[32px]">
              <label className="block text-sm text-size-20 text-color-black font-bold margin-bottom-10">
                Concessionária
              </label>
              <div className="summary-field">
                <div className="my-2 text-bold">{assistance?.activation?.dealership?.name}</div>
                <div className="my-2">
                  {[assistance?.activation?.dealership?.address, assistance?.activation?.dealership?.neighborhood].filter(e => e).join(', ')} {' '}
                  {assistance?.activation?.dealership?.city} - {assistance?.activation?.dealership?.state}
                </div>
              </div>
            </div>

            <div className="flex justify-between navigation-buttons step-4">
              <button className="back-btn" onClick={() => history.back()}>
                Voltar
              </button>
            </div>
          </div>
        </div>}
    </Page>
  );
};

export default Details;

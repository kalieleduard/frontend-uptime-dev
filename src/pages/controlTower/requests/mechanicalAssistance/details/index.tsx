import { useEffect, useState } from "react";
import Page from "../../../Page";
import { MechanicalAssistance } from "../../../../../models/mechanicalAssistance";
import { useParams } from "react-router-dom";
import { fetchMechanicalAssistance } from "../../../../../api/fetchMechanicalAssistance";
import { Loading } from "../../../../../utils/loading";
import { fetchMaintenance } from "../../../../../api/fetchMaintenance";
import AssistanceActivationCard from "../assistance/components/assistanceActivationCard";
import Refund from "../assistance/components/refundTable";
import { getAddressByGeoLocation } from "../../../../../services/assetService";

const Details = () => {
  const [loading, setLoading] = useState(false);
  const [assistance, setAssistance] = useState<MechanicalAssistance>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await fetchMechanicalAssistance(id!);
      if (!data) history.back();

      const [assetsFetched] = await fetchMaintenance([{ id: data?.asset?.id!, identification: data?.asset?.chassis!, name: data?.asset?.name! }]);
      if (!assetsFetched.length) history.back();
      const asset = assetsFetched[0];

      if(data?.activation && !data.activation.vehicleLocation?.city) {
        const address = await getAddressByGeoLocation(data.activation.vehicleLocation?.latitude, data.activation.vehicleLocation?.longitude);
        data.activation.vehicleLocation = {
          ...data.activation.vehicleLocation,
          ...address,
          street: address.address,
        }
      }

      setAssistance({
        ...data!,
        asset: {
          ...data!.asset!,
          name: asset.name,
          geoLocation: {
            lat: asset.geoLocation?.lat ?? 0,
            lng: asset.geoLocation?.lng ?? 0,
          },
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
                    {assistance?.driver?.license}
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
                    {assistance?.asset?.name || assistance?.asset?.model} | Placa: {assistance?.asset?.licensePlate}
                  </p>
                  <p className="text-color-status-resting text-size-14 m-0">
                    Chassi - {assistance?.asset?.chassis}
                    <br />
                    Odômetro: {assistance?.asset?.odometer?.toLocaleString('pt-Br')} km
                    | Horímetro:{" "}
                    {assistance?.asset?.hourmeter?.toLocaleString('pt-Br')}
                  </p>
                </div>

                {(assistance?.asset?.plans?.length ?? 0) >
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

                <div className="my-2">Latitude: {assistance?.asset?.geoLocation?.lat} | Latitude: {assistance?.asset?.geoLocation?.lng}</div>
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

            {assistance?.activation && <div>
              <div className="text-size-h3 text-color-black font-semibold pt-20">
                Acionamento
              </div>
              <div className="border rounded padding-15 margin-top-20 assistance-page__fieldset">
                <AssistanceActivationCard
                  assistance={assistance}
                  hasMenu={false}
                />
              </div>
            </div>}

            {assistance?.activation?.refund && <div className="refund">
              <div className="text-size-h3 text-color-black font-semibold pt-20">
                Reembolso
              </div>
              <Refund
                viewType={"TABLE"} 
                refund={
                  {
                    ...assistance?.activation?.refund,
                    city: assistance?.activation?.vehicleLocation?.city,
                    state: assistance?.activation?.vehicleLocation?.state,
                  }
                } 
              />
            </div>}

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


import { Asset } from "../../../models/asset";
import { Scheduling } from "../../../models/schedule";
import { Checkbox, SimpleTooltip } from "@rio-cloud/rio-uikit";

interface IPeriodicReviewsPdfProps {
    asset: Asset | null;
    scheduleWasSigned: (scheduleId: string) => boolean;
    order: string;
}

const PeriodicReviewsPdf = ({ asset, scheduleWasSigned, order }: IPeriodicReviewsPdfProps) => {
    return (
        <div className="revision-content px-20 max-w-[85%] mx-auto" style={{ top: "-10px" }} id="periodic-reviews-pdf">
            <h3 className="flex gap-6 margin-bottom-10 text-size-20">
                <span className="rioglyph rioglyph-book text-size-20"></span>
                Manutenções e Revisões
            </h3>

            <div className="flex justify-between items-center">
                <span className="text-size-14">
                    Revisões por ordem
                </span>
                <img src="/assets/images/rio-icon.svg" alt="Rio icon" />
            </div>

            <div className="grid grid-cols-2 gap-6 scrollable mt-2">
                {[
                    ...(asset?.schedulings?.previous ?? []),
                    ...(asset?.schedulings?.next ?? []),
                ]
                    ?.sort((a, b) =>
                        order === "up"
                            ? (b.odometer ?? 0) - (a.odometer ?? 0)
                            : (a.odometer ?? 0) - (b.odometer ?? 0)
                    )
                    .map((scheduleCheckup: Scheduling, index: number) => <Card scheduling={scheduleCheckup} isSigned={scheduleWasSigned(scheduleCheckup.id)} finished={scheduleCheckup.isFinished} index={index} />)}
            </div>
        </div>
    );
};

interface ICardProps {
    scheduling: Scheduling;
    isSigned?: boolean;
    finished?: boolean;
    index: number;
}
const Card = ({ scheduling, isSigned, finished, index }: ICardProps) => {
    return (
        <div className={`border rounded-lg revision-card ${(index % 4 === 0 || (index - 1) % 4 === 0) && index !== 0 && index !== 1 ? 'page-break' : ''}`}>
            <div className={`flex justify-between items-center mb-2 p-2 px-4 border-color-light border-b`}>
                <SimpleTooltip
                    placement="top"
                    textAlignment="left"
                    content={scheduling.checkup?.name}
                >
                    <p className="p-0 m-0 revision-card__title truncate text-size-12">
                        {scheduling.checkup?.name}
                    </p>
                </SimpleTooltip>
                <span className={`rioglyph rioglyph-eye-option ${scheduling.checkup?.services?.length ? 'cursor-pointer text-color-primary' : 'cursor-not-allowed'}`} />
            </div>

            <>
                <div className={`flex justify-between gap-3 px-4 border-color-light border-b`}>
                    <div className="form-group w-full">
                        <label>OS nº:</label>
                        <input
                            type="text"
                            readOnly
                            value={scheduling.isFinished ? scheduling?.os : ''}
                            className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700 input-sm"
                        />
                    </div>
                    <div
                        className={`form-group w-full`}
                    >
                        <label>Data:</label>
                        <input
                            type="text"
                            readOnly
                            value={scheduling.isFinished ? scheduling.date?.toLocaleDateString("pt-BR") : ''}
                            className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700 input-sm"
                        />
                    </div>
                </div>

                <div className="form-group flex flex-wrap justify-between px-4 field-section border-color-light border-b">
                    <label className="block w-full text-size-12 text-color-dark">
                        Horímetro:
                        <input
                            type="text"
                            readOnly
                            value={scheduling.isFinished ? scheduling.hourmeter?.toLocaleString("pt-Br") : ''}
                            className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700"
                        />
                    </label>
                    <label className="block w-full text-size-12 text-color-dark">
                        Km:
                        <input
                            type="text"
                            readOnly
                            value={scheduling.isFinished ? scheduling.odometer?.toLocaleString("pt-Br") : ''}
                            className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700"
                        />
                    </label>
                </div>

                <div className="form-group flex flex-wrap justify-between px-4 field-section border-color-light border-b">
                    <label className="block w-full text-size-12 text-color-dark">
                        Concessionária:
                        <input
                            type="text"
                            readOnly
                            value={scheduling.isFinished ? scheduling.dealership?.name : ''}
                            className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700"
                        />
                    </label>
                    <label className="block w-full text-size-12 text-color-dark">
                        Consultor:
                        <input
                            type="text"
                            readOnly
                            value={scheduling.isFinished ? scheduling.consultant : ''}
                            className="form-control mt-1 p-2 border border-gray-300 rounded-md text-gray-700"
                        />
                    </label>
                </div>

                <div className="form-group flex flex-wrap pl-2 field-section border-color-light border-b">
                    {[
                        {
                            label: 'Assentamento',
                            value: 'Assentamento'
                        },
                        {
                            label: 'L',
                            value: 'L'
                        },
                        {
                            label: 'MP1',
                            value: 'MP1'
                        },
                        {
                            label: 'MP2',
                            value: 'MP2'
                        },
                    ].map((item) => <Checkbox key={item.value} className="text-left mr-4 mb-2" checked={scheduling.checkup?.name === item.value}>
                        <span className="text-size-10 text-color-dark">{item.label}</span>
                    </Checkbox>)}
                </div>

                <div className="flex items-center font-semibold text-color-primary text-teal-600 footer-card p-2">
                    {
                        finished && !isSigned ?
                            <div className={`text-size-14 flex items-center gap-8 justify-between w-full`}>
                                <span>Realizado</span>
                                <img src="/assets/images/check-icon.svg" alt="Check icon" />
                            </div>
                            :
                            isSigned ?
                                <div className={`text-size-14 flex items-center gap-8 justify-between w-full`}>
                                    <span>Autenticado <br /> via Blockchain</span>
                                    <img src="/assets/images/blockchain-enabled.svg" alt="Enabled Blockchain icon" />
                                </div>
                                :
                                <div className={`text-size-14 flex items-center gap-8 justify-between w-full text-color-gray`}>
                                    <span>Aguardando <br /> autenticação</span>
                                    <img src="/assets/images/blockchain-disabled.svg" alt="Disabled Blockchain icon" />
                                </div>
                    }
                </div>
            </>
        </div>
    );
};

export default PeriodicReviewsPdf;

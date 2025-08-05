import { useState, useEffect, useRef } from "react";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import Select from "@rio-cloud/rio-uikit/Select";
import DatePicker from "@rio-cloud/rio-uikit/DatePicker";
import SearchAutocomplete from "../../form/searchAutocomplete";
import { Dealership } from "../../../models/dealership";
import { fetchDealerships } from "../../../api/fetchDealerships";
import { Multiselect } from "@rio-cloud/rio-uikit";

interface IFilterRowProps {
    searchByChassis: (searchTerm: string) => void;
    setCriticalityFilter: (criticality: string) => void;
    setStartDateFilter: ({ startDate, endDate }: { startDate?: string | undefined, endDate?: string | undefined }) => void;
    setUpdateDateFilter: ({ startDate, endDate }: { startDate?: string | undefined, endDate?: string | undefined }) => void;
    setTypeFilter: (type: string[]) => void;
    typeFilter: string[];
    setFinishedFilter: (finished: boolean) => void;
    setDealershipFilter: (dealership: string) => void;
}

const FilterRow = (props: IFilterRowProps) => {

    const [chassis, setChassis] = useState<string | undefined>(undefined);
    const [startDate, setStartDate] = useState<string | undefined>(undefined);
    const [endDate, setEndDate] = useState<string | undefined>(undefined);
    const [updateStartDate, setUpdateStartDate] = useState<string | undefined>(undefined);
    const [updateEndDate, setUpdateEndDate] = useState<string | undefined>(undefined);
    const [finished, setFinished] = useState<boolean>(false);
    const [typeMaxWidth, setTypeMaxWidth] = useState<string>('100%');
    const typeContainerRef = useRef<HTMLDivElement>(null);

    // This is a hack to make the type filter width equal to the criticality filter width
    useEffect(() => {
        const updateMaxWidth = () => {
            const criticalityElement = document.getElementById('criticality-filter');
            if (criticalityElement && typeContainerRef.current) {
                const criticalityWidth = criticalityElement.offsetWidth;
                setTypeMaxWidth(`${criticalityWidth}px`);
            }
        };
        updateMaxWidth();
        window.addEventListener('resize', updateMaxWidth);
        return () => window.removeEventListener('resize', updateMaxWidth);
    }, []);

    return (
        <div className={`flex items-center w-full ${isMobile() ? "flex-wrap mt-4" : ""}`}>
            <div className={`flex gap-6 items-center ${isMobile() ? "w-full" : "w-3/5"}`}>
                <div className={`form-group w-full ${chassis?.length && chassis?.length !== 17 ? "has-feedback has-error" : ""}`}>
                    <label htmlFor="search">&nbsp;</label>
                    <div className="input-group">
                        <span className="input-group-addon">
                            <span className="rioglyph rioglyph-search" />
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Busque"
                            id="search"
                            onChange={(e) => {
                                setChassis(e.target.value);
                                if (e.target.value.length !== 17 && e.target.value.length !== 0) return;
                                props.searchByChassis(e.target.value);
                            }}
                            maxLength={17}
                        />
                    </div>
                </div>

                <div className="form-group w-full" id="criticality-filter">
                    <label htmlFor="criticality" className="truncate">Criticidade</label>
                    <Select
                        id="criticality"
                        options={[
                            { id: "undefined", label: "Todas" },
                            { id: "1", label: "Não urgente" },
                            { id: "2", label: "Pouco urgente" },
                            { id: "3", label: "Urgente" },
                            { id: "4", label: "Muito urgente" },
                            { id: "5", label: "Emergência" },
                        ]}
                        value={["undefined"]}
                        onChange={(e) => {
                            props.setCriticalityFilter(e?.id ?? "undefined");
                        }}
                    />
                </div>

                <div className="form-group w-full" ref={typeContainerRef}>
                    <div className="w-full">
                        <label htmlFor="type" className="truncate">Tipo</label>
                        <div className="w-full" style={{ width: '100%', maxWidth: typeMaxWidth }}>
                            <Multiselect
                                id="type"
                                // placeholder="Selecione os tipos"
                                options={[
                                    { id: "PREVENTIVE", label: "Preventiva" },
                                    { id: "CORRECTIVE", label: "Corretiva" },
                                    { id: "ASSISTANCE", label: "Socorro mecânico" },
                                    { id: "WINCH", label: "Guincho" },
                                    { id: "IN_DEALERSHIP", label: "Na concessionária" },
                                ]}
                                value={props.typeFilter}
                                onChange={(e) => props.setTypeFilter(e ? e.filter((item: any) => item !== 'undefined') : [])}
                            />
                        </div>
                    </div>
                </div>

                <div className="form-group w-full">
                    <label htmlFor="finished" className="truncate">Status</label>
                    <Select
                        id="finished"
                        options={[{ id: "false", label: "Em aberto" }, { id: "true", label: "Concluídos" }]}
                        value={[finished ? "true" : "false"]}
                        onChange={(e) => {
                            setFinished(e?.id === "true");
                            props.setFinishedFilter(e?.id === "true");
                        }}
                    />
                </div>

                <div className="form-group w-full" id="dealership-filter">
                    <label htmlFor="finished" className="truncate">Concessionária</label>
                    <SearchAutocomplete
                        id="dealershipId"
                        placeholder="Buscar concessionária pelo nome ou DN..."
                        fetchOptions={async (searchTerm: string) => await fetchDealerships(searchTerm, searchTerm)}
                        optionLabel={{
                            id: "DN",
                            name: "Nome"
                        }}
                        onSelectedOption={(dealership: Dealership) => props.setDealershipFilter(dealership.id)}
                        overlay
                        overlayClassName="!w-[15%]"
                        onClear={() => props.setDealershipFilter('')}
                        valueRenderer={(option: Dealership) => `${option.name}${option.city ? `, ${option.city}` : ''}${option.state ? `-${option.state}` : ''}, DN: ${option.id}`}
                        optionRenderer={(option: Dealership) => {
                            return (
                                <div className="truncate">
                                    {option.name}{option.city && `, ${option.city}`}{option.state && `-${option.state}`}, DN: {option.id}
                                </div>
                            )
                        }}
                    />
                </div>
            </div>

            {!isMobile() ? <div className="border border-left-only border-width-2 mx-5 h-6 text-center mt-4" /> : null}

            <div className={`flex gap-6 items-center ${isMobile() ? "w-full" : "w-1/5"}`}>
                <div className={`form-group w-1/2 ${isMobile() ? "" : "mt-5"} ${!startDate && endDate ? "has-feedback has-error" : ""}`}>
                    <label htmlFor="openDateStart" className="truncate">Data de abertura</label>
                    <DatePicker
                        id="openDateStart"
                        onChange={(e: any) => {
                            if (typeof e === 'string' && e.length) return;

                            if (typeof e === 'string') {
                                setStartDate(undefined);
                                props.setStartDateFilter({
                                    startDate: undefined,
                                    endDate
                                });
                                return;
                            }
                            setStartDate(e?.toISOString('YYYY-MM-DD')?.split('T')[0]);
                            props.setStartDateFilter({
                                startDate: e?.toISOString('YYYY-MM-DD')?.split('T')[0],
                                endDate
                            })
                        }}
                        locale="pt-BR"
                        dateFormat="DD-MM-YYYY"
                        timeFormat={false}
                        mandatory={false}
                        clearableInput={true}
                    />
                </div>

                <div className={`form-group w-1/2 ${isMobile() ? "" : "mt-5"} ${startDate && !endDate ? "has-feedback has-error" : ""}`}>
                    <label htmlFor="openDateEnd" className="truncate">Até</label>
                    <DatePicker
                        id="openDateEnd"
                        onChange={(e: any) => {
                            if (typeof e === 'string' && e.length) return;

                            if (typeof e === 'string') {
                                setEndDate(undefined);
                                props.setStartDateFilter({
                                    startDate,
                                    endDate: undefined
                                });
                                return;
                            }
                            setEndDate(e?.toISOString('YYYY-MM-DD')?.split('T')[0]);
                            props.setStartDateFilter({
                                startDate,
                                endDate: e?.toISOString('YYYY-MM-DD')?.split('T')[0]
                            })
                        }}
                        locale="pt-BR"
                        dateFormat="DD-MM-YYYY"
                        timeFormat={false}
                        mandatory={false}
                        clearableInput={true}
                    />
                </div>
            </div>

            {!isMobile() ? <div className="border border-left-only border-width-2 mx-5 h-6 text-center mt-4" /> : null}

            <div className={`flex gap-6 items-center ${isMobile() ? "w-full" : "w-1/5"}`}>
                <div className={`form-group w-1/2 ${isMobile() ? "" : "mt-5"} ${!updateStartDate && updateEndDate ? "has-feedback has-error" : ""}`}>
                    <label htmlFor="updatedDateStart" className="truncate">Data de atualização</label>
                    <DatePicker
                        id="updateDateStart"
                        onChange={(e: any) => {
                            if (typeof e === 'string' && e.length) return;

                            if (typeof e === 'string') {
                                setUpdateStartDate(undefined);
                                props.setUpdateDateFilter({
                                    startDate: undefined,
                                    endDate: updateEndDate
                                });
                                return;
                            }
                            setUpdateStartDate(e?.toISOString('YYYY-MM-DD')?.split('T')[0]);
                            props.setUpdateDateFilter({
                                startDate: e?.toISOString('YYYY-MM-DD')?.split('T')[0],
                                endDate: updateEndDate
                            })
                        }}
                        locale="pt-BR"
                        dateFormat="DD-MM-YYYY"
                        timeFormat={false}
                        mandatory={false}
                        clearableInput={true}
                    />
                </div>

                <div className={`form-group w-1/2 ${isMobile() ? "" : "mt-5"} ${updateStartDate && !updateEndDate ? "has-feedback has-error" : ""}`}>
                    <label htmlFor="updateDateEnd" className="truncate">Até</label>
                    <DatePicker
                        id="updateDateEnd"
                        onChange={(e: any) => {
                            if (typeof e === 'string' && e.length) return;

                            if (typeof e === 'string') {
                                setUpdateEndDate(undefined);
                                props.setUpdateDateFilter({
                                    startDate: updateStartDate,
                                    endDate: undefined
                                });
                                return;
                            }
                            setUpdateEndDate(e?.toISOString('YYYY-MM-DD')?.split('T')[0]);
                            props.setUpdateDateFilter({
                                startDate: updateStartDate,
                                endDate: e?.toISOString('YYYY-MM-DD')?.split('T')[0]
                            })
                        }}
                        locale="pt-BR"
                        dateFormat="DD-MM-YYYY"
                        timeFormat={false}
                        mandatory={false}
                        clearableInput={true}
                    />
                </div>
            </div>

            {!isMobile() ? <div className="border border-left-only border-width-2 mx-5 h-6 text-center mt-4" /> : null}
        </div>
    );
};

export default FilterRow;
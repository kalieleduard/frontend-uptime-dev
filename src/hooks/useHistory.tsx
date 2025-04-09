import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { debounce } from "lodash";

import { fetchHistory } from "../api/fetchHistory";

import { HistoryTypeEnum } from "../enums/historyType";

import { Scheduling } from "../models/schedule";
import { Ticket } from "../models/ticket";
import { MechanicalAssistance } from "../models/mechanicalAssistance";
import { userType } from "../components/maintenanceMonitoringCard";
import { diffBetweenDates } from "../utils/dateUtils";

export interface IHistory {
    id: string;
    type: HistoryTypeEnum;
    date: Date;
    data?: Ticket | MechanicalAssistance;
    scheduling?: Scheduling;
}

function useHistory(userType: userType) {
    const navigate = useNavigate();

    const [page, setPage] = useState<number>(1);
    const [sortDirection, setSortDirection] = useState<string>("asc");
    const [queryChassis, setQueryChassis] = useState<string>("");
    const [date, setDate] = useState<moment.Moment | null>(null);
    const [datePickerKey, setDatePickerKey] = useState<number>(0);
    
    const [loading, setLoading] = useState<boolean>(false);
    const [hasMoreDataLoading, setHasMoreDataLoading] = useState<boolean>(true);
    const [hasMoreData, setHasMoreData] = useState<boolean>(true);

    const [history, setHistory] = useState<IHistory[]>([]);

    const [expandedRows, setExpandedRows] = useState<string[]>([]);

    const columns = ['Veículo', 'Chassi', 'Ocorrência', 'Ordem de serviço', 'Valor total', 'Data', 'Solicitante', 'Detalhes']

    useEffect(() => {
        setPage(1);
        setHistory([]);
        getHistory(1, []);
    }, [sortDirection, queryChassis, date]);

    const searchByChassis = useMemo(() => debounce(async (searchTerm: string) => setQueryChassis(searchTerm), 500), []);

    const getHistory = async (localPage?: number, localSchedulings?: IHistory[]) => {
        setHasMoreDataLoading(true);
        const data = await fetchHistory(localPage ?? page, sortDirection, queryChassis, date?.format("YYYY-MM-DD"));

        setHistory([...(localSchedulings ?? history), ...data]);
        setPage(page + 1);
        setHasMoreData(!(data.length < 20));
        setLoading(false);
        setHasMoreDataLoading(false);
    }

    const clearDateFilter = () => {
        setDate(null);
        setDatePickerKey((prevKey) => prevKey + 1);
    }

    const handleToggleRow = (id: string) => {
        if (expandedRows.includes(id)) {
            setExpandedRows(expandedRows.filter(expanded => expanded !== id));
        } else {
            setExpandedRows([...expandedRows, id]);
        }
    };

    const renderTicketTableRow = (ticket: Ticket, scheduling?: Scheduling) => {
        return (
            <>
                <td>
                    <span className="rioglyph rioglyph-truck text-size-16 mr-4 text-color-gray"></span>
                    {ticket.asset?.name}
                </td>
                <td>{ticket.asset?.chassis}</td>
                <td>OCOR02931</td>
                <td>991112</td>
                <td>{scheduling?.totalPrice ?? '-'}</td>
                <td>{ticket.schedulingDate?.toLocaleDateString('pt-Br')}</td>
                <td className="text-bold">
                    <div className="flex">
                        <span className="width-25 mr-6 aspect-ratio-1 bg-light display-flex rounded-circle" />
                        <span>{scheduling?.scheduledBy ?? '-'}</span>
                    </div>
                </td>
                <td>
                    <div>
                        <span className="rioglyph rioglyph-document text-size-16 mr-4 text-color-gray"></span>
                        <span
                            className="text-decoration-underline cursor-pointer"    
                            onClick={() => navigate(`/${userType}/maintenance-monitoring/monitoring?scheduling-id=${ticket.schedulingId}`)}
                        >
                            Detalhes
                        </span>
                    </div>
                </td>
            </>
        )
    }
    
    const renderTicketTableExtendedRow = (ticket: Ticket) => {
        return (
            <tr className='extendedRow' key={ticket.id}>
                <td colSpan={9} className="bg-highlight-decent">
                    <div className="flex justify-between w-full">
                        <div className="pr-4 pl-4  w-[10%] text-bold pt-4 truncate">Ação de oficina</div>
                        <div className="pr-4 pl-4  w-[15%]">
                            <div className="text-medium">Data</div>
                            <div className="truncate">{ticket.schedulingDate?.toLocaleDateString('pt-Br')} - {ticket.schedulingDate?.toLocaleTimeString('pt-Br')}</div>
                        </div>
                        <div className="pr-4 pl-4 w-[19%]">
                            <div className="text-medium truncate">Tempo em Abertura de chamado:</div>
                            {(() => {
                                if (ticket.request?.checkIn && ticket.request?.checkOut) 
                                    return diffBetweenDates(ticket.request?.checkIn, ticket.request?.checkOut);
                                return "-";
                            })()}
                        </div>
                        <div className="pr-4 pl-4 w-[17%]">
                            <div className="text-medium truncate">Tempo em Triagem diagnose:</div>
                            {(() => {
                                if (ticket.screening?.checkIn && ticket.screening?.checkOut) 
                                    return diffBetweenDates(ticket.screening?.checkIn, ticket.screening?.checkOut);
                                return "-";
                            })()}
                        </div>
                        <div className="pr-4 pl-4  w-[12%]">
                            <div className="text-medium truncate">Tempo em Reparo:</div>
                            {(() => {
                                if (ticket.repair?.checkIn && ticket.repair?.checkOut) 
                                    return diffBetweenDates(ticket.repair?.checkIn, ticket.repair?.checkOut);
                                return "-";
                            })()}
                        </div>
                        <div className="pr-4 pl-4  w-[13%]">
                            <div className="text-medium truncate">Tempo em Inspeção:</div>
                            {(() => {
                                if (ticket.inspection?.checkIn && ticket.inspection?.checkOut) 
                                    return diffBetweenDates(ticket.inspection?.checkIn, ticket.inspection?.checkOut);
                                return "-";
                            })()}
                        </div>
                        <div className="pr-4 pl-4  w-[13%]">
                            <div className="text-medium truncate">Tempo em Liberação:</div>
                            {(() => {
                                if (ticket.release?.checkIn && ticket.release?.checkOut) 
                                    return diffBetweenDates(ticket.release?.checkIn, ticket.release?.checkOut);
                                return "-";
                            })()}
                        </div>
                    </div>
                </td>
            </tr>
        )
    }
    
    const renderAssistanceTableRow = (assistance: MechanicalAssistance) => {
        return (
            <>
                <td>
                    <span className="rioglyph rioglyph-truck text-size-16 mr-4 text-color-gray"></span>
                    {assistance.asset?.name || assistance.asset?.model}
                </td>
                <td>{assistance.asset?.chassis}</td>
                <td>OCOR02931</td>
                <td>991112</td>
                <td>-</td>
                <td>{assistance.createdAt?.toLocaleDateString('pt-Br')}</td>
                <td className="text-bold">{assistance.scheduledBy ?? '-'}</td>
                <td>
                <div>
                    <span className="rioglyph rioglyph-document text-size-16 mr-4 text-color-gray"></span>
                    <span
                        className="text-decoration-underline cursor-pointer"    
                        onClick={() => navigate(`/${userType}/requests/mechanical-assistance/assistance/${assistance.id}`)}
                    >
                        Detalhes
                    </span>
                </div>
                </td>
            </>
        )
    }
    
    const renderAssistanceTableExtendedRow = (assistance: MechanicalAssistance) => {
        return (
            <tr className='extendedRow' key={assistance.id}>
                <td colSpan={9} className="bg-highlight-decent">
                    <div className="flex justify-between w-full">
                        <div className="pr-4 pl-4 w-[15%] text-bold pt-4 truncate">Socorro mecânico</div>
                        <div className="pr-4 pl-4 w-[15%]">
                            <div className="text-medium">Data</div>
                            <div className="truncate">{assistance.createdAt?.toLocaleDateString('pt-Br')} - {assistance.createdAt?.toLocaleTimeString('pt-Br')}</div>
                        </div>
                        <div className="pr-4 pl-4 w-[18%]">
                            <div className="text-medium truncate">Tempo em Abertura de chamado:</div>
                            -
                        </div>
                        <div className="pr-4 pl-4 w-[14.25%]">
                            <div className="text-medium truncate">Tempo em Atribuição:</div>
                            -
                        </div>
                        <div className="pr-4 pl-4 w-[14.25%]">
                            <div className="text-medium truncate">Tempo em Deslocamento:</div>
                            -
                        </div>
                        <div className="pr-4 pl-4 w-[14.25%]">
                            <div className="text-medium truncate">Tempo em Checkpoint:</div>
                            -
                        </div>
                        <div className="pr-4 pl-4">
                            <div className="text-medium truncate">Tempo em Deslocamento até a oficina:</div>
                            -
                        </div>
                    </div>
                </td>
            </tr>
        )
    }

    return { 
        history, getHistory,
        sortDirection, setSortDirection, 
        searchByChassis, 
        date, setDate, datePickerKey, clearDateFilter, 
        loading, hasMoreData, hasMoreDataLoading,
        expandedRows, handleToggleRow,
        columns, renderTicketTableRow, renderTicketTableExtendedRow, renderAssistanceTableRow, renderAssistanceTableExtendedRow
    }
}

export default useHistory;
import { useEffect, useMemo } from "react";
import { isMobile } from "@rio-cloud/rio-uikit/utils/deviceUtils";
import { IChildForm } from "../../../";
import { formatCnpj } from "../../../../../../../utils/docsUtils";
import SearchAutocomplete from "../../../../../../../components/form/searchAutocomplete";
import useDealership from "../../../../../../../hooks/useDealership";
import { Dealership } from "../../../../../../../models/dealership";

const DealershipChildForm = (props: IChildForm) => {

    const { getDealershipsByName, getDealershipByDN, dealership } = useDealership();

    useEffect(() => {
        if (props.occurrence?.dealershipDn) {
            getDealershipByDN(props.occurrence.dealershipDn);
        }
    }, [props.occurrence?.dealershipDn]);
    
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">
            <div className={`flex justify-between w-full gap-6 ${isMobile() ? 'flex-wrap' : ''}`}>
                {!props.hiddenFields.includes("dealershipId") && <div className="form-group form-group-lg w-full">
                    <label htmlFor="dealershipId" className="truncate">Buscar concessionária</label>
                    <SearchAutocomplete
                        id="dealershipId"
                        placeholder="Buscar concessionária pelo nome..."
                        fetchOptions={async (searchTerm: string) => {
                            return await getDealershipsByName(searchTerm);
                        }}
                        optionLabel={{ name: 'Nome', id: 'DN' }}
                        onSelectedOption={(dealership: Dealership) => {
                            props.setOccurrenceValue('dealershipDn', dealership.id);
                        }}
                    />
                </div>}
            </div>
            
            <div className={`flex justify-between w-full gap-6 ${isMobile() ? 'flex-wrap' : ''}`}>
                {props.hiddenFields.includes("dealershipName") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="dealershipName" className="truncate">Nome da concessionária{props.requiredFields.includes("dealershipName") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="dealershipName"
                            placeholder="Nome da concessionária"
                            disabled={true}
                            value={dealership?.name}
                            maxLength={100}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipDn") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="dn" className="truncate">DN{props.requiredFields.includes("dealershipDn") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="dn"
                            placeholder="DN"
                            disabled={true}
                            value={props.occurrence?.dealershipDn}
                            maxLength={100}
                        />
                    </div>
                )}
            </div>

            <div className={`flex justify-between w-full gap-6 ${isMobile() ? 'flex-wrap' : ''}`}>
                {props.hiddenFields.includes("dealershipUniqueId") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="cnpj" className="truncate">CNPJ{props.requiredFields.includes("dealershipUniqueId") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="cnpj"
                            placeholder="CNPJ"
                            disabled={true}
                            value={props.occurrence?.dealershipUniqueId}
                            onChange={(e) => {
                                const formattedCnpj = formatCnpj(e.target.value);
                                props.occurrence && props.setOccurrenceValue('dealershipUniqueId', formattedCnpj);
                            }}
                            maxLength={14}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipLocation") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="location" className="truncate">Local{props.requiredFields.includes("dealershipLocation") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="location"
                            placeholder="Local"
                            disabled={true}
                            value={dealership?.address}
                            maxLength={100}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipRepresentative") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="representative" className="truncate">Representante{props.requiredFields.includes("dealershipRepresentative") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="representative"
                            placeholder="Representante"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipRepresentative")}
                            value={props.occurrence?.dealershipRepresentative}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipRepresentative', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}
            </div>

            <div className={`flex justify-between w-full gap-6 ${isMobile() ? 'flex-wrap' : ''}`}>
                {props.hiddenFields.includes("dealershipRegional") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="regional" className="truncate">Regional{props.requiredFields.includes("dealershipRegional") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="regional"
                            placeholder="Regional"
                            disabled={true}
                            value={dealership?.regional}
                            maxLength={100}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipPhone") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="cellNumber" className="truncate">Número da célula{props.requiredFields.includes("dealershipPhone") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="cellNumber"
                            placeholder="Número da célula"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipPhone")}
                            value={props.occurrence?.dealershipPhone}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipPhone', e.target.value)}
                            maxLength={15}
                        />
                    </div>
                )}

                {props.hiddenFields.includes("dealershipDemarcatedArea") ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="demarcatedArea" className="truncate">Área demarcada{props.requiredFields.includes("dealershipDemarcatedArea") ? ' *' : ''}</label>
                        <input
                            type="text"
                            className="form-control"
                            id="demarcatedArea"
                            placeholder="Área demarcada"
                            disabled={props.disabledAllFields || props.disabledFields.includes("dealershipDemarcatedArea")}
                            value={props.occurrence?.dealershipDemarcatedArea}
                            onChange={(e) => props.occurrence && props.setOccurrenceValue('dealershipDemarcatedArea', e.target.value)}
                            maxLength={100}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

export default DealershipChildForm;
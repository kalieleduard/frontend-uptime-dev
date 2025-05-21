import { DatePicker, Select } from "@rio-cloud/rio-uikit";
import { IChildForm } from "../../../";
import { Moment } from "moment";

const ServiceChildForm = (props: IChildForm) => {
    return (
        <div className="w-full my-6 p-6 pb-0 border rounded">

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('observations') ? null : (
                    <>
                        <div className="form-group form-group-lg w-full">
                            <label htmlFor="observations">Observações{props.requiredFields.includes('observations') ? ' *' : ''}</label>
                            <textarea
                                id="observations"
                                className="form-control"
                                style={{ height: 85 }}
                                placeholder="Observações"
                                rows={3}
                                value={props.step?.observations}
                                onChange={(e) => props.step && props.setMechanicalServiceStepValue(props.step.step, 'observations', e.target.value)}
                                disabled={props.disabledAllFields || props.disabledFields.includes('observations')}
                            />
                        </div>
                    </>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('driverLocation') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="driverLocation">Localização do motorista{props.requiredFields.includes('driverLocation') ? ' *' : ''}</label>
                        <input
                            id="driverLocation"
                            className="form-control"
                            value={props.mechanicalService?.driverLocation}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('driverLocation', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('driverLocation')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('mechanicLocation') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="mechanicLocation">Localização do mecânico{props.requiredFields.includes('mechanicLocation') ? ' *' : ''}</label>
                        <input
                            id="mechanicLocation"
                            className="form-control"
                            value={props.mechanicalService?.mechanicLocation}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('mechanicLocation', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('mechanicLocation')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('towTruckLocation') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="towTruckLocation">Localização do guincho{props.requiredFields.includes('towTruckLocation') ? ' *' : ''}</label>
                        <input
                            id="towTruckLocation"
                            className="form-control"
                            value={props.mechanicalService?.towTruckLocation}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('towTruckLocation', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('towTruckLocation')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('serviceCriticality') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="serviceCriticality">Criticidade de atendimento{props.requiredFields.includes('serviceCriticality') ? ' *' : ''}</label>
                        <Select
                            id="serviceCriticality"
                            options={[
                                {
                                    id: "3",
                                    label: "Emergência",
                                    icon: (
                                        <span className="rioglyph rioglyph-sphere text-color-danger" />
                                    ),
                                },
                                {
                                    id: "2",
                                    label: "Muito urgente",
                                    icon: (
                                        <span className="rioglyph rioglyph-sphere text-color-warning" />
                                    ),
                                },
                                {
                                    id: "1",
                                    label: "Pouco urgente",
                                    icon: (
                                        <span className="rioglyph rioglyph-sphere text-color-rating-4" />
                                    ),
                                },
                            ].map((group: any) => ({ id: group.id, label: group.label }))}
                            value={props.mechanicalService?.serviceCriticality ? [props.mechanicalService?.serviceCriticality] : []}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('serviceCriticality', e?.id)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('serviceCriticality')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('createdBy') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="createdBy">Criado por{props.requiredFields.includes('createdBy') ? ' *' : ''}</label>
                        <input
                            id="createdBy"
                            className="form-control"
                            value={props.mechanicalService?.createdBy}
                            disabled={props.disabledAllFields || props.disabledFields.includes('createdBy')}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('createdBy', e.target.value)}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('checkIn') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="checkIn">Data/Hora de início da etapa{props.requiredFields.includes('checkIn') ? ' *' : ''}</label>
                        <input
                            id="checkIn"
                            className="form-control"
                            value={props.step?.checkInAt?.toLocaleString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                            disabled={props.disabledAllFields || props.disabledFields.includes('checkIn')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('checkOut') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="checkOut">Data/Hora de término da etapa{props.requiredFields.includes('checkOut') ? ' *' : ''}</label>
                        <input
                            id="checkOut"
                            className="form-control"
                            value={props.step?.checkOutAt?.toLocaleString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                            disabled={props.disabledAllFields || props.disabledFields.includes('checkOut')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('serviceOrderNumber') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="serviceOrderNumber">Número da OS{props.requiredFields.includes('serviceOrderNumber') ? ' *' : ''}</label>
                        <input
                            id="serviceOrderNumber"
                            placeholder="Número da OS"
                            className="form-control"
                            value={props.mechanicalService?.serviceOrderNumber}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('serviceOrderNumber', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('serviceOrderNumber')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('serviceOrderOpenDateTime') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="serviceOrderOpenDateTime">Data/Hora de abertura da OS{props.requiredFields.includes('serviceOrderOpenDateTime') ? ' *' : ''}</label>
                        {props.disabledAllFields || props.disabledFields.includes('serviceOrderOpenDateTime') ?
                            <input
                                id="serviceOrderOpenDateTime"
                                className="form-control"
                                value={props.mechanicalService?.serviceOrderOpenDateTime?.toLocaleString('pt-BR', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                                disabled={true}
                            />
                            :
                            <DatePicker
                                id="serviceOrderOpenDateTime"
                                inputProps={{ placeholder: "Data/Hora de abertura da OS" }}
                                className="pb-0 mb-0"
                                dateFormat="DD-MM-YYYY"
                                timeFormat={true}
                                value={props.mechanicalService?.serviceOrderOpenDateTime}
                                onChange={(result: Moment | string) =>
                                    props.mechanicalService && props.setMechanicalServiceValue('serviceOrderOpenDateTime', new Date(result as string))
                                }
                            />
                        }
                    </div>
                )}
            </div>

            {props.hiddenFields.includes('dtcModules') ? null : (
                <div>
                    {props.mechanicalService?.dtcModules?.map((module, index) => (
                        <div key={index} className="flex justify-between w-full gap-6">
                            <div className="form-group form-group-lg w-full">
                                {index === 0 ? <label htmlFor="module">Módulo</label> : null}
                                <Select
                                    id="module"
                                    options={props.dtcModules?.map((module: any) => ({ id: module.module, label: module.module }))}
                                    value={[module.module]}
                                    onChange={(e) => {
                                        const newDtcModules = [...(props.mechanicalService?.dtcModules ?? [])];
                                        newDtcModules[index] = { ...module, module: e?.id, id: module.id };
                                        props.mechanicalService && props.setMechanicalServiceValue('dtcModules', newDtcModules);
                                    }}
                                    disabled={props.disabledAllFields || props.disabledFields.includes('dtcModules')}
                                />
                            </div>

                            <div className="form-group form-group-lg w-full">
                                {index === 0 ? <label htmlFor="spn">SPN</label> : null}
                                <input
                                    id="spn"
                                    className="form-control"
                                    value={module.spn}
                                    onChange={(e) => {
                                        const newDtcModules = [...(props.mechanicalService?.dtcModules ?? [])];
                                        newDtcModules[index] = { ...module, spn: e.target.value, id: module.id };
                                        props.mechanicalService && props.setMechanicalServiceValue('dtcModules', newDtcModules);
                                    }}
                                    disabled={props.disabledAllFields || props.disabledFields.includes('dtcModules')}
                                />
                            </div>

                            <div className="form-group form-group-lg w-full">
                                {index === 0 ? <label htmlFor="fmi">FMI</label> : null}
                                <input
                                    id="fmi"
                                    className="form-control"
                                    value={module.fmi}
                                    onChange={(e) => {
                                        const newDtcModules = [...(props.mechanicalService?.dtcModules ?? [])];
                                        newDtcModules[index] = { ...module, fmi: e.target.value, id: module.id };
                                        props.mechanicalService && props.setMechanicalServiceValue('dtcModules', newDtcModules);
                                    }}
                                    disabled={props.disabledAllFields || props.disabledFields.includes('dtcModules')}
                                />
                            </div>

                            {props.disabledAllFields || props.disabledFields.includes('dtcModules') ? null : (
                                <div className="form-group form-group-lg">
                                    <button
                                        className="text-color-info bg-transparent border-none cursor-pointer text-size-18 w-full h-full"
                                        onClick={() => props.mechanicalService && props.setMechanicalServiceValue('dtcModules', props.mechanicalService?.dtcModules.filter((m) => m.id !== module.id))}
                                    >
                                        <span className="rioglyph rioglyph-trash text-color-info" />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}

                    {props.disabledAllFields || props.disabledFields.includes('dtcModules') ? null : (
                        <div
                            className="padding-top-10 flex items-center gap-2 cursor-pointer pb-12 ml-2"
                            onClick={() => props.mechanicalService && props.setMechanicalServiceValue('dtcModules', [...props.mechanicalService?.dtcModules, { id: new Date().getTime().toString(), module: "", spn: "", fmi: "" }])}
                        >
                            <span className="rioglyph rioglyph-plus text-color-primary border rounded-circle border-width-2 border-color-primary mr-2"></span>
                            <span className="text-color-primary font-bold">
                                Adicionar DTC
                            </span>
                        </div>
                    )}
                </div>
            )}

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('secondDiagnosisReport') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="secondDiagnosisReport">Leitura de diagnose{props.requiredFields.includes('secondDiagnosisReport') ? ' *' : ''}</label>
                        <input
                            id="secondDiagnosisReport"
                            className="form-control"
                            value={props.mechanicalService?.secondDiagnosisReport}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('secondDiagnosisReport', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('secondDiagnosisReport')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('secondTroubleshootingReport') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="secondTroubleshootingReport">Literatura para troubleshooting{props.requiredFields.includes('secondTroubleshootingReport') ? ' *' : ''}</label>
                        <input
                            id="secondTroubleshootingReport"
                            className="form-control"
                            value={props.mechanicalService?.secondTroubleshootingReport}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('secondTroubleshootingReport', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('secondTroubleshootingReport')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('thirdDiagnosisReport') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="thirdDiagnosisReport">Leitura de diagnose{props.requiredFields.includes('thirdDiagnosisReport') ? ' *' : ''}</label>
                        <input
                            id="thirdDiagnosisReport"
                            className="form-control"
                            value={props.mechanicalService?.thirdDiagnosisReport}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('thirdDiagnosisReport', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('thirdDiagnosisReport')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('thirdTroubleshootingReport') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="thirdTroubleshootingReport">Literatura para troubleshooting{props.requiredFields.includes('thirdTroubleshootingReport') ? ' *' : ''}</label>
                        <input
                            id="thirdTroubleshootingReport"
                            className="form-control"
                            value={props.mechanicalService?.thirdTroubleshootingReport}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('thirdTroubleshootingReport', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('thirdTroubleshootingReport')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('fourthDiagnosisReport') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="fourthDiagnosisReport">Leitura de diagnose{props.requiredFields.includes('fourthDiagnosisReport') ? ' *' : ''}</label>
                        <input
                            id="fourthDiagnosisReport"
                            className="form-control"
                            value={props.mechanicalService?.fourthDiagnosisReport}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('fourthDiagnosisReport', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('fourthDiagnosisReport')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('fourthTroubleshootingReport') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="fourthTroubleshootingReport">Literatura para troubleshooting{props.requiredFields.includes('fourthTroubleshootingReport') ? ' *' : ''}</label>
                        <input
                            id="fourthTroubleshootingReport"
                            className="form-control"
                            value={props.mechanicalService?.fourthTroubleshootingReport}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('fourthTroubleshootingReport', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('fourthTroubleshootingReport')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('estimatedCompletionTime') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="estimatedCompletionTime">Tempo Estimado para conclusão da Etapa{props.requiredFields.includes('estimatedCompletionTime') ? ' *' : ''}</label>
                        <input
                            id="estimatedCompletionTime"
                            className="form-control"
                            value={props.step?.estimatedCompletionTime}
                            onChange={(e) => props.step && props.setMechanicalServiceStepValue(props.step.step, 'estimatedCompletionTime', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('estimatedCompletionTime')}
                        />
                    </div>
                )}


                {props.hiddenFields.includes('estimatedRepairTime') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="estimatedRepairTime">Previsão de Liberação</label>
                        {props.disabledAllFields || props.disabledFields.includes('estimatedRepairTime') ?
                            <input
                                id="estimatedRepairTime"
                                className="form-control"
                                value={props.mechanicalService?.estimatedRepairTime}
                                disabled={true}
                            />
                            :
                            <DatePicker
                                id="estimatedRepairTime"
                                inputProps={{ placeholder: "Previsão de Liberação" }}
                                className="pb-0 mb-0"
                                dateFormat="DD-MM-YYYY"
                                timeFormat={false}
                                value={props.mechanicalService?.estimatedRepairTime}
                                onChange={(result: Moment | string) =>
                                    props.mechanicalService && props.setMechanicalServiceValue('estimatedRepairTime', result as string)
                                }
                            />
                        }
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                <div className="form-group form-group-lg w-full">
                    <label htmlFor="occurrenceNumber">Número da ocorrência</label>
                    <input
                        id="occurrenceNumber"
                        className="form-control"
                        value={props.mechanicalService?.occurrenceNumber ?? '-'}
                        disabled={true}
                    />
                </div>

                <div className="form-group form-group-lg w-full">
                    <label htmlFor="scheduleNumber">Número do agendamento</label>
                    <input
                        id="scheduleNumber"
                        className="form-control"
                        value={props.mechanicalService?.scheduleNumber ?? '-'}
                        disabled={true}
                    />
                </div>
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('report') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="report">Relato{props.requiredFields.includes('report') ? ' *' : ''}</label>
                        <textarea
                            id="report"
                            className="form-control"
                            style={{ height: 85 }}
                            placeholder="Relato"
                            rows={3}
                            value={props.step?.report}
                            onChange={(e) => props.step && props.setMechanicalServiceStepValue(props.step.step, 'report', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('report')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('serviceValidationChecklist') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="serviceValidationChecklist">Checklist de Inspeção{props.requiredFields.includes('serviceValidationChecklist') ? ' *' : ''}</label>
                        <input
                            id="serviceValidationChecklist"
                            className="form-control"
                            value={props.mechanicalService?.serviceValidationChecklist}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('serviceValidationChecklist', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('serviceValidationChecklist')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('visualInspection') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="visualInspection">Inspeção visual{props.requiredFields.includes('visualInspection') ? ' *' : ''}</label>
                        <input
                            id="visualInspection"
                            className="form-control"
                            value={props.mechanicalService?.visualInspection}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('visualInspection', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('visualInspection')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('partsStatus') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="partsStatus">Status Peças{props.requiredFields.includes('partsStatus') ? ' *' : ''}</label>
                        <input
                            id="partsStatus"
                            className="form-control"
                            value={props.mechanicalService?.partsStatus}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('partsStatus', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('partsStatus')}
                        />
                    </div>
                )}
            </div>

            {props.hiddenFields.includes('parts') ? null : (
                <div>
                    {(props.mechanicalService?.parts ?? []).map((part: any, index: number) => (
                        <div key={index} className="flex justify-between w-full gap-6">
                            <div className="form-group form-group-lg w-full">
                                {index === 0 ? <label htmlFor="partNumber">Peça{props.requiredFields.includes('partNumber') ? ' *' : ''}</label> : null}
                                <Select
                                    id="partNumber"
                                    options={props.parts?.map((part: any) => ({ id: part.partNumber, label: part.partNumber }))}
                                    value={[part.partNumber]}
                                    onChange={(e) => {
                                        const newParts = [...(props.mechanicalService?.parts ?? [])];
                                        newParts[index] = { ...part, partNumber: e?.id, id: part.id };
                                        props.mechanicalService && props.setMechanicalServiceValue('parts', newParts);
                                    }}
                                    disabled={props.disabledAllFields || props.disabledFields.includes('parts')}
                                    placeholder="Peça"
                                />
                            </div>

                            <div className="form-group form-group-lg w-full">
                                {index === 0 ? <label htmlFor="quantity">Quantidade*</label> : null}
                                <input
                                    id="quantity"
                                    className="form-control"
                                    value={part.quantity}
                                    onChange={(e) => {
                                        const newParts = [...(props.mechanicalService?.parts ?? [])];
                                        newParts[index] = { ...part, quantity: e.target.value, id: part.id };
                                        props.mechanicalService && props.setMechanicalServiceValue('parts', newParts);
                                    }}
                                    disabled={props.disabledAllFields || props.disabledFields.includes('parts')}
                                    placeholder="Quantidade"
                                />
                            </div>

                            {props.disabledAllFields || props.disabledFields.includes('parts') ? null : (
                                <div className="form-group form-group-lg">
                                    <button
                                        className="text-color-info bg-transparent border-none cursor-pointer text-size-18 w-full h-full"
                                        onClick={() => props.mechanicalService && props.setMechanicalServiceValue('parts', (props.mechanicalService?.parts ?? []).filter((p) => p.id !== part.id))}
                                    >
                                        <span className="rioglyph rioglyph-trash text-color-info" />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}

                    {props.disabledAllFields || props.disabledFields.includes('parts') ? null : (
                        <div
                            className="padding-top-10 flex items-center gap-2 cursor-pointer pb-12 ml-2"
                            onClick={() => props.mechanicalService && props.setMechanicalServiceValue('parts', [...(props.mechanicalService?.parts ?? []), { id: new Date().getTime().toString(), partNumber: "", quantity: "" }])}
                        >
                            <span className="rioglyph rioglyph-plus text-color-primary border rounded-circle border-width-2 border-color-primary mr-2"></span>
                            <span className="text-color-primary font-bold">
                                Adicionar Peça
                            </span>
                        </div>
                    )}
                </div>
            )}

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('orderNumber') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="orderNumber">Número do pedido{props.requiredFields.includes('orderNumber') ? ' *' : ''}</label>
                        <input
                            id="orderNumber"
                            className="form-control"
                            value={props.mechanicalService?.orderNumber}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('orderNumber', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('orderNumber')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('orderStatus') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="orderStatus">Status do pedido{props.requiredFields.includes('orderStatus') ? ' *' : ''}</label>
                        <input
                            id="orderStatus"
                            className="form-control"
                            value={props.mechanicalService?.orderStatus}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('orderStatus', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('orderStatus')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('partsOrderDate') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="partsOrderDate">Data do pedido de peça{props.requiredFields.includes('partsOrderDate') ? ' *' : ''}</label>
                        {props.disabledAllFields || props.disabledFields.includes('partsOrderDate') ?
                            <input
                                id="partsOrderDate"
                                className="form-control"
                                value={props.mechanicalService?.partsOrderDate?.toLocaleDateString()}
                                disabled={true}
                            />
                            :
                            <DatePicker
                                id="partsOrderDate"
                                inputProps={{ placeholder: "Data do pedido de peça" }}
                                className="pb-0 mb-0"
                                dateFormat="DD-MM-YYYY"
                                timeFormat={false}
                                value={props.mechanicalService?.partsOrderDate}
                                onChange={(result: Moment | string) =>
                                    props.mechanicalService && props.setMechanicalServiceValue('partsOrderDate', new Date(result as string))
                                }
                            />
                        }
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('partsEstimatedDate') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="partsEstimatedDate">Data da previsão de entrega da peça{props.requiredFields.includes('partsEstimatedDate') ? ' *' : ''}</label>
                        {props.disabledAllFields || props.disabledFields.includes('partsEstimatedDate') ?
                            <input
                                id="partsEstimatedDate"
                                className="form-control"
                                value={props.mechanicalService?.partsEstimatedDate?.toLocaleDateString()}
                                disabled={true}
                            />
                            :
                            <DatePicker
                                id="partsEstimatedDate"
                                inputProps={{ placeholder: "Data da previsão de entrega da peça" }}
                                className="pb-0 mb-0"
                                dateFormat="DD-MM-YYYY"
                                timeFormat={false}
                                value={props.mechanicalService?.partsEstimatedDate}
                                onChange={(result: Moment | string) =>
                                    props.mechanicalService && props.setMechanicalServiceValue('partsEstimatedDate', new Date(result as string))
                                }
                            />
                        }
                    </div>
                )}

                {props.hiddenFields.includes('partsDeliveryDate') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="partsDeliveryDate">Data de entrega da peça{props.requiredFields.includes('partsDeliveryDate') ? ' *' : ''}</label>
                        {props.disabledAllFields || props.disabledFields.includes('partsDeliveryDate') ?
                            <input
                                id="partsDeliveryDate"
                                className="form-control"
                                value={props.mechanicalService?.partsDeliveryDate?.toLocaleDateString()}
                                disabled={true}
                            />
                            :
                            <DatePicker
                                id="partsDeliveryDate"
                                inputProps={{ placeholder: "Data de entrega da peça" }}
                                className="pb-0 mb-0"
                                dateFormat="DD-MM-YYYY"
                                timeFormat={false}
                                value={props.mechanicalService?.partsDeliveryDate}
                                onChange={(result: Moment | string) =>
                                    props.mechanicalService && props.setMechanicalServiceValue('partsDeliveryDate', new Date(result as string))
                                }
                            />
                        }
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('isUnitStopped') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="isUnitStopped">Unidade parada{props.requiredFields.includes('isUnitStopped') ? ' *' : ''}</label>
                        <Select
                            id="isUnitStopped"
                            options={[
                                { id: "true", label: "Sim" },
                                { id: "false", label: "Não" },
                            ]}
                            value={props.mechanicalService?.isUnitStopped ? ["true"] : ["false"]}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('isUnitStopped', e?.id === "true")}
                            disabled={props.disabledAllFields || props.disabledFields.includes('isUnitStopped')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('occurrenceType') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="occurrenceType">Tipo de ocorrência{props.requiredFields.includes('occurrenceType') ? ' *' : ''}</label>
                        <Select
                            id="occurrenceType"
                            options={[
                                { id: "assistance", label: "Socorro" },
                                { id: "tow", label: "Guincho" },
                            ]}
                            value={props.mechanicalService?.occurrenceType ? [props.mechanicalService?.occurrenceType] : []}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('occurrenceType', e?.id)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('occurrenceType')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('protocolOpenTime') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="protocolOpenTime">Tempo para abertura do protocolo{props.requiredFields.includes('protocolOpenTime') ? ' *' : ''}</label>
                        <input
                            id="protocolOpenTime"
                            className="form-control"
                            value={props.mechanicalService?.protocolOpenTime}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('protocolOpenTime', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('protocolOpenTime')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('country') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="country">País solicitante{props.requiredFields.includes('country') ? ' *' : ''}</label>
                        <input
                            id="country"
                            className="form-control"
                            value={props.mechanicalService?.country}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('country', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('country')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('tasNumber') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="tasNumber">Número TAS{props.requiredFields.includes('tasNumber') ? ' *' : ''}</label>
                        <input
                            id="tasNumber"
                            className="form-control"
                            value={props.mechanicalService?.tasNumber}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('tasNumber', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('tasNumber')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('tasStatus') ? null : (
                    <div className="form-group form-group-lg w-1/2">
                        <label htmlFor="tasStatus">Status TAS{props.requiredFields.includes('tasStatus') ? ' *' : ''}</label>
                        <input
                            id="tasStatus"
                            className="form-control"
                            value={props.mechanicalService?.tasStatus}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('tasStatus', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('tasStatus')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('hasRelatedCall') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="hasRelatedCall">Possui vínculo{props.requiredFields.includes('hasRelatedCall') ? ' *' : ''}</label>
                        <Select
                            id="hasRelatedCall"
                            options={[
                                { id: "true", label: "Sim" },
                                { id: "false", label: "Não" },
                            ]}
                            value={props.mechanicalService?.hasRelatedCall ? ["true"] : ["false"]}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('hasRelatedCall', e?.id === "true")}
                            disabled={props.disabledAllFields || props.disabledFields.includes('hasRelatedCall')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('isMainOccurrence') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="isMainOccurrence">Ocorrência principal{props.requiredFields.includes('isMainOccurrence') ? ' *' : ''}</label>
                        <Select
                            id="isMainOccurrence"
                            options={[
                                { id: "true", label: "Sim" },
                                { id: "false", label: "Não" },
                            ]}
                            value={props.mechanicalService?.isMainOccurrence ? ["true"] : ["false"]}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('isMainOccurrence', e?.id === "true")}
                            disabled={props.disabledAllFields || props.disabledFields.includes('isMainOccurrence')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('origin') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="origin">Origem{props.requiredFields.includes('origin') ? ' *' : ''}</label>
                        <input
                            id="origin"
                            className="form-control"
                            value={props.mechanicalService?.origin}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('origin', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('origin')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('load') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="load">Carga{props.requiredFields.includes('load') ? ' *' : ''}</label>
                        <input
                            id="load"
                            className="form-control"
                            value={props.mechanicalService?.load}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('load', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('load')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('loadWeight') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="loadWeight">Peso da carga{props.requiredFields.includes('loadWeight') ? ' *' : ''}</label>
                        <input
                            id="loadWeight"
                            className="form-control"
                            value={props.mechanicalService?.loadWeight}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('loadWeight', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('loadWeight')}
                        />
                    </div>
                )}

                {props.hiddenFields.includes('isCriticalLoad') ? null : (
                    <div className="form-group form-group-lg w-1/3">
                        <label htmlFor="isCriticalLoad">Carga crítica{props.requiredFields.includes('isCriticalLoad') ? ' *' : ''}</label>
                        <Select
                            id="isCriticalLoad"
                            options={[
                                { id: "true", label: "Sim" },
                                { id: "false", label: "Não" },
                            ]}
                            value={props.mechanicalService?.isCriticalLoad ? ["true"] : ["false"]}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('isCriticalLoad', e?.id === "true")}
                            disabled={props.disabledAllFields || props.disabledFields.includes('isCriticalLoad')}
                        />
                    </div>
                )}
            </div>

            <div className="flex justify-between w-full gap-6">
                {props.hiddenFields.includes('repairSolution') ? null : (
                    <div className="form-group form-group-lg w-full">
                        <label htmlFor="repairSolution">Reparo/solução dada{props.requiredFields.includes('repairSolution') ? ' *' : ''}</label>
                        <textarea
                            id="repairSolution"
                            className="form-control"
                            style={{ height: 85 }}
                            value={props.mechanicalService?.repairSolution}
                            onChange={(e) => props.mechanicalService && props.setMechanicalServiceValue('repairSolution', e.target.value)}
                            disabled={props.disabledAllFields || props.disabledFields.includes('repairSolution')}
                        />
                    </div>
                )}
            </div>

        </div>
    )
}

export default ServiceChildForm;
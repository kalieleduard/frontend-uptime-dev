import { useEffect, useState } from "react";

interface ISearchAutocompleteProps {
    id: string;
    placeholder: string;
    fetchOptions: (searchTerm: string) => Promise<any[]>;
    optionLabel: { [key: string]: string };
    onSelectedOption: (e: any) => void;
    validateOption?: (option: any) => Promise<boolean>;
    overlay?: boolean;
    overlayClassName?: string;
    disabled?: boolean;
}

const SearchAutocomplete = (props: ISearchAutocompleteProps) => {
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [options, setOptions] = useState<any[]>([]);
    const [optionSelected, setOptionSelected] = useState<any | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const response = await props.fetchOptions(searchTerm);
            setOptions(response);
            setLoading(false);
        }
        fetchData();
    }, [searchTerm]);

    const loadingElement = () => {
        return (
            <div className=" w-full">
                <div className="spinnerInfoBox display-flex justify-content-center align-items-center height-100pct">
                    <div className="spinner">
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                    <div className="spinnerText">Buscando...</div>
                </div>
            </div>
        )
    }

    return (
        <>
            {optionSelected ?
                <input
                    id={`${props.id}-selected`}
                    type="text"
                    className="form-control"
                    placeholder={props.placeholder}
                    value={Object.entries(props.optionLabel).map(([key, value]) => (
                        `${value}: ${optionSelected[key as keyof typeof optionSelected]}`
                    )).join(' - ')}
                    onChange={(e) => {
                        e.target.blur();
                        const nextInput = e.target.form?.querySelector(`input#${props.id}`) as HTMLInputElement;
                        nextInput?.focus();
                        setOptionSelected(null);
                        setSearchTerm(e.target.value[e.target.value.length - 1]);
                    }}
                /> :
                <>
                    <input
                        id={props.id}
                        type="text"
                        className="form-control"
                        placeholder={props.placeholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <div className={`bg-white rounded shadow p-2 mt-2 z-10 w-full max-h-80 overflow-y-auto ${props.overlay ? `absolute top-100 ${props.overlayClassName}` : ''}`}>
                            {loading && loadingElement()}
                            {!loading && options.map((optionEl, index) => (
                                <div
                                    key={index}
                                    className="p-2 mb-2 cursor-pointer"
                                    onClick={async () => {
                                        if (props.validateOption) {
                                            const isValid = await props.validateOption(optionEl);
                                            if (!isValid) return;
                                        }

                                        setOptionSelected(optionEl);
                                        setSearchTerm('');
                                        props.onSelectedOption(optionEl);
                                    }}
                                >
                                    {Object.entries(props.optionLabel).map(([key, value]) => (
                                        `${value}: ${optionEl[key as keyof typeof optionEl]}`
                                    )).join(' - ')}
                                </div>
                            ))}
                            {!loading && options.length === 0 && <div className="p-2 mb-2 cursor-block">Nenhum resultado encontrado</div>}
                        </div>
                    )}
                </>
            }
        </>
    )
}

export default SearchAutocomplete;

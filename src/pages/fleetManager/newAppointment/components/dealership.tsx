import RadioButton from '@rio-cloud/rio-uikit/RadioButton';
import '../styles.scss';
import { useState } from 'react';
import Checkbox from '@rio-cloud/rio-uikit/Checkbox';
import Select from '@rio-cloud/rio-uikit/Select';
import { cities, states } from '../../../../utils/locationUtils';

interface IDealershipProps {
    setStep: (step: number) => void;
}

const Dealership = ({ setStep }: IDealershipProps) => {

    const [activeTab, setActiveTab] = useState<"favorites" | "newDealership">("favorites");
    const [showSearchConcessionaria, setShowSearchConcessionaria] = useState<boolean>(false);
    const [state, setState] = useState<string>('');
    const [city, setCity] = useState<string>('');
    
    const [favorites, setFavorites] = useState<any[]>([])

    return (
        <div className="flex h-screen chooseConcessionaria">
            <div className="w-1/3 overflow-y-auto p-10 padding-right-20">
                <h2 className="text-size-h2 text-color-black font-semibold text-uppercase">
                    2. ESCOLHA SUA CONCESSIONÁRIA
                </h2>
                <p className="text-color-status-resting text-size-16 padding-top-10">
                    Escolha sua concessionária favorita ou selecione outra da
                    lista para realizar os serviços.
                </p>

                <div className="flex border-b mb-10 mt-10">
                    <button
                        onClick={() => setActiveTab("favorites")}
                        className={`px-4 py-2 font-medium ${activeTab === "favorites"
                                ? "text-color-primary border-b-2 border-color-primary"
                                : "text-gray-600 hover-text-color-primary"
                            }`}
                    >
                        Favoritas
                    </button>
                    <button
                        onClick={() => setActiveTab("newDealership")}
                        className={`px-4 py-2 font-medium ${activeTab === "newDealership"
                                ? "text-color-primary border-b-2 border-color-primary"
                                : "text-gray-600 hover-text-color-primary"
                            }`}
                    >
                        Nova concessionária
                    </button>
                </div>

                {activeTab === "favorites" ? (
                    <ul className="flex flex-column gap-6">
                        {favorites.map((favoriteDealership, index) => (
                            <li
                                key={index}
                                className={`flex items-center justify-between border card-concessionaria ${favoriteDealership.selecionada
                                        ? "selected"
                                        : "border-gray-300"
                                    }`}
                            >
                                <div className="flex flex-column w-full">
                                    <div className="flex items-center gap-6 w-full border-top-none border-right-none border-left-none border-width-2">
                                        <h3 className="flex items-center gap-6 font-semibold text-size-18 p-5">
                                            <img
                                                src="assets/images/icon-concessionaria.svg"
                                                alt=""
                                            />
                                            {favoriteDealership.nome}
                                        </h3>

                                        <button
                                            className={`text-red-500 hover:text-red-600 ${favoriteDealership.favorita
                                                    ? "text-red-500"
                                                    : "text-gray-400"
                                                }`}
                                        >
                                            <span className="rioglyph rioglyph-heart text-size-16 text-color-danger"></span>
                                        </button>
                                        <Checkbox
                                            checked={favoriteDealership.selecionada}
                                        />
                                    </div>
                                    <p className="text-size-14 padding-top-10 p-5">
                                        {favoriteDealership.endereco}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="new-concessionaria">
                        <div className="flex justify-between gap-6">
                            <div className="form-group w-1/2">
                                <label htmlFor="1">Selecionar estado (UF):</label>
                                <Select
                                    id="1"
                                    placeholder="Selecionar"
                                    options={states.map(state => ({
                                        id: state.id.toString(),
                                        label: state.uf
                                    }))}
                                    onChange={(state: any) => setState(state?.id)}
                                    value={state ? [state] : []}
                                    useFilter 
                                    className="test-className"
                                    btnClassName="test-btnClassName"
                                    dropdownClassName="test-dropdownClassName"
                                />
                            </div>

                            <div className="form-group w-1/2">
                                <label htmlFor="1">Selecionar cidade:</label>
                                <Select
                                    id="1"
                                    placeholder="Selecionar"
                                    options={cities
                                        .filter(city => city.state === state)
                                        .map(city => ({
                                            id: city.id.toString(),
                                            label: city.name
                                        }))
                                    }
                                    onChange={(city: any) => setCity(city?.id)}
                                    value={city ? [city] : []}
                                    useFilter 
                                    className="test-className"
                                    btnClassName="test-btnClassName"
                                    dropdownClassName="test-dropdownClassName"
                                />
                            </div>
                        </div>

                        <div className="flex">
                            <div className="form-group w-full">
                                <label htmlFor="1">Selecionar concessionária</label>
                                <div
                                    className="select-concessionaria cursor-pointer flex justify-between items-center gap-6 padding-left-10 padding-right-10"
                                    onClick={() =>
                                        setShowSearchConcessionaria(
                                            !showSearchConcessionaria
                                        )
                                    }
                                >
                                    <div className="flex items-center gap-6">
                                        <img src="assets/images/building.svg" alt="" />
                                        <span className="text-color-gray">
                                            Selecionar concessionária
                                        </span>
                                    </div>
                                    <span className="rioglyph rioglyph-chevron-down text-size-10"></span>
                                </div>

                                {showSearchConcessionaria && (
                                    <div className="search-concessionaria">
                                        <div className="form-group form-group-lg">
                                            <div className="input-group">
                                                <span className="input-group-addon">
                                                    <span className="rioglyph rioglyph-search"></span>
                                                </span>
                                                <input
                                                    id="input7"
                                                    className="form-control"
                                                    type="text"
                                                    placeholder="Procurar concessionária"
                                                />
                                            </div>
                                        </div>

                                        <div className={`concessionaria-options ${1 === 1 ? "selected" : ""}`}>
                                            <RadioButton
                                                name="radios"
                                                id="optionsRadios1"
                                                value="option1"
                                                checked
                                                onChange={() => {}}
                                            >
                                                <span className="text-size-14">
                                                    <strong className="text-size-14">
                                                        Dibracan
                                                    </strong>
                                                    <span className="card-km text-size-14 font-semibold">
                                                        1 Km
                                                    </span>
                                                    Avenida Corifeu De Azevedo Marques, 345 -
                                                    Buta...
                                                </span>
                                            </RadioButton>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
                <div className="info-and-nav">
                    <div className="page-info flex justify-between padding-15">
                        <span className="text-color-status-resting font-size-14">
                            Passo <strong className="text-color-danger">2</strong> de 4
                        </span>
                        <span className="text-color-status-resting font-size-14">
                            Escolha sua concessionária
                        </span>
                    </div>
                    <div className="flex justify-between navigation-buttons">
                        <button onClick={() => setStep(1)}>
                            <span className="rioglyph rioglyph-arrow-left text-size-16"></span>{" "}
                            Voltar
                        </button>
                        <button
                            onClick={() => setStep(3)}
                            className="px-4 py-2 btn btn-primary"
                        >
                            Próxima etapa
                        </button>
                    </div>
                </div>
            </div>

            {/* Coluna Direita - Mapa */}
            <div className="w-2/3">
                <iframe
                    className="w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093745!2d144.9556523156167!3d-37.81720917975161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5773c1f93ef0e58!2sGoogle!5e0!3m2!1sen!2sau!4v1614044075922!5m2!1sen!2sau"
                    allowFullScreen
                    loading="lazy"
                ></iframe>
            </div>
        </div>
    )
}

export default Dealership;
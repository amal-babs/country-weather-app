import Select from "react-select";

const Filters = ({ region, setRegion, population, setPopulation }) => {

    const customSelectStyles = {
        menu: (provided) => ({
            ...provided,
            zIndex: 1100,
        }),
    };

    const regionOptions = [
        { value: "", label: "All Regions" },
        { value: "Asia", label: "Asia" },
        { value: "Europe", label: "Europe" },
        { value: "Africa", label: "Africa" },
        { value: "Americas", label: "Americas" },
        { value: "Oceania", label: "Oceania" },
    ];

    const populationOptions = [
        { value: "", label: "All Population" },
        { value: "small", label: "< 10M" },
        { value: "medium", label: "10M - 50M" },
        { value: "large", label: "> 50M" },
    ];

    return (
        <div className="filter-wrap row mb-4 ">
            <div className="col-md-6">
                <Select
                    options={regionOptions}
                    placeholder="Select Region"
                    value={regionOptions.find(opt => opt.value === region)}
                    onChange={(selected) => setRegion(selected?.value || "")}
                    isClearable={false}
                    styles={customSelectStyles}
                />
            </div>

            <div className="col-md-6">
                <Select
                    options={populationOptions}
                    placeholder="Select Population"
                    value={populationOptions.find(opt => opt.value === population)}
                    onChange={(selected) => setPopulation(selected?.value || "")}
                    isClearable={false}
                    styles={customSelectStyles}
                />
            </div>
        </div>
    );
};

export default Filters;

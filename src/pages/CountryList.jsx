import { useEffect, useState, useRef } from "react";
import { GetAllCountries } from "../services/index";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import SkeletonCard from "../components/SkeletonCard";

const CountryList = () => {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("");
    const [population, setPopulation] = useState("");
    const [page, setPage] = useState(1);
    const [isLoader, setIsLoader] = useState(true);
    const observerTarget = useRef(null);


    const ITEMS_PER_PAGE = 10;

    const GetAllCountriesdata = (regionParam, searchParam) => {
        setIsLoader(true);
        GetAllCountries({ region: regionParam, name: searchParam })(response => {
            setIsLoader(false);
            console.log(response, "response");
            if (response?.data) {
                setCountries(response?.data);
            } else {
                setIsLoader(false);
                setCountries([]);
                console.error("API Error:", response);
            }
        })
    }
    useEffect(() => {
        setPage(1);
        const delayDebounceFn = setTimeout(() => {
            GetAllCountriesdata(region, search);
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    }, [region, search])
    console.log(countries, "countries");


    const filtered = countries.filter((c) => {
        const matchRegion = region ? c.region === region : true;

        let matchPopulation = true;
        if (population === "small") matchPopulation = c.population < 10000000;
        if (population === "medium")
            matchPopulation = c.population >= 10000000 && c.population <= 50000000;
        if (population === "large") matchPopulation = c.population > 50000000;

        return matchRegion && matchPopulation;
    });

    const visibleCountries = filtered.slice(0, page * ITEMS_PER_PAGE);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && visibleCountries.length < filtered.length) {
                    setPage((prev) => prev + 1);
                }
            },
            { threshold: 1.0 }
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [visibleCountries.length, filtered.length]);

    return (
        <div className="container py-4">
            <SearchBar search={search} setSearch={setSearch} />
            <Filters
                region={region}
                setRegion={setRegion}
                population={population}
                setPopulation={setPopulation}
            />

            <div className="row g-3">
                {isLoader
                    ? Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
                        <div className="col-md-4" key={index}>
                            <SkeletonCard />
                        </div>
                    ))
                    : countries.length < 1 ? (
                        <div className="col-12 text-center mt-5">
                            <h3>No countries found</h3>
                        </div>
                    ) : (
                        visibleCountries.map((country) => (
                            <div className="col-md-4" key={country.cca3 || country.name.common}>
                                <CountryCard country={country} />
                            </div>
                        ))
                    )}
            </div>

            {!isLoader && visibleCountries.length < filtered.length && (
                <div ref={observerTarget} className="text-center mt-4 p-4"></div>
            )}
        </div>
    );
};

export default CountryList;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetCountryByName, GetWeatherByCity } from "../services/index";

const CountryDetails = () => {
    const { name } = useParams();
    const [country, setCountry] = useState(null);
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const [isLoader, setIsLoader] = useState(false);


    const GetCountryByNamedata = () => {
        setIsLoader(true);
        GetCountryByName({ name })(response => {
            setIsLoader(false);
            if (response?.data && response.data.length > 0) {
                const data = response.data[0];
                const mappedCountry = {
                    name: data.name,
                    flags: data.flags,
                    capital: data.capital,
                    region: data.region,
                    subregion: data.subregion,
                    population: data.population,
                    languages: data.languages,
                    currencies: data.currencies,
                    timezones: data.timezones,
                    maps: data.maps,
                    coatOfArms: data.coatOfArms,
                    continents: data.continents,
                    fifa: data.fifa,
                    car: data.car,
                };

                setCountry(mappedCountry);
            } else {
                setError("Country data not found");
            }
        })
    }


    const GetWeatherByCitydata = () => {
        setIsLoader(true);
        GetWeatherByCity({ city: name })(response => {
            setIsLoader(false);
            console.log(response, "response");
            if (response?.data) {
                setWeather(response?.data);
            } else {
                setIsLoader(false);
            }
        })
    }
    useEffect(() => {
        GetCountryByNamedata()
        GetWeatherByCitydata()
    }, [name])

    console.log(country, "country");




    if (!country) {
        return (
            <div className="d-flex justify-content-center mt-5 pt-5">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container country-details mt-5 pt-5">
            <div className="row g-4">
                <div className="col-md-4 text-center">
                    <img
                        src={country.flags.png}
                        alt={country.name.common}
                        className="img-fluid country-flag mb-3"
                    />
                    <h3 className="country-name">{country.name.common}</h3>
                </div>

                <div className="col-md-8">
                    <div className="card details-card">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-sm-6">
                                    <p><strong>Capital:</strong> {country.capital?.[0]}</p>
                                    <p><strong>Region:</strong> {country.region}</p>
                                    <p><strong>Sub Region:</strong> {country.subregion}</p>
                                    <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
                                </div>

                                <div className="col-sm-6">
                                    <p>
                                        <strong>Languages:</strong>{" "}
                                        {Object.values(country.languages || {}).join(", ")}
                                    </p>
                                    <p>
                                        <strong>Currencies:</strong>{" "}
                                        {Object.values(country.currencies || {})
                                            .map((c) => c.name)
                                            .join(", ")}
                                    </p>
                                    <p>
                                        <strong>Timezones:</strong>{" "}
                                        {Array.isArray(country.timezones)
                                            ? country.timezones.join(", ")
                                            : "N/A"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card weather-card mt-4">
                        <div className="card-body">
                            <h5 className="card-title">🌤 Weather</h5>

                            {error && <p className="text-danger">{error}</p>}

                            {weather && (
                                <ul className="list-group list-group-flush">
                                    <li className="list-group-item">
                                        Temperature: {weather.main.temp} °C
                                    </li>
                                    <li className="list-group-item">
                                        Condition: {weather.weather[0].description}
                                    </li>
                                    <li className="list-group-item">
                                        Humidity: {weather.main.humidity}%
                                    </li>
                                    <li className="list-group-item">
                                        Wind Speed: {weather.wind.speed} m/s
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default CountryDetails;

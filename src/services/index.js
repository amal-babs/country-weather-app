import { weatherApi, countriesApi } from "./api";

export const GetAllCountries = (props) => (onResponse) => {
    try {
        const fields = `fields=name,flags,region,capital,population,languages,currencies`;
        let BASE_URL = `all?${fields}`;

        if (props?.region) {
            BASE_URL = `region/${props.region}`;
        }
        if (props?.name) {
            BASE_URL = `name/${props.name}`;
        }


        countriesApi.get(BASE_URL)
            .then((response) => {
                onResponse(response);
            })
            .catch((err) => {
                onResponse(err);
            });
    } catch (error) {
        onResponse(error);
    }
};

export const GetCountryByName = (props) => (onResponse) => {
    try {
        let BASE_URL = `name/${props?.name}`;

        countriesApi.get(BASE_URL)
            .then((response) => {
                onResponse(response);
            })
            .catch((err) => {
                onResponse(err);
            });
    } catch (error) {
        onResponse(error);
    }
};



export const GetWeatherByCity = (props) => (onResponse) => {
    try {
        let BASE_URL = `weather?q=${props?.city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`;

        weatherApi.get(BASE_URL)
            .then((response) => {
                onResponse(response);
            })
            .catch((err) => {
                onResponse(err);
            });
    } catch (error) {
        onResponse(error);
    }
};

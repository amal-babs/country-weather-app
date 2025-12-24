import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { BsArrowRight } from "react-icons/bs";
import { BiHeart, BiMapPin, BiSolidHeart } from "react-icons/bi";
import { HiMiniUserGroup } from "react-icons/hi2";

const CountryCard = ({ country }) => {
    const { toggleFavorite, favorites = [] } = useFavorites();

    const isFav = favorites.some((c) => {
        if (c.cca3 && country.cca3) return c.cca3 === country.cca3;
        return c.name?.common === country.name?.common;
    });

    return (
        <div className="card country-card position-relative overflow-hidden border bg-white shadow-sm rounded-4 transition">
            <Link to={`/country/${country.name.common}`} className="text-decoration-none text-dark">

                <div className="ratio ratio-4x3 overflow-hidden position-relative">
                    <img
                        src={country.flags.svg}
                        alt={country.name.common}
                        className="img-fluid w-100 h-100 object-fit-cover country-img"
                        loading="lazy"
                    />

                    <div className="country-overlay d-flex align-items-end p-4">
                        <span className="text-white text-uppercase small fw-bold d-flex align-items-center gap-2">
                            View Details <BsArrowRight size={16} />
                        </span>
                    </div>
                </div>

                <div className="card-body p-4">
                    <h5 className="fw-bold mb-1 text-truncate country-title">
                        {country.name.common}
                    </h5>

                    <p className="text-muted small d-flex align-items-center gap-2 mb-4">
                        <BiMapPin size={14} className="text-primary" />
                        {country.capital?.[0] || "N/A"}
                    </p>

                    <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                        <div>
                            <small className="text-uppercase text-muted fw-bold d-block mb-1">
                                Region
                            </small>
                            <span className="fw-semibold">{country.region}</span>
                        </div>

                        <div className="text-end">
                            <small className="text-uppercase text-muted fw-bold d-block mb-1">
                                Population
                            </small>
                            <span className="fw-semibold d-flex align-items-center gap-2 justify-content-end">
                                <HiMiniUserGroup size={16} className="text-primary" />
                                {country.population}
                            </span>
                        </div>
                    </div>
                </div>
            </Link>

            <button
                type="button"
                style={{ zIndex: 10 }}
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite({ ...country, cca3: country.cca3 || country.name.common });
                }}
                className={`btn position-absolute top-0 end-0 m-3 rounded-circle shadow-sm favorite-btn ${isFav ? "btn-light text-danger" : "btn-white"
                    }`}
            >
                {isFav ? <BiSolidHeart size={20} /> : <BiHeart size={20} className="text-secondary" />}
            </button>
        </div>

    );
};

export default CountryCard;

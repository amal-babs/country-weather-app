import { useFavorites } from "../context/FavoritesContext";
import CountryCard from "../components/CountryCard";

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="container py-4 mt-5">
      <h2 className="mb-2">My Favorites</h2>
      <div className="row g-3">
        {favorites.length < 1 ? (
          <div className="col-12 text-center mt-5">
            <h3>No favorites found</h3>
          </div>
        ) : (
          favorites.map((c) => (
            <div className="col-md-4" key={c.cca3 || c.name.common}>
              <CountryCard country={c} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Favorites;

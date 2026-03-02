import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext({
  ids: [],
  addFavorite: (id) => {},
  removeFavorite: (id) => {},
});

function FavoritesContextProvider({ children }) {
  const [favoriteMealIds, setFavoriteMealIds] = useState([]);

  const addFavorite = (id) => {
    setFavoriteMealIds((currentIds) => [...currentIds, id]);
  };

  const removeFavorite = (id) => {
    setFavoriteMealIds((currentIds) =>
      currentIds.filter((mealId) => mealId !== id),
    );
  };

  const values = {
    ids: favoriteMealIds,
    addFavorite,
    removeFavorite,
  };

  return <FavoritesContext value={values}>{children}</FavoritesContext>;
}
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error(
      "useFavorites must be used within a FavoritesContextProvider",
    );
  }
  return context;
};

export default FavoritesContextProvider;

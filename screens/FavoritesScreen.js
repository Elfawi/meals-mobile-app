import { StyleSheet, View, Text } from "react-native";
// import { useFavorites } from "../store/context/favorites-conext";
import { useSelector } from "react-redux";
import MealsList from "../components/MealsList/MealsList";
import { MEALS } from "../data/dummy-data";
import { selectFavoriteIds } from "../store/redux/favorites";
function FavoritesScreen() {
  // const { ids } = useFavorites();
  const ids = useSelector(selectFavoriteIds);

  const favMeals = MEALS.filter((meal) => ids.includes(meal.id));
  if (favMeals.length === 0) {
    return (
      <View style={styles.rootContainer}>
        <Text style={styles.text}>No favorites found</Text>
      </View>
    );
  }
  return <MealsList items={favMeals} />;
}

export default FavoritesScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
});

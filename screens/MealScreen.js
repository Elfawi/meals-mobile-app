import { useLayoutEffect } from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { MEALS } from "../data/dummy-data";
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";
import IconButton from "../components/IconButton";
// import { useFavorites } from "../store/context/favorites-conext";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  removeFavorite,
  selectFavoriteIds,
} from "../store/redux/favorites";
const MealScreen = ({ route, navigation }) => {
  // const { ids, addFavorite, removeFavorite } = useFavorites();
  const ids = useSelector(selectFavoriteIds);
  const dispatch = useDispatch();
  const mealId = route.params.mealId;
  const meal = MEALS.find((meal) => meal.id === mealId);

  const isFavorite = ids.includes(mealId);

  const handleToggleFavorite = () => {
    if (isFavorite) dispatch(removeFavorite(mealId));
    else dispatch(addFavorite(mealId));
  };
  useLayoutEffect(() => {
    navigation.setOptions({
      title: meal.title,
      headerRight: () => (
        <IconButton
          color="white"
          icon={isFavorite ? "star" : "star-outline"}
          onPress={handleToggleFavorite}
        />
      ),
    });
  }, [navigation, meal, ids]);
  return (
    <ScrollView style={styles.rootContainer}>
      <Image style={styles.image} source={{ uri: meal.imageUrl }} />
      <Text style={styles.title}>{meal.title}</Text>
      <MealDetails
        duration={meal.duration}
        complexity={meal.complexity}
        affordability={meal.affordability}
        textStyle={styles.detailText}
      />
      <View style={styles.listContainer}>
        <Subtitle>Ingredients</Subtitle>
        <List data={meal.ingredients} />
        <Subtitle>Steps</Subtitle>
        <List data={meal.steps} />
      </View>
    </ScrollView>
  );
};
export default MealScreen;

const styles = StyleSheet.create({
  rootContainer: {
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 350,
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    margin: 8,
    textAlign: "center",
    color: "white",
  },
  detailText: {
    color: "white",
  },
  listContainer: {
    width: "80%",
    marginHorizontal: "auto",
  },
});

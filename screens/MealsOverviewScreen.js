import { MEALS } from "../data/dummy-data";
import { CATEGORIES } from "../data/dummy-data";
import { useLayoutEffect } from "react";
import MealsList from "../components/MealsList/MealsList";
const MealsOverviewScreen = ({ route, navigation }) => {
  const catId = route.params.categoryId;

  useLayoutEffect(() => {
    const category = CATEGORIES.find((category) => category.id === catId);
    navigation.setOptions({
      title: category.title,
      headerTitleStyle: {
        color: category.color,
      },
    });
  }, [navigation, catId]);
  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.includes(catId);
  });
  return <MealsList items={displayedMeals} />;
};

export default MealsOverviewScreen;

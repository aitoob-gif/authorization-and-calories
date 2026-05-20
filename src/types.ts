export interface IUser {
  email: string | null;
  id: string;
}

export interface MealEntry {
  id?: string;
  userId: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner';
  mealName: string;
  mealId: string;
  calories: number;
  date: string;
}

export interface ApiMeal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string;
  [key: string]: string | null;
}

export interface ApiCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface FirebaseUser {
  email: string;
  id: string;
}
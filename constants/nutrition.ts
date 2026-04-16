export interface Ingredient {
  id: string;
  name: string;
  category: 'protein' | 'carb' | 'veg';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export const PROTEINS: Ingredient[] = [
  { id: 'p1', name: 'Grilled Chicken Breast', category: 'protein', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
  { id: 'p2', name: 'Atlantic Salmon', category: 'protein', calories: 208, protein: 20, carbs: 0, fats: 13 },
  { id: 'p3', name: 'Plant-based Tempeh', category: 'protein', calories: 193, protein: 19, carbs: 9, fats: 11 },
  { id: 'p4', name: 'Grass-Fed Beef', category: 'protein', calories: 250, protein: 26, carbs: 0, fats: 15 },
  { id: 'p5', name: 'Lean Turkey Meatballs', category: 'protein', calories: 180, protein: 24, carbs: 3, fats: 8 },
  { id: 'p6', name: 'Baked Tofu', category: 'protein', calories: 144, protein: 15, carbs: 3, fats: 8 },
];

export const CARBS: Ingredient[] = [
  { id: 'c1', name: 'Brown Rice', category: 'carb', calories: 111, protein: 2.6, carbs: 23, fats: 0.9 },
  { id: 'c2', name: 'Sweet Potato Mash', category: 'carb', calories: 86, protein: 1.6, carbs: 20, fats: 0.1 },
  { id: 'c3', name: 'Quinoa', category: 'carb', calories: 120, protein: 4.4, carbs: 21, fats: 1.9 },
  { id: 'c4', name: 'Whole Wheat Pasta', category: 'carb', calories: 124, protein: 5.3, carbs: 26, fats: 0.5 },
  { id: 'c5', name: 'Roasted Butternut Squash', category: 'carb', calories: 45, protein: 1, carbs: 11, fats: 0.1 },
  { id: 'c6', name: 'Black Beans', category: 'carb', calories: 132, protein: 8.8, carbs: 23, fats: 0.5 },
];

export const VEGGIES: Ingredient[] = [
  { id: 'v1', name: 'Steamed Broccoli', category: 'veg', calories: 34, protein: 2.8, carbs: 7, fats: 0.4 },
  { id: 'v2', name: 'Roasted Asparagus', category: 'veg', calories: 20, protein: 2.2, carbs: 3.9, fats: 0.1 },
  { id: 'v3', name: 'Sautéed Kale', category: 'veg', calories: 49, protein: 4.3, carbs: 8.8, fats: 0.9 },
  { id: 'v4', name: 'Mixed Bell Peppers', category: 'veg', calories: 20, protein: 0.9, carbs: 4.6, fats: 0.2 },
  { id: 'v5', name: 'Green Beans', category: 'veg', calories: 31, protein: 1.8, carbs: 7, fats: 0.2 },
  { id: 'v6', name: 'Roasted Brussels Sprouts', category: 'veg', calories: 43, protein: 3.4, carbs: 9, fats: 0.3 },
];

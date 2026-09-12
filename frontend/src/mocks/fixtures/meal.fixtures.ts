import type { Meal, MealItem } from '../../types/meal'

const mealList: Meal[] = [
  {
    id: 'meal-1',
    name: 'Pasta Night',
    description: 'Classic Italian pasta dinner for the family.',
    notes: null,
    mealTypeName: 'dinner',
    isMultiDayMeal: false,
    ownerUserId: 'user-1',
    createdAt: '2026-01-15T12:00:00Z',
    updatedAt: '2026-01-15T12:00:00Z',
  },
  {
    id: 'meal-2',
    name: 'Weekend Brunch',
    description: 'Lazy weekend morning spread.',
    notes: 'Make extra for leftovers.',
    mealTypeName: 'breakfast',
    isMultiDayMeal: false,
    ownerUserId: 'user-1',
    createdAt: '2026-01-16T12:00:00Z',
    updatedAt: '2026-01-16T12:00:00Z',
  },
  {
    id: 'meal-3',
    name: 'Taco Tuesday',
    description: 'Build-your-own taco bar.',
    notes: null,
    mealTypeName: 'dinner',
    isMultiDayMeal: false,
    ownerUserId: 'user-1',
    createdAt: '2026-01-17T12:00:00Z',
    updatedAt: '2026-01-17T12:00:00Z',
  },
  {
    id: 'meal-4',
    name: 'Soup & Salad',
    description: 'Light weekday lunch.',
    notes: null,
    mealTypeName: 'lunch',
    isMultiDayMeal: false,
    ownerUserId: 'user-1',
    createdAt: '2026-01-18T12:00:00Z',
    updatedAt: '2026-01-18T12:00:00Z',
  },
]

const mealItemsMap: Record<string, MealItem[]> = {
  'meal-1': [
    { id: 'mealitem-1', mealId: 'meal-1', name: 'Pasta Primavera', recipeId: 'recipe-1', itemTypeName: 'recipe', createdAt: '2026-01-15T12:00:00Z', updatedAt: '2026-01-15T12:00:00Z' },
    { id: 'mealitem-2', mealId: 'meal-1', name: 'Garlic bread', recipeId: null, itemTypeName: 'homemade', createdAt: '2026-01-15T12:00:00Z', updatedAt: '2026-01-15T12:00:00Z' },
    { id: 'mealitem-3', mealId: 'meal-1', name: 'Sparkling water', recipeId: null, itemTypeName: 'store_bought', createdAt: '2026-01-15T12:00:00Z', updatedAt: '2026-01-15T12:00:00Z' },
  ],
  'meal-2': [
    { id: 'mealitem-4', mealId: 'meal-2', name: 'Avocado Toast', recipeId: 'recipe-3', itemTypeName: 'recipe', createdAt: '2026-01-16T12:00:00Z', updatedAt: '2026-01-16T12:00:00Z' },
    { id: 'mealitem-5', mealId: 'meal-2', name: 'Orange juice', recipeId: null, itemTypeName: 'store_bought', createdAt: '2026-01-16T12:00:00Z', updatedAt: '2026-01-16T12:00:00Z' },
  ],
  'meal-3': [
    { id: 'mealitem-6', mealId: 'meal-3', name: 'Taco shells', recipeId: null, itemTypeName: 'store_bought', createdAt: '2026-01-17T12:00:00Z', updatedAt: '2026-01-17T12:00:00Z' },
    { id: 'mealitem-7', mealId: 'meal-3', name: 'Seasoned beef', recipeId: null, itemTypeName: 'homemade', createdAt: '2026-01-17T12:00:00Z', updatedAt: '2026-01-17T12:00:00Z' },
  ],
  'meal-4': [
    { id: 'mealitem-8', mealId: 'meal-4', name: 'Chicken Soup', recipeId: 'recipe-2', itemTypeName: 'recipe', createdAt: '2026-01-18T12:00:00Z', updatedAt: '2026-01-18T12:00:00Z' },
  ],
}

export const mealFixtures = {
  list: mealList,
  detail: (id: string): Meal => mealList.find(m => m.id === id) ?? mealList[0],
  items: (mealId: string): MealItem[] => mealItemsMap[mealId] ?? [],
}

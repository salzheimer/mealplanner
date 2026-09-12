import type { MealType, ItemType } from './shared'

export interface Meal {
  id: string
  name: string | null
  description: string | null
  notes: string | null
  mealTypeName: MealType
  isMultiDayMeal: boolean
  ownerUserId: string
  createdAt: string
  updatedAt: string
}

export interface MealItem {
  id: string
  mealId: string
  name: string | null
  recipeId: string | null
  itemTypeName: ItemType
  createdAt: string
  updatedAt: string
}

export interface CreateMeal {
  name?: string
  description?: string
  notes?: string
  mealTypeName: MealType
  isMultiDayMeal?: boolean
}

export interface UpdateMeal extends CreateMeal {
  id: string
}

export interface CreateMealItem {
  name?: string
  recipeId?: string
  itemTypeName: ItemType
}

export interface UpdateMealItem extends CreateMealItem {
  id: string
}

import { apiFetch } from './apiClient'
import type { Meal, MealItem, CreateMeal, UpdateMeal, CreateMealItem, UpdateMealItem } from '../types/meal'
import type { ResourcePermission, ShareRequest } from '../types/shared'

export const mealService = {
  list: () => apiFetch<Meal[]>('/api/meal'),
  sharedWithMe: () => apiFetch<Meal[]>('/api/meal/shared-with-me'),
  get: (id: string) => apiFetch<Meal>(`/api/meal/${id}`),
  create: (data: CreateMeal) => apiFetch<Meal>('/api/meal', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: UpdateMeal) => apiFetch<Meal>(`/api/meal/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiFetch<void>(`/api/meal/${id}`, { method: 'DELETE' }),
  clone: (id: string) => apiFetch<Meal>(`/api/meal/${id}/clone`, { method: 'POST' }),

  items: {
    list: (mealId: string) => apiFetch<MealItem[]>(`/api/meal/${mealId}/items`),
    create: (mealId: string, data: CreateMealItem) =>
      apiFetch<MealItem>(`/api/meal/${mealId}/items`, { method: 'POST', body: JSON.stringify(data) }),
    update: (data: UpdateMealItem) =>
      apiFetch<MealItem>('/api/meal/items', { method: 'PUT', body: JSON.stringify(data) }),
    delete: (mealItemId: string) => apiFetch<void>(`/api/meal/items/${mealItemId}`, { method: 'DELETE' }),
  },

  shares: {
    list: (mealId: string) => apiFetch<ResourcePermission[]>(`/api/meal/${mealId}/shares`),
    grant: (mealId: string, data: ShareRequest) =>
      apiFetch<void>(`/api/meal/${mealId}/share`, { method: 'POST', body: JSON.stringify(data) }),
    revoke: (mealId: string, shareId: string) =>
      apiFetch<void>(`/api/meal/${mealId}/shares/${shareId}`, { method: 'DELETE' }),
  },
}

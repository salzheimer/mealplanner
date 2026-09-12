import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mealService } from '../services/mealService'
import { queryKeys } from '../utils/queryKeys'
import type { CreateMeal, UpdateMeal, CreateMealItem, UpdateMealItem } from '../types/meal'

export function useMeals() {
  return useQuery({
    queryKey: queryKeys.meals.all,
    queryFn: mealService.list,
  })
}

export function useSharedMeals() {
  return useQuery({
    queryKey: queryKeys.meals.sharedWithMe,
    queryFn: mealService.sharedWithMe,
  })
}

export function useMeal(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.meals.detail(id ?? ''),
    queryFn: () => mealService.get(id!),
    enabled: id !== undefined,
  })
}

export function useCreateMeal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateMeal) => mealService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.meals.all }),
  })
}

export function useUpdateMeal(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: UpdateMeal) => mealService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.meals.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.meals.detail(id) })
    },
  })
}

export function useDeleteMeal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => mealService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.meals.all }),
  })
}

export function useMealItems(mealId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.meals.items(mealId ?? ''),
    queryFn: () => mealService.items.list(mealId!),
    enabled: mealId !== undefined,
  })
}

export function useCreateMealItem(mealId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateMealItem) => mealService.items.create(mealId, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.meals.items(mealId) }),
  })
}

export function useUpdateMealItem(mealId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: UpdateMealItem) => mealService.items.update(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.meals.items(mealId) }),
  })
}

export function useDeleteMealItem(mealId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (mealItemId: string) => mealService.items.delete(mealItemId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.meals.items(mealId) }),
  })
}

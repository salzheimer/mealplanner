import { apiFetch } from './apiClient'
import type {
  RecipeSummary,
  RecipeDetail,
  CreateRecipe,
  UpdateRecipe,
  RecipeIngredient,
  CreateRecipeIngredient,
  UpdateRecipeIngredient,
  RecipeInstruction,
  CreateRecipeInstruction,
  UpdateRecipeInstruction,
} from '../types/recipe'

export const recipeService = {
  list: () => apiFetch<RecipeSummary[]>('/api/recipes'),
  sharedWithMe: () => apiFetch<RecipeSummary[]>('/api/recipes/shared-with-me'),
  get: (id: string) => apiFetch<RecipeDetail>(`/api/recipes/${id}`),
  create: (data: CreateRecipe) => apiFetch<RecipeDetail>('/api/recipes', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: UpdateRecipe) => apiFetch<RecipeDetail>(`/api/recipes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiFetch<void>(`/api/recipes/${id}`, { method: 'DELETE' }),
  clone: (id: string) => apiFetch<RecipeDetail>(`/api/recipes/${id}/clone`, { method: 'POST' }),

  ingredients: {
    list: (recipeId: string) => apiFetch<RecipeIngredient[]>(`/api/recipes/${recipeId}/ingredients`),
    create: (recipeId: string, data: CreateRecipeIngredient) =>
      apiFetch<RecipeIngredient>(`/api/recipes/${recipeId}/ingredients`, { method: 'POST', body: JSON.stringify(data) }),
    update: (recipeId: string, ingredientId: string, data: UpdateRecipeIngredient) =>
      apiFetch<RecipeIngredient>(`/api/recipes/${recipeId}/ingredients/${ingredientId}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (recipeId: string, ingredientId: string) =>
      apiFetch<void>(`/api/recipes/${recipeId}/ingredients/${ingredientId}`, { method: 'DELETE' }),
  },

  instructions: {
    list: (recipeId: string) => apiFetch<RecipeInstruction[]>(`/api/recipes/${recipeId}/instructions`),
    create: (recipeId: string, data: CreateRecipeInstruction) =>
      apiFetch<RecipeInstruction>(`/api/recipes/${recipeId}/instructions`, { method: 'POST', body: JSON.stringify(data) }),
    update: (recipeId: string, instructionId: string, data: UpdateRecipeInstruction) =>
      apiFetch<RecipeInstruction>(`/api/recipes/${recipeId}/instructions/${instructionId}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (recipeId: string, instructionId: string) =>
      apiFetch<void>(`/api/recipes/${recipeId}/instructions/${instructionId}`, { method: 'DELETE' }),
  },

  shares: {
    list: (recipeId: string) => apiFetch<import('../types/shared').ResourcePermission[]>(`/api/recipes/${recipeId}/shares`),
    grant: (recipeId: string, data: import('../types/shared').ShareRequest) =>
      apiFetch<void>(`/api/recipes/${recipeId}/share`, { method: 'POST', body: JSON.stringify(data) }),
    revoke: (recipeId: string, shareId: string) =>
      apiFetch<void>(`/api/recipes/${recipeId}/shares/${shareId}`, { method: 'DELETE' }),
  },
}

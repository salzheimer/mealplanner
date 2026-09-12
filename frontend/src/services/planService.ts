import { apiFetch } from './apiClient'
import type {
  PlanSummary,
  PlanDetail,
  MealPlan,
  MealItemPlan,
  PlanShare,
  CreatePlan,
  UpdatePlan,
  CreateMealPlan,
  UpdateMealPlan,
  CreateMealItemPlan,
  UpdateMealItemPlan,
  CreatePlanShare,
  UpdatePlanShare,
} from '../types/plan'

export const planService = {
  list: () => apiFetch<PlanSummary[]>('/api/plans'),
  sharedWithMe: () => apiFetch<PlanSummary[]>('/api/plans/shared-with-me'),
  get: (id: string) => apiFetch<PlanDetail>(`/api/plans/${id}`),
  create: (data: CreatePlan) => apiFetch<PlanSummary>('/api/plans', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: UpdatePlan) => apiFetch<PlanSummary>(`/api/plans/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiFetch<void>(`/api/plans/${id}`, { method: 'DELETE' }),

  shares: {
    list: (planId: string) => apiFetch<PlanShare[]>(`/api/plans/${planId}/shares`),
    grant: (data: CreatePlanShare) =>
      apiFetch<PlanShare>('/api/plans/shares', { method: 'POST', body: JSON.stringify(data) }),
    update: (planId: string, shareId: string, data: UpdatePlanShare) =>
      apiFetch<PlanShare>(`/api/plans/${planId}/shares/${shareId}`, { method: 'PUT', body: JSON.stringify(data) }),
    revoke: (planId: string, shareId: string) =>
      apiFetch<void>(`/api/plans/${planId}/shares/${shareId}`, { method: 'DELETE' }),
  },
}

export const mealPlanService = {
  getById: (id: string) => apiFetch<MealPlan>(`/api/mealplan/${id}`),
  byDateRange: (startDate: string, endDate: string) =>
    apiFetch<MealPlan[]>(`/api/mealplan/date-range?startDate=${startDate}&endDate=${endDate}`),
  create: (data: CreateMealPlan) => apiFetch<MealPlan>('/api/mealplan', { method: 'POST', body: JSON.stringify(data) }),
  update: (data: UpdateMealPlan) => apiFetch<MealPlan>('/api/mealplan', { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiFetch<void>(`/api/mealplan/${id}`, { method: 'DELETE' }),

  items: {
    list: (mealPlanId: string) => apiFetch<MealItemPlan[]>(`/api/mealplan/${mealPlanId}/mealitems`),
    create: (mealPlanId: string, data: CreateMealItemPlan) =>
      apiFetch<MealItemPlan>(`/api/mealplan/${mealPlanId}/mealitems`, { method: 'POST', body: JSON.stringify(data) }),
    update: (mealPlanId: string, mealItemId: string, data: UpdateMealItemPlan) =>
      apiFetch<MealItemPlan>(`/api/mealplan/${mealPlanId}/mealitems/${mealItemId}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (mealItemPlanId: string) => apiFetch<void>(`/api/mealplan/mealitem/${mealItemPlanId}`, { method: 'DELETE' }),
  },
}

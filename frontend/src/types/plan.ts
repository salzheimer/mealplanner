import type { ItemStatus } from './shared'

export interface PlanSummary {
  id: string
  name: string | null
  startDate: string
  endDate: string | null
  ownerUserId: string
  createdAt: string
  updatedAt: string
}

export interface PlanDetail extends PlanSummary {
  mealPlans: MealPlan[]
}

export interface MealPlan {
  id: string
  mealId: string
  planId: string
  serveDate: string | null
  endDate: string | null
  addedByUserId: string
  createdAt: string
  updatedAt: string
}

export interface MealItemPlan {
  id: string
  mealPlanId: string
  mealItemId: string
  assignedToUser: string | null
  assignedToGuestName: string | null
  statusTypeName: ItemStatus
  notes: string | null
  createdAt: string
  updatedAt: string
}

export interface PlanShare {
  id: string
  planId: string
  sharedWithUserId: string
  permission: string
  createdAt: string
}

export interface CreatePlan {
  name?: string
  startDate: string
  endDate?: string
}

export interface UpdatePlan extends CreatePlan {
  id: string
}

export interface CreateMealPlan {
  mealId: string
  planId: string
  serveDate?: string
  endDate?: string
}

export interface UpdateMealPlan {
  id: string
  serveDate?: string
  endDate?: string
}

export interface CreateMealItemPlan {
  mealItemId: string
  assignedToUser?: string
  assignedToGuestName?: string
  statusTypeName?: ItemStatus
  notes?: string
}

export interface UpdateMealItemPlan {
  id: string
  assignedToUser?: string
  assignedToGuestName?: string
  statusTypeName?: ItemStatus
  notes?: string
}

export interface CreatePlanShare {
  planId: string
  sharedWithUserId: string
  permission: string
}

export interface UpdatePlanShare {
  permission: string
}

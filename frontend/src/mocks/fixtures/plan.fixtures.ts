import type { PlanSummary, PlanDetail, MealPlan, MealItemPlan } from '../../types/plan'

const planList: PlanSummary[] = [
  {
    id: 'plan-1',
    name: 'Week of May 19',
    startDate: '2026-05-19',
    endDate: '2026-05-25',
    ownerUserId: 'user-1',
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
  {
    id: 'plan-2',
    name: 'Family BBQ Weekend',
    startDate: '2026-05-23',
    endDate: '2026-05-24',
    ownerUserId: 'user-1',
    createdAt: '2026-05-20T10:00:00Z',
    updatedAt: '2026-05-20T10:00:00Z',
  },
]

const mealPlanList: MealPlan[] = [
  {
    id: 'mealplan-1',
    mealId: 'meal-1',
    planId: 'plan-1',
    serveDate: '2026-05-20',
    endDate: null,
    addedByUserId: 'user-1',
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
  {
    id: 'mealplan-2',
    mealId: 'meal-2',
    planId: 'plan-1',
    serveDate: '2026-05-21',
    endDate: null,
    addedByUserId: 'user-1',
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
  {
    id: 'mealplan-3',
    mealId: 'meal-3',
    planId: 'plan-1',
    serveDate: '2026-05-22',
    endDate: null,
    addedByUserId: 'user-1',
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
  {
    id: 'mealplan-4',
    mealId: 'meal-4',
    planId: 'plan-1',
    serveDate: '2026-05-23',
    endDate: null,
    addedByUserId: 'user-1',
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
]

const mealItemPlanList: MealItemPlan[] = [
  {
    id: 'mealitemplan-1',
    mealPlanId: 'mealplan-1',
    mealItemId: 'mealitem-1',
    assignedToUser: 'user-1',
    assignedToGuestName: null,
    statusTypeName: 'confirmed',
    notes: null,
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
  {
    id: 'mealitemplan-2',
    mealPlanId: 'mealplan-1',
    mealItemId: 'mealitem-2',
    assignedToUser: null,
    assignedToGuestName: null,
    statusTypeName: 'pending',
    notes: null,
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-18T10:00:00Z',
  },
]

export const planFixtures = {
  list: planList,
  detail: (id: string): PlanDetail => {
    const plan = planList.find(p => p.id === id) ?? planList[0]
    return { ...plan, mealPlans: mealPlanList.filter(mp => mp.planId === plan.id) }
  },
  mealPlans: mealPlanList,
  mealPlansByPlan: (planId: string): MealPlan[] => mealPlanList.filter(mp => mp.planId === planId),
  mealPlansByDateRange: (startDate: string, endDate: string): MealPlan[] =>
    mealPlanList.filter(mp => {
      if (!mp.serveDate) return false
      return mp.serveDate >= startDate && mp.serveDate <= endDate
    }),
  mealItemPlans: (mealPlanId: string): MealItemPlan[] =>
    mealItemPlanList.filter(mip => mip.mealPlanId === mealPlanId),
}

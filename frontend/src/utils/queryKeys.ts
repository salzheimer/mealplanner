export const queryKeys = {
  recipes: {
    all: ['recipes'] as const,
    detail: (id: string) => ['recipes', id] as const,
    ingredients: (id: string) => ['recipes', id, 'ingredients'] as const,
    instructions: (id: string) => ['recipes', id, 'instructions'] as const,
    sharedWithMe: ['recipes', 'shared-with-me'] as const,
  },
  meals: {
    all: ['meals'] as const,
    detail: (id: string) => ['meals', id] as const,
    items: (id: string) => ['meals', id, 'items'] as const,
    sharedWithMe: ['meals', 'shared-with-me'] as const,
  },
  plans: {
    all: ['plans'] as const,
    detail: (id: string) => ['plans', id] as const,
    shares: (id: string) => ['plans', id, 'shares'] as const,
    sharedWithMe: ['plans', 'shared-with-me'] as const,
    byDateRange: (startDate: string, endDate: string) => ['plans', 'date-range', startDate, endDate] as const,
  },
  mealPlans: {
    all: ['mealplans'] as const,
    detail: (id: string) => ['mealplans', id] as const,
    byDateRange: (startDate: string, endDate: string) => ['mealplans', 'date-range', startDate, endDate] as const,
    byPlan: (planId: string) => ['mealplans', 'plan', planId] as const,
    items: (mealPlanId: string) => ['mealplans', mealPlanId, 'items'] as const,
  },
} as const

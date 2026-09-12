const DISPLAY_LABELS: Record<string, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack: 'Snack',
  recipe: 'Recipe',
  homemade: 'Homemade',
  store_bought: 'Store-bought',
  confirmed: 'Confirmed',
  pending: 'Pending',
  unknown: 'Unknown',
  view: 'View',
  edit: 'Edit',
  comment: 'Comment',
  manage: 'Manage',
  user: 'User',
  group: 'Group',
  plan: 'Plan',
  meal: 'Meal',
}

export function displayLabel(value: string): string {
  return DISPLAY_LABELS[value] ?? value
}

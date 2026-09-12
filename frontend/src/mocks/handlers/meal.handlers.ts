import { http, HttpResponse } from 'msw'
import { mealFixtures } from '../fixtures/meal.fixtures'
import type { CreateMeal, UpdateMeal, CreateMealItem, UpdateMealItem } from '../../types/meal'

export const mealHandlers = [
  // GET /api/meal — not yet implemented in backend; mocked here to unblock frontend development
  // TODO: remove this handler when the real GET /api/meal endpoint ships
  http.get('/api/meal', () => {
    return HttpResponse.json(mealFixtures.list)
  }),

  http.get('/api/meal/shared-with-me', () => {
    return HttpResponse.json([])
  }),

  http.get('/api/meal/:id', ({ params }) => {
    return HttpResponse.json(mealFixtures.detail(params.id as string))
  }),

  http.post('/api/meal', async ({ request }) => {
    const body = await request.json() as CreateMeal
    const newMeal = {
      ...mealFixtures.list[0],
      ...body,
      id: 'meal-99',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return HttpResponse.json(newMeal, { status: 201 })
  }),

  http.put('/api/meal', async ({ request }) => {
    const body = await request.json() as UpdateMeal
    const existing = mealFixtures.detail(body.id)
    return HttpResponse.json({ ...existing, ...body, updatedAt: new Date().toISOString() })
  }),

  http.delete('/api/meal/:id', () => {
    return new HttpResponse(null, { status: 204 })
  }),

  http.post('/api/meal/:mealId/clone', ({ params }) => {
    const original = mealFixtures.detail(params.mealId as string)
    return HttpResponse.json({ ...original, id: 'meal-100', name: `${original.name} (copy)` }, { status: 201 })
  }),

  http.get('/api/meal/:mealId/shares', () => {
    return HttpResponse.json([])
  }),

  http.post('/api/meal/:mealId/share', () => {
    return new HttpResponse(null, { status: 204 })
  }),

  http.delete('/api/meal/:mealId/shares/:shareId', () => {
    return new HttpResponse(null, { status: 204 })
  }),

  // Meal items
  http.get('/api/meal/:mealId/items', ({ params }) => {
    return HttpResponse.json(mealFixtures.items(params.mealId as string))
  }),

  http.post('/api/meal/:mealId/items', async ({ params, request }) => {
    const body = await request.json() as CreateMealItem
    const newItem = {
      id: 'mealitem-200',
      mealId: params.mealId as string,
      name: body.name ?? null,
      recipeId: body.recipeId ?? null,
      itemTypeName: body.itemTypeName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    return HttpResponse.json(newItem, { status: 201 })
  }),

  http.put('/api/meal/items', async ({ request }) => {
    const body = await request.json() as UpdateMealItem
    const allItems = mealFixtures.list.flatMap(m => mealFixtures.items(m.id))
    const existing = allItems.find(i => i.id === body.id) ?? allItems[0]
    return HttpResponse.json({ ...existing, ...body, updatedAt: new Date().toISOString() })
  }),

  http.delete('/api/meal/items/:mealItemId', () => {
    return new HttpResponse(null, { status: 204 })
  }),
]

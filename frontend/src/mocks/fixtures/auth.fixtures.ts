import type { AuthUser, LoginResponse } from '../../types/auth'

export const authFixtures = {
  user: {
    id: '00000000-0000-0000-0000-000000000001',
    email: 'test@example.com',
    displayName: 'Test User',
  } satisfies AuthUser,

  loginResponse: {
    accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwMDAwMDAwMC0wMDAwLTAwMDAtMDAwMC0wMDAwMDAwMDAwMDEiLCJlbWFpbCI6InRlc3RAZXhhbXBsZS5jb20iLCJkaXNwbGF5TmFtZSI6IlRlc3QgVXNlciIsImp0aSI6ImFiYzEyMyIsImlzcyI6Im1lYWxwbGFubmVyIiwiYXVkIjoibWVhbHBsYW5uZXItY2xpZW50IiwiZXhwIjo5OTk5OTk5OTk5fQ.signature',
    refreshToken: 'mock-refresh-token-abc123',
    tokenType: 'Bearer',
    expiresInSeconds: 900,
  } satisfies LoginResponse,
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'
export type ItemType = 'recipe' | 'homemade' | 'store_bought'
export type ItemStatus = 'confirmed' | 'pending' | 'unknown'
export type Permission = 'view' | 'edit' | 'comment' | 'manage'
export type SubjectType = 'user' | 'group'
export type ResourceType = 'recipe' | 'meal' | 'plan'

export interface ResourcePermission {
  id: string
  resourceType: ResourceType
  resourceId: string
  subjectType: SubjectType
  subjectId: string
  permission: Permission
  grantedBy: string
  grantedAt: string
  expiresAt: string | null
}

export interface ShareRequest {
  subjectType: SubjectType
  subjectId: string
  permission: Permission
}

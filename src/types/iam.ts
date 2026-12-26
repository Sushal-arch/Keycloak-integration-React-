export type Role = 'employee' | 'manager' | 'admin'
export type AuthStatus = 'Unauthenticated' | 'Authenticated' | 'Loading' | 'Error'
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected'
export type LifecycleStatus = 'Active' | 'Onboarding' | 'Role Changed' | 'Offboarding'

export interface JwtClaims {
  sub: string
  preferred_username: string
  email: string
  roles: Role[]
  iat: number
  exp: number
}

export interface Employee {
  id: string
  name: string
  initials: string
  title: string
  department: string
  location: string
  email: string
  manager: string
  startDate: string
  salary?: string
  lifecycle: LifecycleStatus
  role: Role
}

export interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  type: string
  start: string
  end: string
  days: number
  note: string
  status: LeaveStatus
}

export interface AuditEvent {
  id: string
  actor: string
  action: string
  target: string
  timestamp: string
  outcome: 'Allowed' | 'Denied'
}

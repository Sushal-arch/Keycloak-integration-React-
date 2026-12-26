import type { AuditEvent, LeaveRequest, LifecycleStatus } from '../types/iam'

export interface EmployeeBusinessData {
  employeeId: string
  email: string          // lookup key matching Keycloak email
  name: string           // display name for directory / HR views
  initials: string       // avatar initials for directory
  title: string
  department: string
  location: string
  manager: string
  startDate: string
  salary?: string
  lifecycle: LifecycleStatus
}

export const employeeBusinessData: EmployeeBusinessData[] = [
 { employeeId: 'emp-2001', email: 'hello@gmail.com', name: 'Hello Test', initials: 'HT', title: 'Software Engineer', department: 'Engineering', location: 'Kathmandu, NP', manager: 'Jon Bell', startDate: '01 Jan 2024', salary: '$100,000', lifecycle: 'Active' },
  { employeeId: 'emp-1088', email: 'hari@gmail.com', name: 'Hari Prasad', initials: 'HP', title: 'Design Manager', department: 'Product Design', location: 'New York, US', manager: 'Rhea Patel', startDate: '08 Sep 2019', salary: '$164,000', lifecycle: 'Active' },
  { employeeId: 'emp-1117', email: 'sita@gmail.com', name: 'Sita Kumari', initials: 'SK', title: 'Admin', department: 'People Operations', location: 'London, UK', manager: 'CEO', startDate: '22 May 2022', salary: '$142,000', lifecycle: 'Role Changed' },
  { employeeId: 'emp-1164', email: 'diego.morales@northstar.io', name: 'Diego Morales', initials: 'DM', title: 'Product Designer', department: 'Product Design', location: 'Austin, US', manager: 'Jon Bell', startDate: '02 Jan 2024', salary: '$118,000', lifecycle: 'Onboarding' },
  { employeeId: 'emp-1203', email: 'leila.haddad@northstar.io', name: 'Leila Haddad', initials: 'LH', title: 'People Operations Partner', department: 'People', location: 'Paris, FR', manager: 'Rhea Patel', startDate: '17 Jun 2020', salary: '$136,000', lifecycle: 'Active' },
]

export const initialLeaveRequests: LeaveRequest[] = [
  { id: 'lv-218', employeeId: 'emp-1117', employeeName: 'Amara Okafor', type: 'Annual leave', start: '18 Dec 2026', end: '23 Dec 2026', days: 4, note: 'Family visit in Oxford', status: 'Pending' },
  { id: 'lv-219', employeeId: 'emp-1164', employeeName: 'Diego Morales', type: 'Personal day', start: '07 Jan 2027', end: '07 Jan 2027', days: 1, note: 'Appointment', status: 'Pending' },
  { id: 'lv-213', employeeId: 'emp-1042', employeeName: 'Maya Chen', type: 'Annual leave', start: '09 Nov 2026', end: '13 Nov 2026', days: 5, note: 'Recharge', status: 'Approved' },
]

export const auditEvents: AuditEvent[] = [
  { id: 'au-1', actor: 'maya.chen', action: 'Viewed profile', target: 'emp-1042', timestamp: '16 Dec · 21:58', outcome: 'Allowed' },
  { id: 'au-2', actor: 'jon.bell', action: 'Approved leave', target: 'lv-213', timestamp: '16 Dec · 21:42', outcome: 'Allowed' },
  { id: 'au-3', actor: 'unknown', action: 'Requested salary data', target: 'compensation/*', timestamp: '16 Dec · 20:17', outcome: 'Denied' },
  { id: 'au-4', actor: 'leila.haddad', action: 'Role change', target: 'emp-1117', timestamp: '16 Dec · 18:03', outcome: 'Allowed' },
]
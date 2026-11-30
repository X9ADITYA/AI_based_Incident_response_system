import { mockDelay, applyFilters, paginatedResult } from './client'
import { mockCandidates } from './mock/data'
import type { Candidate, FilterParams, PaginatedResponse } from '@/types'

let _candidates = [...mockCandidates]

export async function fetchCandidates(params: FilterParams = {}): Promise<PaginatedResponse<Candidate>> {
  await mockDelay()
  const filtered = applyFilters(_candidates as unknown as Record<string, unknown>[], params) as unknown as Candidate[]
  return paginatedResult(filtered, params.page, params.pageSize)
}

export async function fetchCandidateById(id: string): Promise<Candidate> {
  await mockDelay()
  const item = _candidates.find((c) => c.id === id)
  if (!item) throw new Error(`Candidate ${id} not found`)
  return structuredClone(item)
}

export async function inviteCandidate(data: { name: string; email: string; assessmentId: string }): Promise<Candidate> {
  await mockDelay()
  if (!data.name.trim()) throw new Error('Candidate name is required')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error('Enter a valid email address')
  if (!data.assessmentId) throw new Error('Select an assessment')
  if (_candidates.some((candidate) => candidate.email.toLowerCase() === data.email.trim().toLowerCase())) {
    throw new Error('A candidate with this email already exists')
  }
  const newCandidate: Candidate = {
    id: `cand-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    avatar: null,
    phone: '',
    role: '',
    company: '',
    location: '',
    status: 'invited',
    assessmentsTaken: 0,
    avgScore: 0,
    skills: [],
    results: [],
    lastActivity: new Date().toISOString(),
    invitedAt: new Date().toISOString(),
    tags: [],
    linkedIn: null,
    experience: 0,
  }
  _candidates = [newCandidate, ..._candidates]
  return structuredClone(newCandidate)
}

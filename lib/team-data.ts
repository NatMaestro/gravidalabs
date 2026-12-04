export interface LeadershipMember {
  id: string
  name: string
  role: string
  /** Short biography for UI cards */
  bio: string
  /** Larger story for founders */
  longBio?: string
  portraitSrc: string
  initials: string
  founder?: boolean
  linkedIn?: string
}

/**
 * Add real team members only. The team section on /about stays hidden while this is empty.
 * Put portraits in /public/team/ (about 800×800, JPG or WebP).
 */
export const leadershipTeam: LeadershipMember[] = []

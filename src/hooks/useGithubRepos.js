import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { repoFallback } from '../data/projects'

const CACHE_TTL = 30 * 60 * 1000
const CACHE_KEY = `github-repos:${profile.github.split('/').pop()}`
const unknown = '{{TODO: add details}}'
let memoryCache = null

const localRepos = repoFallback.map((project) => ({
  ...project,
  updatedAt: project.updatedAt || '{{TODO: GitHub update date}}',
  stars: project.stars ?? '{{TODO: GitHub star count}}',
}))

function readCache() {
  if (typeof window === 'undefined') return memoryCache

  try {
    const saved = window.localStorage.getItem(CACHE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed.repos) && Number.isFinite(parsed.fetchedAt)) {
        memoryCache = parsed
        return parsed
      }
    }
  } catch {
    // Fall back to the in-memory cache when localStorage is unavailable or malformed.
  }

  return memoryCache
}

function writeCache(repos) {
  const record = { repos, fetchedAt: Date.now() }
  memoryCache = record
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(record))
  } catch {
    // The in-memory copy still avoids repeated fetches during this page session.
  }
}

function fromRemoteRepo(repo, localProject) {
  const remoteTags = repo.language ? [repo.language] : localProject?.techTags || []
  const base = localProject || {
    name: repo.name,
    description: repo.description || '{{TODO: add a short project description}}',
    category: repo.fork ? 'Collaboration' : '{{TODO: classify project}}',
    featured: false,
    featuredOrder: 99,
    collaboration: Boolean(repo.fork),
    techTags: remoteTags,
    github: unknown,
    live: '{{TODO: add live URL}}',
    image: '{{TODO: add screenshot path}}',
    features: unknown,
    problem: unknown,
    solution: unknown,
    role: unknown,
    stack: unknown,
    learnings: unknown,
  }

  return {
    ...base,
    description: repo.description || base.description,
    language: repo.language || base.language || '{{TODO: add language}}',
    techTags: remoteTags,
    githubUrl: repo.html_url,
    isFork: Boolean(repo.fork),
    updatedAt: repo.updated_at || '{{TODO: GitHub update date}}',
    stars: Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : '{{TODO: GitHub star count}}',
  }
}

function mapRepos(apiRepos) {
  const staticByName = new Map(localRepos.map((project) => [project.name.toLowerCase(), project]))
  const mapped = apiRepos.map((repo) => fromRemoteRepo(repo, staticByName.get(repo.name.toLowerCase())))
  const remoteNames = new Set(mapped.map((repo) => repo.name.toLowerCase()))
  const fallbackOnly = localRepos
    .filter((project) => !remoteNames.has(project.name.toLowerCase()))

  return [...mapped, ...fallbackOnly]
}

export function useGithubRepos() {
  const cachedAtMount = readCache()
  const [repos, setRepos] = useState(() => cachedAtMount?.repos || localRepos)
  const [isLoading, setIsLoading] = useState(() => !cachedAtMount?.repos)

  useEffect(() => {
    const cached = readCache()
    if (cached?.repos) setRepos(cached.repos)
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
      setIsLoading(false)
      return undefined
    }

    const controller = new AbortController()
    const username = profile.github.split('/').pop()
    setIsLoading(!cached?.repos)
    const timeout = window.setTimeout(() => {
      controller.abort()
      setIsLoading(false)
    }, 10000)

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
        return response.json()
      })
      .then((apiRepos) => {
        if (!Array.isArray(apiRepos)) throw new Error('Unexpected GitHub API response')
        const mappedRepos = mapRepos(apiRepos)
        setRepos(mappedRepos)
        writeCache(mappedRepos)
      })
      .catch(() => {
        if (!controller.signal.aborted && !cached?.repos) setRepos(localRepos)
      })
      .finally(() => {
        window.clearTimeout(timeout)
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return { repos, isLoading }
}

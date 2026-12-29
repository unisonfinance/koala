export type Step = { id: string; title: string; time: string; cost: string }
/** What the page shows. It comes from KOALA.md in the project and from Koala's public plan. */
export type Project = {
  found: boolean
  name: string
  idea: string
  done: string[]
  next: string | null
  now: string
  steps: Step[]
}

declare module 'claude-code' {
  interface PluginState {
    koalageek: { project: Shaped<Project>; showsAll: boolean; busy: boolean; link: 'checking' | 'on' | 'off' }
  }
}

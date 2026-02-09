export type SavedTab = {
  url: string
  title: string
  domain: string
  savedAt: number
}

export type TabGroups = Record<string, SavedTab[]>

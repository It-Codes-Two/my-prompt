export function extractVariables(content: string): string[] {
  const matches = content.match(/\{\{([^}]+)\}\}/g) ?? []
  return [...new Set(matches.map(m => m.slice(2, -2).trim()))]
}

export function fillPromptTemplate(content: string, values: Record<string, string>): string {
  return content.replace(/\{\{([^}]+)\}\}/g, (_, raw: string) => {
    const key = raw.trim()
    const val = values[key]
    return val !== undefined && val !== '' ? val : `{{${key}}}`
  })
}

export function syncVariableValues(
  variables: string[],
  current: Record<string, string>,
): Record<string, string> {
  const next: Record<string, string> = {}
  for (const v of variables) {
    next[v] = current[v] ?? ''
  }
  return next
}

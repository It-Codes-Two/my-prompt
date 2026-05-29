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

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function removeVariableFromContent(content: string, name: string): string {
  const pattern = new RegExp(`\\{\\{\\s*${escapeRegExp(name)}\\s*\\}\\}`, 'g')
  return content
    .replace(pattern, '')
    .replace(/ {2,}/g, ' ')
    .replace(/ +\n/g, '\n')
    .replace(/\n +/g, '\n')
    .trimEnd()
}

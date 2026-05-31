export interface AiProvider {
  id: string
  name: string
  model: string
  keyLink: string
  keyPlaceholder: string
}

export const AI_PROVIDERS: AiProvider[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    model: 'gpt-4o-mini',
    keyLink: 'https://platform.openai.com/api-keys',
    keyPlaceholder: 'sk-...',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    model: 'gemini-2.0-flash',
    keyLink: 'https://aistudio.google.com/apikey',
    keyPlaceholder: 'AIza...',
  },
  {
    id: 'groq',
    name: 'Groq',
    model: 'llama-3.3-70b-versatile',
    keyLink: 'https://console.groq.com/keys',
    keyPlaceholder: 'gsk_...',
  },
  {
    id: 'mistral',
    name: 'Mistral',
    model: 'mistral-small-latest',
    keyLink: 'https://console.mistral.ai/api-keys',
    keyPlaceholder: 'your key...',
  },
  {
    id: 'xai',
    name: 'xAI (Grok)',
    model: 'grok-2-1212',
    keyLink: 'https://console.x.ai',
    keyPlaceholder: 'xai-...',
  },
]

const SYSTEM_INSTRUCTION = `You are a prompt engineering expert.
Your only job is to rewrite a given prompt following the user's instruction.
Output ONLY the rewritten prompt — no explanations, no commentary, no markdown fences.
Preserve the original intent, variables (like {{variable_name}}), and structure unless the instruction explicitly says otherwise.`

async function callOpenAICompatible(
  baseUrl: string,
  model: string,
  apiKey: string,
  promptContent: string,
  instruction: string,
): Promise<string> {
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: SYSTEM_INSTRUCTION },
        { role: 'user', content: `Prompt to edit:\n\n${promptContent}\n\nInstruction: ${instruction}` },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `API error (${response.status})`)
  }

  const data = await response.json()
  const text = data?.choices?.[0]?.message?.content
  if (!text) throw new Error('Empty response.')
  return text.trim()
}

async function callGemini(
  model: string,
  apiKey: string,
  promptContent: string,
  instruction: string,
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: [{
        parts: [{ text: `Prompt to edit:\n\n${promptContent}\n\nInstruction: ${instruction}` }],
      }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `Gemini API error (${response.status})`)
  }

  const data = await response.json()
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) throw new Error('Empty response.')
  return text.trim()
}

const PROVIDER_BASE_URLS: Record<string, string> = {
  openai: 'https://api.openai.com/v1',
  groq: 'https://api.groq.com/openai/v1',
  mistral: 'https://api.mistral.ai/v1',
  xai: 'https://api.x.ai/v1',
}

export async function editPromptWithAI(
  providerId: string,
  apiKey: string,
  promptContent: string,
  instruction: string,
): Promise<string> {
  const provider = AI_PROVIDERS.find(p => p.id === providerId)
  if (!provider) throw new Error(`Unknown provider: ${providerId}`)

  if (providerId === 'gemini') {
    return callGemini(provider.model, apiKey, promptContent, instruction)
  }

  const baseUrl = PROVIDER_BASE_URLS[providerId]
  if (!baseUrl) throw new Error(`Unknown provider: ${providerId}`)
  return callOpenAICompatible(baseUrl, provider.model, apiKey, promptContent, instruction)
}

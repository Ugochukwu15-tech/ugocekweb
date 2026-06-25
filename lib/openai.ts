import OpenAI from 'openai'

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export default client

export async function createEmbedding(input: string) {
  const res = await client.embeddings.create({ model: 'text-embedding-3-small', input })
  return res.data[0].embedding
}

export async function chatCompletion(messages: any[], opts: any = {}) {
  const res = await client.chat.completions.create({ model: 'gpt-4o-mini', messages, ...opts })
  return res
}

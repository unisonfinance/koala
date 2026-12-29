// Reads KOALA.md, the notes that the assistant keeps in the project. Everything in it is only shown as text. The answers about the app also go to plan_app, which gives the list of steps back.
const ANSWERS = ['sign_in', 'saves_data', 'photos', 'sends_email', 'own_address', 'phone_later', 'business']
const PAYMENTS = ['none', 'once', 'subscription']
const PHONES = ['none', 'iphone', 'android', 'both']

const clean = (text: string, most: number) => text.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, most)

export type Notes = { name: string; idea: string; answers: Record<string, string | boolean>; done: string[]; next: string | null; now: string }

export function readNotes(file: string): Notes {
  const text = file.slice(0, 40_000)
  const line = (key: string) => new RegExp(`^[\\s>*-]*${key}\\**\\s*:\\**[ \\t]*(.*)$`, 'im').exec(text)?.[1] ?? ''
  const answers: Record<string, string | boolean> = {}
  for (const part of line('Plan').split(/[,;]/)) {
    const [, key, value] = /^\W*([a-z_]+)\s*[:=]?\s*([a-z]+)/i.exec(part)?.map(x => x.toLowerCase()) ?? []
    if (!key || !value) continue
    if (ANSWERS.includes(key) && /^(yes|true|no|false)$/.test(value)) answers[key] = value === 'yes' || value === 'true'
    if (key === 'payments' && PAYMENTS.includes(value)) answers[key] = value
    if (key === 'phone' && PHONES.includes(value)) answers[key] = value
  }
  const ids = (value: string) => value.toLowerCase().match(/[a-z]+(?:_[a-z]+)*/g) ?? []
  return {
    name: clean(/^#\s+(.+)$/m.exec(text)?.[1] ?? '', 80) || 'My app',
    idea: clean(line('Idea'), 240),
    answers,
    done: [...new Set(ids(line('Done')))].slice(0, 60),
    next: ids(line('Next'))[0] ?? null,
    now: clean(line('Now'), 240),
  }
}

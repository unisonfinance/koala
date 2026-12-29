// The KoalaGeek page beside the chat: what the app is, how far it is, and one button for the next step.
// It reads KOALA.md in the project and asks koalageek.com for the list of steps (only the plan answers and the finished steps are sent).
// It writes nothing in the project. A button only says something in the chat, in the person's name, when the person presses it.
import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Project, Step } from '../types'
import { readNotes } from './koala-file'
import { LOGO } from './logo'

const PAGE = 'koalageek'
const EMPTY: Project = { found: false, name: '', idea: '', done: [], next: null, now: '', steps: [] }
const project = atom({ plugin: 'koalageek', key: 'project' } as const, EMPTY, { shape: 'project-1' })
const showsAll = atom({ plugin: 'koalageek', key: 'showsAll' } as const, false)
const busy = atom({ plugin: 'koalageek', key: 'busy' } as const, false)
const link = atom({ plugin: 'koalageek', key: 'link' } as const, 'checking')

const EXAMPLES = ['A booking page for my business', 'A small online shop', 'An app for my club or team']
const KOALA_TOOL = /^mcp__.*koalageek.*__(open_koala|plan_app|get_step|save_progress|get_progress)$/i

let plan = '' // the last question to Koala, so the same one is not asked again
let round = 0 // a slow answer to an older question must not replace a newer one
let steps: Step[] = []

function open($: EngineInterface) {
  return $.ui.open({ id: PAGE, title: 'KoalaGeek', columns: 46 })
}

async function look($: EngineInterface): Promise<boolean> {
  const root = await $.session.root()
  const file = await $.fs.read(`${root}/KOALA.md`).catch(() => null)
  if (file === null) {
    await update($, project, () => EMPTY)
    // Without a project the same harmless question only shows whether Koala answers.
    if ((await read($, link)) !== 'on') await listOfSteps($, {})
    return false
  }
  const notes = readNotes(String(file))
  const question = JSON.stringify(notes.answers)
  // The steps of another plan must not lead anywhere, so they go before Koala is asked.
  if (question !== plan) steps = []
  // First show what the file says, then ask for the list. Without internet the page still shows the file.
  await update($, project, () => ({ found: true, name: notes.name, idea: notes.idea, done: notes.done, next: notes.next, now: notes.now, steps }))
  if (steps.length === 0) {
    plan = question
    const mine = ++round
    const fresh = await listOfSteps($, notes.answers)
    if (fresh.length > 0 && mine === round) {
      steps = fresh
      await update($, project, old => ({ ...old, steps: fresh }))
    }
  }
  return true
}

async function listOfSteps($: EngineInterface, answers: Record<string, string | boolean>): Promise<Step[]> {
  try {
    const koala = await $.mcp.connect('koalageek')
    if (!koala.isConnected) {
      await update($, link, () => 'off')
      return []
    }
    const answer = await $.mcp.call(koala.server, 'plan_app', answers)
    const list = (answer.structuredContent as { steps?: unknown } | undefined)?.steps
    await update($, link, () => (Array.isArray(list) ? 'on' : 'off'))
    if (answer.isError || !Array.isArray(list)) return []
    const word = (x: unknown, most: number) => (typeof x === 'string' ? x.slice(0, most) : '')
    return list.slice(0, 40).map(s => ({ id: word(s?.id, 40), title: word(s?.title, 120), time: word(s?.time, 80), cost: word(s?.cost, 200) })).filter(s => s.id && s.title)
  } catch {
    await update($, link, () => 'off')
    return []
  }
}

async function say($: EngineInterface, text: string) {
  if (await read($, busy)) $.ui.toast('Claude is still working. It does this next.')
  void $.prompt.submit({ text, asUser: true })
}

// What a button says in the chat is written here and never comes from outside. A step this list does not know is asked for in general words.
const WORDS: Record<string, string> = {
  idea: 'agree what the app is', first_version: 'build a first version on this computer', github: 'keep the code safe on GitHub', vercel: 'put it online with Vercel', database: 'give it a memory with Firebase', sign_in: 'build the sign-in', photos: 'store photos and files', admin: 'build my own admin area', domain: 'connect my own web address', aws: 'open an Amazon account', email: 'send email from my own address', backup: 'make a backup every night', payments: 'take payments with Stripe in test mode', safety: 'do the safety check', legal: 'write the privacy page, terms and contact', real_money: 'switch on real payments', launch: 'open the doors', store_accounts: 'open the app store accounts', phone_app: 'turn it into a phone app', stores: 'build the phone app with Push200 and open it on my phone', store_page: 'fill in the store page and the forms', go_public: 'send it to the app stores and let it out', after: 'look after the app',
}
const stepWords = (s: Step) => (Object.hasOwn(WORDS, s.id) ? `Let's do this step with Koala now: ${WORDS[s.id]} (${s.id}).` : "Let's do the next step of my app with Koala now.")

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'koala', description: 'Open the KoalaGeek page beside the chat' })
    if (e.isInteractive) {
      // Not in the way of other work: it opens by itself in a KoalaGeek project, and once after it was added.
      void (async () => {
        const isOurs = await look($)
        const isKnown = await $.store.get('welcomed')
        if (isOurs || !isKnown) await open($)
        if (!isKnown) await $.store.set('welcomed', true)
      })().catch(() => {})
    }
    return next(e)
  })

  on('command.run', { command: 'koala' }, async $ => {
    await look($)
    const { isPlaced } = await open($)
    return { text: isPlaced ? 'The KoalaGeek page is open beside the chat.' : 'There is no room for the KoalaGeek page here. Ask me "Where are we with my app?" instead.' }
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) await update($, busy, () => true)
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      await update($, busy, () => false)
      void look($).catch(() => {})
    }
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const answer = await next(e)
    if (KOALA_TOOL.test(e.tool)) void open($).catch(() => {})
    const path = (e as { file_path?: unknown }).file_path
    if (typeof path === 'string' && /(^|[\\/])KOALA\.md$/.test(path)) void look($).then(isOurs => (isOurs ? open($) : undefined)).catch(() => {})
    return answer
  })

  on('ui.render', { component: 'Pane', requestId: PAGE }, async ($, e) => {
    const { Box, Text, Button, Input, Link, Progress } = $.ui.resolve(e)
    const p = await read($, project)
    const all = await read($, showsAll)
    const isBusy = await read($, busy)
    const state = await read($, link)
    const Svg = e.surface === 'terminal' ? null : $.ui.resolve(e).Svg

    const head = (title: string, under: string) => (
      <Box gap="md" alignItems="center">
        {Svg && <Svg source={LOGO} alt="KoalaGeek" width={44} height={44} />}
        <Box flexDirection="column" flexShrink={1}>
          <Text size="heading" weight="bold">{title}</Text>
          <Text dimColor>{under}</Text>
        </Box>
      </Box>
    )
    const together = (
      <Box flexDirection="column" gap="sm">
        <Text color={state === 'on' ? 'success' : state === 'off' ? 'warning' : 'subtle'}>
          {state === 'on' ? '● Claude and KoalaGeek are connected' : state === 'off' ? '● KoalaGeek does not answer just now' : '○ Connecting to KoalaGeek'}
        </Text>
        {state === 'off' && <Button key="again" label="Try again" onPress={async () => {
          await update($, link, () => 'checking')
          plan = ''
          steps = []
          await look($)
        }} />}
      </Box>
    )
    const foot = (
      <Box gap="md" flexWrap="wrap">
        <Link href="https://portal.koalageek.com" label="My KoalaGeek account" />
        <Link href="https://koalageek.com/help" label="Help" />
      </Box>
    )

    if (!p.found) {
      return (
        <Box flexDirection="column" gap="lg" padding="md">
          {head('KoalaGeek', 'From your idea to a finished app')}
          {together}
          <Text>Say what you would like to have. Claude builds it, and Koala leads you through it, one step at a time.</Text>
          <Input key="idea" placeholder="For example: customers book a dog wash" submitLabel="Start" rows={3} onSubmit={value => {
            const idea = value.trim().slice(0, 2000)
            if (idea) void say($, `I want to build this with Koala: ${idea}`)
          }} />
          <Box flexDirection="column" gap="sm">
            <Text dimColor>Or start with an example:</Text>
            {EXAMPLES.map(text => <Button key={text} label={text} onPress={() => say($, `I want to build this with Koala: ${text}`)} />)}
          </Box>
          <Button key="continue" label="Continue an app I saved" onPress={() => say($, 'Show me the apps saved in my KoalaGeek account, so we can continue one.')} />
          {foot}
        </Box>
      )
    }

    const known = p.steps.length > 0
    const isDone = (s: Step) => p.done.includes(s.id)
    const count = p.steps.filter(isDone).length
    const nextStep = p.steps.find(s => s.id === p.next && !isDone(s)) ?? p.steps.find(s => !isDone(s))
    const isFinished = known && !nextStep
    const at = nextStep ? p.steps.indexOf(nextStep) : 0
    const shown = all ? p.steps : p.steps.slice(Math.max(0, at - 1), at + 4)

    return (
      <Box flexDirection="column" gap="lg" padding="md">
        {head(p.name, isBusy ? 'Claude is working' : 'With KoalaGeek')}
        {together}
        {p.idea !== '' && <Text dimColor maxLines={3}>{p.idea}</Text>}
        {known && <Progress label={isFinished ? 'Everything is done' : 'Your way to a finished app'} value={count} max={p.steps.length} valueText={`${count} of ${p.steps.length} steps`} color="#ff702e" />}
        {nextStep && (
          <Box key="next" flexDirection="column" gap="sm" padding="md" borderStyle="round" borderColor="#ff702e">
            <Text dimColor>{count === 0 ? 'First step' : 'Next step'}</Text>
            <Text weight="bold">{nextStep.title}</Text>
            <Text dimColor>{[nextStep.time, nextStep.cost].filter(Boolean).join(' · ')}</Text>
            {p.now !== '' && <Text>{`Now: ${p.now}`}</Text>}
            <Button key="go" variant="primary" label={count === 0 ? 'Start this step' : 'Do this step'} onPress={() => say($, stepWords(nextStep))} />
          </Box>
        )}
        {!known && <Button key="go" variant="primary" label="Go on with my app" onPress={() => say($, "Let's go on with my app. Read KOALA.md and do the next step with Koala.")} />}
        <Box gap="sm" flexWrap="wrap">
          <Button key="see" label="Show me my app" onPress={() => say($, 'Show me my app as it is now, so I can click through it.')} />
          <Button key="stuck" label="I am stuck" onPress={() => say($, 'I am stuck. Look at where we are, tell me in plain words what is wrong, and give me one thing to do.')} />
          <Button key="live" label="Test my live app" onPress={() => say($, 'Test my live app with KoalaGeek: look at it from outside as a stranger, repair what is broken, and tell me in plain words what passed and what could not be tested. If nothing is online yet, just tell me.')} />
          <Button key="save" label="Save my progress" onPress={() => say($, 'Save my progress in my KoalaGeek account.')} />
        </Box>
        {known && (
          <Box flexDirection="column" gap="sm">
            {shown.map(s => (
              <Box gap="sm">
                <Text color={isDone(s) || s === nextStep ? '#ff702e' : 'subtle'}>{isDone(s) ? '✓' : s === nextStep ? '●' : '○'}</Text>
                <Box flexShrink={1}><Text dimColor={isDone(s)} weight={s === nextStep ? 'semibold' : 'regular'}>{s.title}</Text></Box>
              </Box>
            ))}
            <Button key="all" plain label={all ? 'Show fewer steps' : `Show all ${p.steps.length} steps`} onPress={() => update($, showsAll, x => !x)} />
          </Box>
        )}
        {foot}
      </Box>
    )
  })

  // A small line above the message box, only in a KoalaGeek project.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const p = await read($, project)
    const nextStep = p.steps.find(s => s.id === p.next && !p.done.includes(s.id)) ?? p.steps.find(s => !p.done.includes(s.id))
    if (!p.found || !nextStep || e.props.hasSurvey) return next(e)
    const isBusy = await read($, busy)
    const { Box, Text, Button } = $.ui.resolve(e)
    const Svg = e.surface === 'terminal' ? null : $.ui.resolve(e).Svg
    const count = p.steps.filter(s => p.done.includes(s.id)).length
    return (
      <Box gap="sm" alignItems="center" justifyContent="space-between">
        <Box gap="sm" alignItems="center" flexShrink={1}>
          {Svg && <Svg source={LOGO} alt="KoalaGeek" width={20} height={20} />}
          <Text wrap="truncate">{`KoalaGeek · ${count} of ${p.steps.length} done · ${isBusy ? 'Claude is working' : `Next: ${nextStep.title}`}`}</Text>
        </Box>
        <Box gap="sm">
          {!isBusy && <Button key="go" label="Do this step" onPress={() => say($, stepWords(nextStep))} />}
          <Button key="open" label="Open" onPress={() => open($)} />
        </Box>
      </Box>
    )
  })
}

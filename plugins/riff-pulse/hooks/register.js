// riff-pulse: a first Riff mod.
// Counts the tool calls Claude makes, shows the count beside the spinner,
// and adds a /pulse command that prints it.

// The count, shared by the hooks below. Resets when the mod reloads.
let calls = 0

// Claude Code calls this once when the mod loads
export function register(on) {
  // Runs when the session starts: add the /pulse command
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'pulse',
      description: 'Show how many tool calls Claude has made',
    })
    return next(e)
  })

  // Runs each time Claude is about to use a tool: count it and redraw
  on('tool.call', async ($, e, next) => {
    calls += 1
    $.ui.invalidate('ui.render')
    return next(e)
  })

  // Runs only when you type /pulse
  on('command.run', { command: 'pulse' }, async () => {
    return { text: 'Claude has made ' + calls + ' tool calls since this mod loaded' }
  })

  // Runs each time the spinner is drawn: add the count after its word
  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    return next({ ...e, props: { ...e.props, suffix: ' · Riff pulse: ' + calls + '…' } })
  })
}

const messages = ['Keep becoming.', 'You are doing better than you think.', 'Small steps still matter.', 'Your pace is your own.', 'Better days are being built.', 'Be proud of your progress.', 'Rest. Reset. Begin again.', 'You deserve good things.', 'Keep going, quietly.', 'Everything takes time.']

export function getDailyNote(now = new Date()) {
  return {
    message: messages[Math.floor(now.getTime() / 86400000) % messages.length],
    date: now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  }
}

import { PersonalSite } from '@/components/personal-site'

export default function Page() {
  const messages = ['Keep becoming.', 'You are doing better than you think.', 'Small steps still matter.', 'Your pace is your own.', 'Better days are being built.', 'Be proud of your progress.', 'Rest. Reset. Begin again.', 'You deserve good things.', 'Keep going, quietly.', 'Everything takes time.']
  const now = new Date()
  const message = messages[Math.floor(now.getTime() / 86400000) % messages.length]
  const date = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  return <PersonalSite message={message} date={date} />
}

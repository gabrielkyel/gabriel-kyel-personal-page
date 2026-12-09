import { PersonalSite } from '@/components/personal-site'
import { getDailyNote } from '@/lib/daily-note'

export default function Page() {
  return <PersonalSite {...getDailyNote()} />
}

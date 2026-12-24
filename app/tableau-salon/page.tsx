import RoomPage, { roomMeta } from '@/components/guide/RoomPage'
import { SALON } from '@/data/pieces'

export const metadata = roomMeta(SALON)

export default function SalonPage() {
  return <RoomPage room={SALON} />
}

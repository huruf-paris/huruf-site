import RoomPage, { roomMeta } from '@/components/guide/RoomPage'
import { CHAMBRE } from '@/data/pieces'

export const metadata = roomMeta(CHAMBRE)

export default function ChambrePage() {
  return <RoomPage room={CHAMBRE} />
}

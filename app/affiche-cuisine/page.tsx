import RoomPage, { roomMeta } from '@/components/guide/RoomPage'
import { CUISINE } from '@/data/pieces'

export const metadata = roomMeta(CUISINE)

export default function CuisinePage() {
  return <RoomPage room={CUISINE} />
}

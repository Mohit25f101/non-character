import { redirect } from 'next/navigation'

export default function PlayerIndex({ params }: { params: { playerNumber: string } }) {
  redirect(`/player/${params.playerNumber}/home`)
}
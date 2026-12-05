const players = [
  { id: 1, nickname: "Shadow", role: "Sniper", rating: 2100, isActive: true },
  { id: 2, nickname: "Vortex", role: "Support", rating: 1850, isActive: true },
  { id: 3, nickname: "Kira", role: "Tank", rating: 1620, isActive: false },
];

export async function GET() {
  return Response.json(players);
}
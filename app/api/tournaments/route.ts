const tournaments = [
  {
    id: 1,
    title: "Winter Cyber Cup 5x5",
    category: "CS2",
    description: "Онлайн-турнир для команд из пяти игроков с сеткой single elimination.",
    prizePool: 1500,
    isOpen: true,
  },
  {
    id: 2,
    title: "MOBA Masters League",
    category: "Dota 2",
    description: "Отборочный этап и групповой раунд с трансляцией финальных матчей.",
    prizePool: 2200,
    isOpen: true,
  },
  {
    id: 3,
    title: "Solo Aim Duel",
    category: "Valorant",
    description: "Индивидуальные дуэли 1 на 1 по олимпийской системе до двух побед.",
    prizePool: 500,
    isOpen: false,
  },
];

export async function GET() {
  return Response.json(tournaments);
}
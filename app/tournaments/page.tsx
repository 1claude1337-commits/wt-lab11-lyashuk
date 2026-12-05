import Link from "next/link";
import TournamentCard from "../components/TournamentCard";

type Tournament = {
  id: number;
  title: string;
  category: string;
  description: string;
  prizePool: number;
  isOpen: boolean;
};

async function getTournaments(): Promise<Tournament[]> {
  const response = await fetch("http://localhost:3000/api/tournaments", {
    cache: "no-store",
  });
  return response.json();
}

export default async function TournamentsPage() {
  const tournaments = await getTournaments();

  return (
    <main>
      <h1>Турниры</h1>
      <p>
        <Link href="/">На главную</Link>
      </p>
      {tournaments.map((item) => (
        <TournamentCard
          key={item.id}
          title={item.title}
          category={item.category}
          description={item.description}
          prizePool={item.prizePool}
          isOpen={item.isOpen}
        />
      ))}
    </main>
  );
}
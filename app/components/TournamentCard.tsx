type TournamentCardProps = {
  title: string;
  category: string;
  description: string;
  prizePool: number;
  isOpen: boolean;
};

export default function TournamentCard({
  title,
  category,
  description,
  prizePool,
  isOpen,
}: TournamentCardProps) {
  return (
    <article>
      <h2>{title}</h2>
      <p>Дисциплина: {category}</p>
      <p>{description}</p>
      <p>Призовой фонд: {prizePool} BYN</p>
      <p>Статус: {isOpen ? "Регистрация открыта" : "Регистрация закрыта"}</p>
      <button type="button" disabled={!isOpen}>
        {isOpen ? "Подать заявку" : "Набор завершён"}
      </button>
    </article>
  );
}
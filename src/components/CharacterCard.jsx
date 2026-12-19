import { formatStatus } from '../utils/formatStatus';

export default function CharacterCard({ char }) {
  return (
    <article className="character-card">
      <img src={char.photo} alt={char.name} />
      <h2>{char.name}</h2>
      <p>
        {formatStatus(char.status)} — {char.species}
      </p>
    </article>
  );
}
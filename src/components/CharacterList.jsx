import CharacterCard from './CharacterCard';

export default function CharacterList({ characters }) {
  return (
    <div className="character-list">
      {characters.map((char) => (
        <CharacterCard key={char.id} char={char} />
      ))}
    </div>
  );
}
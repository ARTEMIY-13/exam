export default function SearchBar({ value, onChange, status, onStatusChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search-input">Пошук за ім’ям</label>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Введіть ім'я..."
      />

      {value && (
        <button type="button" onClick={() => onChange('')}>
          Очистити
        </button>
      )}

      <label htmlFor="status-select">Статус</label>
      <select
        id="status-select"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="">Усі</option>
        <option value="alive">Живі</option>
        <option value="dead">Мертві</option>
        <option value="unknown">Невідомо</option>
      </select>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { fetchCharacters } from './api/characters';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import CharacterList from './components/CharacterList';

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [reloadTrigger, setReloadTrigger] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

useEffect(() => {
  setLoading(true);
  setError(null);

  fetchCharacters({ name: search, status, page })
    .then((data) => {
      setCharacters(data.results);
      setTotalPages(data.info.pages);
    })
    .catch((err) => {
      setCharacters([]);
      setTotalPages(1);
      setError(err.message);
    })
    .finally(() => {
      setLoading(false);
    });
}, [search, status, page, reloadTrigger]);

const handleRetry = () => {
    setReloadTrigger((prev) => prev + 1);
  };

const handleSearchChange = (value) => {
  setSearch(value);
  setPage(1);
};

const handleStatusChange = (value) => {
  setStatus(value);
  setPage(1);
};

  return (
    <main>
      <SearchBar
        value={search}
        onChange={handleSearchChange}
        status={status}
        onStatusChange={handleStatusChange}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {loading && <p>loading</p>}

      {!loading && error && (
        <div role='alert'>
          <p>network error {error}</p>
          <button type="button" onClick={handleRetry}>
            retry
          </button>
        </div>
      )}

      {!loading && !error && characters.length === 0 && (
        <p>not found</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <div>
          {!loading && !error && characters.length > 0 && (
            <>
              <CharacterList characters={characters} />
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      )}
    </main>
  );
}

export default App;
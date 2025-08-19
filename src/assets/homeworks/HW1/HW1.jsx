import { useState, useEffect } from 'react';
import { useFetch } from '../HW1/useFetch';
export default F_HW1;


function Toolbar({ isLoading, onReload, limit, setLimit }) {
  return (
    <div className='Toolbar'>
      <button className='Button' onClick={onReload} disabled={isLoading}>
        {isLoading ? 'Загружаю…' : 'Перезапросить'}
      </button>

      <label>
        Показать:
        <select value={limit} onChange={e => setLimit(Number(e.target.value))}>
          {[3, 5, 10, 20].map(n => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function PostItem({ item }) {
  return (
    <div className='PostItem'>
      <div className='PostTitle'>{item.title}</div>
    </div>
  );
}

function F_HW1() {
  const [limit, setLimit] = useState(10);

  const { data, isLoading, error, refetch } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  useEffect(() => {
    refetch({ params: { _limit: limit } });
  }, [limit, refetch]);

  return (
    <div className='Container'>
      <Toolbar
        isLoading={isLoading}
        onReload={() => refetch({ params: { _limit: limit } })}
        limit={limit}
        setLimit={setLimit}
      />

      {error && (
        <div style={{ color: '#b91c1c' }}>
          Ошибка: {String(error.message || error)}
        </div>
      )}
      {isLoading && !data && <div>Загрузка…</div>}

      {Array.isArray(data) && (
        <div className='PostList'>
          {data.map(item => (
            <PostItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('Главная')
  const [search, setSearch] = useState('')

  const pages = ['Главная', 'Поиск', 'Энциклопедия', 'Викторины', 'Профиль']

  return (
    <div className="app">
      <header className="header">
        <h1>🐞 Miraculous Search</h1>
        <p>Твой мир Miraculous начинается здесь!</p>
      </header>

      <nav className="navigation">
        {pages.map(item => (
          <button
            key={item}
            className={page === item ? 'active' : ''}
            onClick={() => setPage(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <main>
        <h2>{page}</h2>

        {page === 'Главная' && (
          <>
            <h3>Добро пожаловать в Miraculous Search!</h3>
            <p>Твоя бесплатная фанатская платформа по вселенной Miraculous.</p>
          </>
        )}

        {page === 'Поиск' && (
          <>
            <p>Найди информацию о любимых персонажах.</p>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Введите имя персонажа..."
            />
            <p>Поиск: {search || 'Начни вводить имя'}</p>
          </>
        )}

        {page === 'Энциклопедия' && (
          <p>Здесь будет большая энциклопедия персонажей, квами и талисманов.</p>
        )}

        {page === 'Викторины' && (
          <p>Выбирай сезон и проверяй свои знания Miraculous!</p>
        )}

        {page === 'Профиль' && (
          <p>Здесь будет твой профиль, аватар, бейджи и подарки.</p>
        )}
      </main>

      <footer>Miraculous Search · Fan-made project</footer>
    </div>
  )
}

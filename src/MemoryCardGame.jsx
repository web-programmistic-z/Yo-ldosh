import { useEffect, useRef, useState } from 'react'
import { shuffle } from './shuffle'
import './MemoryCardGame.css'

const createDeck = (words, language) => {
  const translationLanguage = language === 'uz' ? 'en' : language
  const cards = words.flatMap((word, pairId) => [
    {
      id: `${pairId}-${translationLanguage}`,
      pairId,
      language: translationLanguage,
      text: word[translationLanguage],
    },
    {
      id: `${pairId}-uz`,
      pairId,
      language: 'uz',
      text: word.uz,
    },
  ])
  return shuffle(cards)
}

function MemoryCardGame({ language, words, onBack }) {
  const [cards, setCards] = useState(() => createDeck(words, language))
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [moves, setMoves] = useState(0)
  const [locked, setLocked] = useState(false)
  const mismatchTimerRef = useRef(null)
  const gameComplete = matchedCards.length === cards.length

  useEffect(() => () => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current)
    }
  }, [])

  const restartGame = () => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current)
      mismatchTimerRef.current = null
    }
    setCards(createDeck(words, language))
    setFlippedCards([])
    setMatchedCards([])
    setMoves(0)
    setLocked(false)
  }

  const flipCard = (card) => {
    if (locked || matchedCards.includes(card.id) || flippedCards.includes(card.id)) return

    if (flippedCards.length === 0) {
      setFlippedCards([card.id])
      return
    }

    const firstCard = cards.find(({ id }) => id === flippedCards[0])
    if (!firstCard) return

    setMoves((count) => count + 1)
    if (firstCard.pairId === card.pairId) {
      setMatchedCards((matched) => [...matched, firstCard.id, card.id])
      setFlippedCards([])
      return
    }

    setFlippedCards([firstCard.id, card.id])
    setLocked(true)
    mismatchTimerRef.current = window.setTimeout(() => {
      setFlippedCards([])
      setLocked(false)
      mismatchTimerRef.current = null
    }, 850)
  }

  return (
    <section className="memory-game" aria-labelledby="memory-game-title">
      <div className="memory-game-toolbar">
        <button type="button" className="memory-game-nav-button" onClick={onBack}>
          ← So‘z ulash
        </button>
        <button type="button" className="memory-game-nav-button" onClick={restartGame}>
          Qayta boshlash
        </button>
      </div>

      <header className="memory-game-heading">
        <span className="memory-game-kicker">MANTIQ O‘YINI · 12 KARTA</span>
        <h2 id="memory-game-title">Memory Card</h2>
        <p>Ma’nosi bir xil bo‘lgan 6 ta so‘z juftini toping.</p>
      </header>

      <div className="memory-game-stats">
        <div className="memory-game-stat">
          <span>Topilgan juft</span>
          <strong>{matchedCards.length / 2} / 6</strong>
        </div>
        <div className="memory-game-stat">
          <span>Urinishlar</span>
          <strong>{moves}</strong>
        </div>
      </div>

      <div className="memory-card-grid" aria-label="12 ta xotira kartasi">
        {cards.map((card) => {
          const isMatched = matchedCards.includes(card.id)
          const isFlipped = isMatched || flippedCards.includes(card.id)
          const direction = card.language === 'ar' ? 'rtl' : 'ltr'

          return (
            <button
              type="button"
              key={card.id}
              className={`memory-card${isFlipped ? ' is-flipped' : ''}${isMatched ? ' is-matched' : ''}`}
              onClick={() => flipCard(card)}
              disabled={locked || isMatched}
              aria-label={isFlipped ? `${card.text}, ${card.language.toUpperCase()}` : 'Yopiq karta'}
            >
              <span className="memory-card-inner">
                <span className="memory-card-face memory-card-back" aria-hidden="true">?</span>
                <span
                  className="memory-card-face memory-card-front"
                  dir={direction}
                  lang={card.language}
                  aria-hidden="true"
                >
                  <small>{card.language.toUpperCase()}</small>
                  <strong>{card.text}</strong>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <p className="memory-game-message" role="status" aria-live="polite">
        {gameComplete
          ? `Barakalla! Barcha juftlarni ${moves} urinishda topdingiz.`
          : 'Kartalarni ochib, tarjima juftlarini moslang.'}
      </p>
      {gameComplete && (
        <button type="button" className="memory-game-play-again" onClick={restartGame}>
          Yana o‘ynash
        </button>
      )}
    </section>
  )
}

export default MemoryCardGame

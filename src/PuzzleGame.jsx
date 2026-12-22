import { useEffect, useRef, useState } from 'react'
import MemoryCardGame from './MemoryCardGame'
import './PuzzleGame.css'
import { shuffle } from './shuffle'

const puzzleWords = [
  { uz: 'Salom', ar: 'مرحبا', ru: 'Привет', en: 'Hello' },
  { uz: 'Kitob', ar: 'كتاب', ru: 'Книга', en: 'Book' },
  { uz: 'Suv', ar: 'ماء', ru: 'Вода', en: 'Water' },
  { uz: 'Uy', ar: 'بيت', ru: 'Дом', en: 'House' },
  { uz: 'Oy', ar: 'قمر', ru: 'Луна', en: 'Moon' },
  { uz: 'Choy', ar: 'شاي', ru: 'Чай', en: 'Tea' },
  { uz: 'Olma', ar: 'تفاح', ru: 'Яблоко', en: 'Apple' },
  { uz: 'Baliq', ar: 'سمك', ru: 'Рыба', en: 'Fish' },
  { uz: 'Quyosh', ar: 'شمس', ru: 'Солнце', en: 'Sun' },
  { uz: 'Gul', ar: 'زهرة', ru: 'Цветок', en: 'Flower' },
  { uz: 'Eshik', ar: 'باب', ru: 'Дверь', en: 'Door' },
  { uz: 'Non', ar: 'خبز', ru: 'Хлеб', en: 'Bread' },
  { uz: 'Sut', ar: 'حليب', ru: 'Молоко', en: 'Milk' },
  { uz: 'Kun', ar: 'يوم', ru: 'День', en: 'Day' },
  { uz: 'Qalam', ar: 'قلم', ru: 'Ручка', en: 'Pen' },
  { uz: 'Bog‘', ar: 'حديقة', ru: 'Сад', en: 'Garden' },
  { uz: 'Maktab', ar: 'مدرسة', ru: 'Школа', en: 'School' },
  { uz: 'Do‘st', ar: 'صديق', ru: 'Друг', en: 'Friend' },
  { uz: 'O‘qituvchi', ar: 'معلم', ru: 'Учитель', en: 'Teacher' },
  { uz: 'Shifokor', ar: 'طبيب', ru: 'Врач', en: 'Doctor' },
  { uz: 'Mashina', ar: 'سيارة', ru: 'Машина', en: 'Car' },
  { uz: 'Deraza', ar: 'نافذة', ru: 'Окно', en: 'Window' },
  { uz: 'Telefon', ar: 'هاتف', ru: 'Телефон', en: 'Phone' },
  { uz: 'Tun', ar: 'ليل', ru: 'Ночь', en: 'Night' },
  { uz: 'Daftar', ar: 'دفتر', ru: 'Тетрадь', en: 'Notebook' },
  { uz: 'Bozor', ar: 'سوق', ru: 'Рынок', en: 'Market' },
  { uz: 'Oila', ar: 'عائلة', ru: 'Семья', en: 'Family' },
  { uz: 'Muvaffaqiyat', ar: 'نجاح', ru: 'Успех', en: 'Success' },
  { uz: 'Kasalxona', ar: 'مستشفى', ru: 'Больница', en: 'Hospital' },
  { uz: 'Universitet', ar: 'جامعة', ru: 'Университет', en: 'University' },
]

const memoryCardWords = puzzleWords.slice(0, 6)

const puzzleLevels = [
  { difficulty: 'Oson', tone: 'green', words: [0, 1, 2] },
  { difficulty: 'Oson', tone: 'green', words: [3, 4, 5] },
  { difficulty: 'Oson', tone: 'green', words: [6, 7, 8] },
  { difficulty: 'Sal qiyin', tone: 'yellow', words: [9, 10, 11] },
  { difficulty: 'Sal qiyin', tone: 'yellow', words: [12, 13, 14] },
  { difficulty: 'Sal qiyin', tone: 'yellow', words: [15, 16, 17] },
  { difficulty: 'O‘rtacha', tone: 'orange', words: [18, 19, 20] },
  { difficulty: 'O‘rtacha', tone: 'orange', words: [21, 22, 23] },
  { difficulty: 'O‘rtacha', tone: 'orange', words: [24, 25, 26] },
  { difficulty: 'Qiyin', tone: 'pink', words: [27, 28, 29] },
]

const languageNames = {
  ar: 'Arabcha',
  ru: 'Ruscha',
  en: 'Inglizcha',
  uz: 'O‘zbekcha',
}

const normalizeWord = (word) => word
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .toLocaleLowerCase()
  .replace(/[^\p{L}]/gu, '')

const createLetterRack = (words, language) => {
  const maxLetterCounts = new Map()

  words.forEach((word) => {
    const counts = new Map()
    Array.from(normalizeWord(word[language])).forEach((letter) => {
      counts.set(letter, (counts.get(letter) || 0) + 1)
    })
    counts.forEach((count, letter) => {
      maxLetterCounts.set(letter, Math.max(maxLetterCounts.get(letter) || 0, count))
    })
  })

  return shuffle(Array.from(maxLetterCounts).flatMap(([letter, count]) => Array(count).fill(letter)))
}

function PuzzleGame({ language, onComplete }) {
  const [level, setLevel] = useState(1)
  const [activeGame, setActiveGame] = useState('word')
  const [selectedTiles, setSelectedTiles] = useState([])
  const [foundWords, setFoundWords] = useState([])
  const [revealedLetters, setRevealedLetters] = useState({})
  const [coins, setCoins] = useState(() =>
    Math.max(0, Number(localStorage.getItem('osontil_puzzle_coins')) || 0)
  )
  const [feedback, setFeedback] = useState('')
  const [wrongAttempt, setWrongAttempt] = useState(false)
  const [letterRack, setLetterRack] = useState(() =>
    createLetterRack(puzzleLevels[0].words.map((wordIndex) => puzzleWords[wordIndex]), language)
  )
  const selectedTilesRef = useRef([])
  const activeTouchPointerRef = useRef(null)
  const touchDragRef = useRef(false)
  const wrongAttemptTimerRef = useRef(null)
  const coinsRef = useRef(coins)
  useEffect(() => () => {
    if (wrongAttemptTimerRef.current !== null) {
      window.clearTimeout(wrongAttemptTimerRef.current)
    }
  }, [])
  const currentLevel = puzzleLevels[level - 1]
  const targets = currentLevel.words
    .map((wordIndex) => puzzleWords[wordIndex])

  const selectedWord = selectedTiles.map((tileIndex) => letterRack[tileIndex]).join('')
  const levelComplete = foundWords.length === targets.length
  const hintWordIndex = targets.findIndex((_, index) => !foundWords.includes(index))
  const hintWord = targets[hintWordIndex]
  const hintLetterCount = hintWordIndex < 0 ? 0 : (revealedLetters[hintWordIndex] || 0)
  const hintLetters = hintWord ? Array.from(normalizeWord(hintWord[language])) : []
  const languageDirection = language === 'ar' ? 'rtl' : 'ltr'
  const wheelRadius = 40
  const mobileLetterSize = letterRack.length > 18
    ? 24
    : letterRack.length > 15
      ? 28
      : letterRack.length > 12
        ? 34
        : 42

  const changeCoins = (amount) => {
    const nextCoins = Math.max(0, coinsRef.current + amount)
    coinsRef.current = nextCoins
    localStorage.setItem('osontil_puzzle_coins', String(nextCoins))
    setCoins(nextCoins)
  }

  const updateSelectedTiles = (nextSelection) => {
    const nextTiles = typeof nextSelection === 'function'
      ? nextSelection(selectedTilesRef.current)
      : nextSelection
    selectedTilesRef.current = nextTiles
    setSelectedTiles(nextTiles)
  }

  const addSelectedTile = (tileIndex) => {
    if (selectedTilesRef.current.includes(tileIndex)) return
    updateSelectedTiles((selected) => [...selected, tileIndex])
  }

  const cancelWrongAttempt = () => {
    if (wrongAttemptTimerRef.current !== null) {
      window.clearTimeout(wrongAttemptTimerRef.current)
      wrongAttemptTimerRef.current = null
      updateSelectedTiles([])
    }
    setWrongAttempt(false)
  }

  const toggleTile = (tileIndex) => {
    cancelWrongAttempt()
    setFeedback('')
    const currentSelection = selectedTilesRef.current
    const isSelected = currentSelection.includes(tileIndex)
    const nextSelection = (
      isSelected
        ? currentSelection.filter((index) => index !== tileIndex)
        : [...currentSelection, tileIndex]
    )
    updateSelectedTiles(nextSelection)
    if (!isSelected) checkWord(nextSelection, false)
  }

  const beginTouchSelection = (event, tileIndex) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return
    event.preventDefault()
    cancelWrongAttempt()
    event.currentTarget.setPointerCapture(event.pointerId)
    activeTouchPointerRef.current = event.pointerId
    touchDragRef.current = false
    setFeedback('')
    addSelectedTile(tileIndex)
  }

  const extendTouchSelection = (event) => {
    if (activeTouchPointerRef.current !== event.pointerId) return
    const elementUnderPointer = event.currentTarget.ownerDocument.elementFromPoint(
      event.clientX,
      event.clientY
    )
    const letterTile = elementUnderPointer?.closest('[data-letter-index]')
    if (!letterTile || !event.currentTarget.contains(letterTile)) return

    const tileIndex = Number(letterTile.getAttribute('data-letter-index'))
    if (!Number.isInteger(tileIndex)) return
    if (!selectedTilesRef.current.includes(tileIndex)) {
      touchDragRef.current = true
      addSelectedTile(tileIndex)
    }
  }

  const finishTouchSelection = (event) => {
    if (activeTouchPointerRef.current !== event.pointerId) return
    activeTouchPointerRef.current = null
    if (touchDragRef.current) checkWord()
    touchDragRef.current = false
  }

  const cancelTouchSelection = (event) => {
    if (activeTouchPointerRef.current !== event.pointerId) return
    activeTouchPointerRef.current = null
    touchDragRef.current = false
    updateSelectedTiles([])
  }

  const markWordFound = (wordIndex, message) => {
    const nextFoundWords = [...foundWords, wordIndex]
    setFoundWords(nextFoundWords)
    setRevealedLetters((current) => {
      const next = { ...current }
      delete next[wordIndex]
      return next
    })
    updateSelectedTiles([])
    setFeedback(message)
    changeCoins(10)

    if (nextFoundWords.length === targets.length) {
      onComplete(10)
    }
  }

  const checkWord = (selection = selectedTilesRef.current, reportInvalid = true) => {
    const answer = normalizeWord(
      selection.map((tileIndex) => letterRack[tileIndex]).join('')
    )
    if (!answer) return

    const matchingIndex = targets.findIndex((target, index) =>
      !foundWords.includes(index) && normalizeWord(target[language]) === answer
    )

    if (matchingIndex === -1 && reportInvalid) {
      setFeedback('Bu harflardan so‘z topilmadi. Yana urinib ko‘ring.')
      setWrongAttempt(true)
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(70)
      }
      if (wrongAttemptTimerRef.current !== null) {
        window.clearTimeout(wrongAttemptTimerRef.current)
      }
      wrongAttemptTimerRef.current = window.setTimeout(() => {
        updateSelectedTiles([])
        setWrongAttempt(false)
        wrongAttemptTimerRef.current = null
      }, 380)
      return
    }

    if (matchingIndex === -1) return
    markWordFound(matchingIndex, 'To‘g‘ri! +10 coin oldingiz.')
  }

  const buyLetterHint = () => {
    if (!hintWord || coins < 20 || hintLetterCount >= hintLetters.length) return
    changeCoins(-20)
    setRevealedLetters((current) => ({
      ...current,
      [hintWordIndex]: Math.min(hintLetterCount + 2, hintLetters.length),
    }))
    setFeedback('Keyingi so‘zning 2 ta harfi ochildi.')
  }

  const buyFullWordHint = () => {
    if (!hintWord || coins < 50) return
    changeCoins(-50)
    markWordFound(hintWordIndex, 'So‘z ochildi! +10 coin oldingiz.')
  }

  const startNextLevel = () => {
    if (level >= puzzleLevels.length) return
    const nextLevel = level + 1
    const nextTargets = puzzleLevels[nextLevel - 1].words
      .map((wordIndex) => puzzleWords[wordIndex])
    setLevel(nextLevel)
    setLetterRack(createLetterRack(nextTargets, language))
    updateSelectedTiles([])
    setFoundWords([])
    setRevealedLetters({})
    setFeedback('')
  }

  const restartGame = () => {
    setLevel(1)
    setLetterRack(createLetterRack(
      puzzleLevels[0].words.map((wordIndex) => puzzleWords[wordIndex]),
      language
    ))
    updateSelectedTiles([])
    setFoundWords([])
    setRevealedLetters({})
    setFeedback('')
  }

  if (activeGame === 'memory') {
    return (
      <MemoryCardGame
        key={language}
        language={language}
        words={memoryCardWords}
        onBack={() => setActiveGame('word')}
      />
    )
  }

  return (
    <section className={`puzzle-game puzzle-tone-${currentLevel.tone}`} aria-labelledby="puzzle-title">
      <header className="puzzle-game-heading">
        <div>
          <div className="puzzle-game-kickers">
            <span className="puzzle-game-kicker">SO‘Z ULASH</span>
            <button
              type="button"
              className="puzzle-game-kicker-upcoming"
              onClick={() => setActiveGame('memory')}
              aria-label="Mantiq o‘yinini ochish"
            >
              MANTIQ O‘YINI
            </button>
          </div>
          <h2 id="puzzle-title">Harf ulab, so‘z toping</h2>
          <p>Harflarni tanlang yoki mobil qurilmada barmoq bilan ulab, yashirilgan so‘zlarni tuzing.</p>
        </div>
        <div className="puzzle-level-badge">
          <strong>Bosqich {level} / {puzzleLevels.length}</strong>
          <small>{currentLevel.difficulty}</small>
        </div>
      </header>

      <div className="puzzle-game-card">
        <div className="puzzle-game-status">
          <span>Topilgan so‘zlar</span>
          <div className="puzzle-status-values">
            <span className="puzzle-coin-balance" aria-label={`${coins} coin`}>
              <span className="puzzle-coin-icon" aria-hidden="true">★</span>
              {coins} coin
            </span>
            <strong>{foundWords.length} / {targets.length}</strong>
          </div>
        </div>
        <div className="puzzle-progress-track" aria-label="Bosqich bajarilishi">
          <span style={{ width: `${(foundWords.length / targets.length) * 100}%` }} />
        </div>

        <div className="puzzle-content">
          <div className="puzzle-word-list" aria-label="Topilishi kerak bo‘lgan so‘zlar">
            {targets.map((target, index) => {
              const isFound = foundWords.includes(index)
              const clue = language === 'uz' ? target.en : target.uz

              return (
                <article className={`puzzle-word-card ${isFound ? 'found' : ''}`} key={target.uz}>
                  <div className="puzzle-word-clue">
                    <span>{isFound ? '✓' : `${index + 1}.`}</span>
                    <strong>{isFound ? target[language] : clue}</strong>
                  </div>
                  {isFound ? (
                    <div className="puzzle-translations">
                      {['ar', 'ru', 'en', 'uz'].map((code) => (
                        <div className="puzzle-translation" key={code}>
                          <small>{languageNames[code]}</small>
                          <b lang={code} dir={code === 'ar' ? 'rtl' : 'ltr'}>{target[code]}</b>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="puzzle-hidden-word" aria-label="Yashirilgan so‘z" dir={languageDirection}>
                      {Array.from(normalizeWord(target[language]))
                        .map((letter, letterIndex) => letterIndex < (revealedLetters[index] || 0) ? letter : '_')
                        .join(' ')}
                    </span>
                  )}
                </article>
              )
            })}
          </div>

          <div className="puzzle-letter-area">
            <div
              className="puzzle-answer"
              dir={languageDirection}
              aria-live="polite"
              aria-label="Tanlangan harflar"
            >
              {selectedWord || 'Harflarni tanlang'}
            </div>

            <div
              className="puzzle-wheel-tools"
              onPointerMove={extendTouchSelection}
              onPointerUp={finishTouchSelection}
              onPointerCancel={cancelTouchSelection}
            >
              <div
                className={`puzzle-letter-rack${wrongAttempt ? ' wrong-attempt' : ''}`}
                dir={languageDirection}
              >
                <svg
                  className="puzzle-letter-connections"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  {selectedTiles.length > 1 && (
                    <polyline
                      points={selectedTiles.map((tileIndex) => {
                        const angle = (2 * Math.PI * tileIndex) / letterRack.length - Math.PI / 2
                        return `${50 + Math.cos(angle) * wheelRadius},${50 + Math.sin(angle) * wheelRadius}`
                      }).join(' ')}
                    />
                  )}
                </svg>
                {letterRack.map((letter, index) => (
                  <button
                    type="button"
                    className={`puzzle-letter ${selectedTiles.includes(index) ? 'selected' : ''}`}
                    key={`${letter}-${index}`}
                    data-letter-index={index}
                    style={{
                      '--wheel-x': `${50 + Math.cos((2 * Math.PI * index) / letterRack.length - Math.PI / 2) * wheelRadius}%`,
                      '--wheel-y': `${50 + Math.sin((2 * Math.PI * index) / letterRack.length - Math.PI / 2) * wheelRadius}%`,
                      '--puzzle-mobile-letter-size': `${mobileLetterSize}px`,
                      '--puzzle-mobile-font-size': `${Math.max(14, Math.round(mobileLetterSize * 0.55))}px`,
                    }}
                    onClick={(event) => {
                      if (event.nativeEvent.pointerType === 'touch' || event.nativeEvent.pointerType === 'pen') return
                      toggleTile(index)
                    }}
                    onPointerDown={(event) => beginTouchSelection(event, index)}
                    aria-label={`Harf ${letter}`}
                    aria-pressed={selectedTiles.includes(index)}
                    disabled={levelComplete}
                    lang={language}
                  >
                    {letter}
                  </button>
                ))}
              </div>
              <aside className="puzzle-hint-actions" aria-label="Tanga evaziga maslahat">
                <span className="puzzle-hint-target">
                  {hintWord
                    ? (language === 'uz' ? hintWord.en : hintWord.uz)
                    : 'So‘zlar topildi'}
                </span>
                <button
                  type="button"
                  className="puzzle-hint-button"
                  onClick={buyLetterHint}
                  disabled={!hintWord || coins < 20 || hintLetterCount >= hintLetters.length}
                  aria-label="20 coin evaziga keyingi so‘zning 2 ta harfini ochish"
                >
                  <strong>20 🪙</strong>
                  <small>2 ta harf</small>
                </button>
                <button
                  type="button"
                  className="puzzle-hint-button puzzle-full-hint"
                  onClick={buyFullWordHint}
                  disabled={!hintWord || coins < 50}
                  aria-label="50 coin evaziga keyingi so‘zni ochish"
                >
                  <strong>50 🪙</strong>
                  <small>Butun so‘z</small>
                </button>
              </aside>
            </div>

            {feedback && (
              <p className={`puzzle-feedback ${feedback.startsWith('To‘g‘ri') ? 'success' : ''}`} role="status">
                {feedback}
              </p>
            )}

            {levelComplete ? (
              <div className="puzzle-level-complete" role="status">
                <strong>
                  {level === puzzleLevels.length
                    ? 'Ajoyib! 10 ta bosqichni yakunladingiz.'
                    : 'Barakalla! Bosqich tugadi.'}
                </strong>
                <span>+10 XP</span>
                <button
                  type="button"
                  onClick={level === puzzleLevels.length ? restartGame : startNextLevel}
                >
                  {level === puzzleLevels.length ? 'Qayta o‘ynash' : 'Keyingi bosqich →'}
                </button>
              </div>
            ) : (
              <div className="puzzle-actions">
                <button
                  type="button"
                  className="puzzle-secondary-button"
                  onClick={() => {
                    cancelWrongAttempt()
                    updateSelectedTiles([])
                    setFeedback('')
                  }}
                  disabled={selectedTiles.length === 0}
                >
                  Tozalash
                </button>
                <button
                  type="button"
                  className="puzzle-secondary-button"
                  onClick={() => {
                    cancelWrongAttempt()
                    updateSelectedTiles([])
                    setFeedback('')
                    setLetterRack((letters) => shuffle(letters))
                  }}
                >
                  Aralashtirish
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PuzzleGame

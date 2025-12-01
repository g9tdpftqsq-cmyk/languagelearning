import { useState, useEffect } from 'react';
import { getWordsByLevel } from '../data/germanWords';
import { getWordsByLevel as getDutchWords } from '../data/dutchWords';
import { storage } from '../utils/storage';
import { getTodayString, getDailyWordIndex, isNewDay } from '../utils/dateUtils';
import { checkGuess, isValidGuess, getKeyboardStatus } from '../utils/gameLogic';
import { validGermanWords, validDutchWords } from '../data/validWords';
import Grid from './Grid';
import Keyboard from './Keyboard';
import StatsModal from './StatsModal';
import ConfettiEffect from './ConfettiEffect';
import './GameBoard.css';

const MAX_GUESSES = 6;
const WORD_LENGTH = 5;

function GameBoard({ player, onBackToHome }) {
    const [level, setLevel] = useState(storage.getLevel());
    const [currentWord, setCurrentWord] = useState('');
    const [wordData, setWordData] = useState(null);
    const [guesses, setGuesses] = useState([]);
    const [currentGuess, setCurrentGuess] = useState('');
    const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'won', 'lost'
    const [showStats, setShowStats] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [completedToday, setCompletedToday] = useState(false);
    const [shake, setShake] = useState(false);
    const [message, setMessage] = useState('');

    // Initialize game
    useEffect(() => {
        initializeGame();
    }, [player, level]);

    const initializeGame = () => {
        const today = getTodayString();
        const lastPlayed = storage.getLastPlayed();

        // Check if it's a new day
        if (isNewDay(lastPlayed)) {
            // Reset daily state
            storage.setCompletedToday(false);
            storage.clearGameState();
            storage.setLastPlayed(today);
            setCompletedToday(false);
        } else {
            // Check if already completed today
            const completed = storage.getCompletedToday();
            setCompletedToday(completed);

            if (completed) {
                // Load the completed state
                const savedState = storage.getGameState();
                if (savedState) {
                    setGuesses(savedState.guesses);
                    setCurrentWord(savedState.word);
                    setWordData(savedState.wordData);
                    setGameStatus('won');
                }
                return;
            }
        }

        // Get word list based on player and level
        const wordList = player === 'nino' ? getWordsByLevel(level) : getDutchWords(level);
        const wordIndex = getDailyWordIndex(today, level, wordList.length);
        const todayWordData = wordList[wordIndex];

        setCurrentWord(todayWordData.word.toUpperCase());
        setWordData(todayWordData);
        setGuesses([]);
        setCurrentGuess('');
        setGameStatus('playing');
    };

    const handleKeyPress = (key) => {
        if (gameStatus !== 'playing' || completedToday) return;

        if (key === 'ENTER') {
            submitGuess();
        } else if (key === 'BACKSPACE') {
            setCurrentGuess(prev => prev.slice(0, -1));
        } else if (currentGuess.length < WORD_LENGTH) {
            setCurrentGuess(prev => prev + key);
        }
    };

    const submitGuess = () => {
        if (currentGuess.length !== WORD_LENGTH) {
            showMessage('Woord moet 5 letters hebben!');
            triggerShake();
            return;
        }

        if (!isValidGuess(currentGuess)) {
            showMessage('Ongeldig woord!');
            triggerShake();
            return;
        }

        // Check against dictionary
        const validList = player === 'nino' ? validGermanWords : validDutchWords;
        // Also allow words from our learning list just in case
        const learningList = player === 'nino' ? getWordsByLevel(level) : getDutchWords(level);
        const isInLearningList = learningList.some(w => w.word === currentGuess);

        if (!validList.includes(currentGuess) && !isInLearningList) {
            showMessage('Niet in woordenlijst');
            triggerShake();
            return;
        }

        const newGuesses = [...guesses, currentGuess];
        setGuesses(newGuesses);
        setCurrentGuess('');

        // Check if won
        if (currentGuess === currentWord) {
            handleWin(newGuesses);
        } else if (newGuesses.length >= MAX_GUESSES) {
            handleLoss();
        }
    };

    const handleWin = (finalGuesses) => {
        setGameStatus('won');
        setShowConfetti(true);
        setCompletedToday(true);

        // Update storage
        storage.setCompletedToday(true);
        storage.incrementWins();
        storage.incrementGames();

        // Update streak
        const currentStreak = storage.getCurrentStreak() + 1;
        storage.setCurrentStreak(currentStreak);

        const bestStreak = storage.getBestStreak();
        if (currentStreak > bestStreak) {
            storage.setBestStreak(currentStreak);
        }

        // Update streak progress for level advancement
        const streakProgress = storage.getStreakProgress() + 1;
        storage.setStreakProgress(streakProgress);

        // Check for level up (5 day streak)
        if (streakProgress >= 5 && level < 3) {
            const newLevel = level + 1;
            setLevel(newLevel);
            storage.setLevel(newLevel);
            storage.setStreakProgress(0);
            showMessage(`🎉 Level ${newLevel} ontgrendeld!`);
        }

        // Save learned word
        storage.addLearnedWord({
            word: wordData.word,
            translation: wordData.translation,
            date: getTodayString(),
            attempts: finalGuesses.length
        });

        // Save game state
        storage.setGameState({
            guesses: finalGuesses,
            word: currentWord,
            wordData: wordData
        });

        setTimeout(() => setShowConfetti(false), 5000);
    };

    const handleLoss = () => {
        setGameStatus('lost');
        storage.incrementGames();

        // Reset streak
        storage.setCurrentStreak(0);
        storage.setStreakProgress(0);
    };

    const handleGiveUp = () => {
        if (completedToday) return;

        // Get a new word (different from current)
        const today = getTodayString();
        const wordList = player === 'nino' ? getWordsByLevel(level) : getDutchWords(level);

        // Find a different word
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * wordList.length);
        } while (wordList[newIndex].word.toUpperCase() === currentWord);

        const newWordData = wordList[newIndex];
        setCurrentWord(newWordData.word.toUpperCase());
        setWordData(newWordData);
        setGuesses([]);
        setCurrentGuess('');
        setGameStatus('playing');

        showMessage(`Het woord was: ${currentWord}. Nieuw woord! 💪`);
    };

    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const showMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    const keyboardStatus = getKeyboardStatus(guesses, currentWord);

    return (
        <div className={`game-board ${player === 'nino' ? 'nino-theme' : 'johanna-theme'}`}>
            <div className="game-header">
                <button className="back-button" onClick={onBackToHome}>
                    ← Terug
                </button>
                <h1 className="game-title">
                    {player === 'nino' ? '🇩🇪 Nino leert Duits' : '🇳🇱 Johanna leert Nederlands'}
                </h1>
                <div className="header-actions">
                    {!completedToday && gameStatus === 'playing' && (
                        <button className="refresh-button" onClick={handleGiveUp} title="Nieuw woord">
                            🔄
                        </button>
                    )}
                    <button className="stats-button" onClick={() => setShowStats(true)}>
                        📊
                    </button>
                </div>
            </div>

            <div className="game-info">
                <div className="info-item">
                    <span className="info-label">Level</span>
                    <span className="info-value">{level}</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Streak</span>
                    <span className="info-value">🔥 {storage.getCurrentStreak()}</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Voortgang</span>
                    <span className="info-value">{storage.getStreakProgress()}/5</span>
                </div>
            </div>

            {message && <div className="message-banner">{message}</div>}

            <div className="game-container">
                <Grid
                    guesses={guesses}
                    currentGuess={currentGuess}
                    targetWord={currentWord}
                    shake={shake}
                />

                {(gameStatus === 'won' || gameStatus === 'lost') && wordData && (
                    <div className="word-reveal">
                        <h3>{gameStatus === 'won' ? '🎉 Gelukt!' : '😔 Helaas!'}</h3>
                        <div className="word-info">
                            <p className="word-main">
                                <strong>{wordData.word}</strong> = {wordData.translation}
                            </p>
                            <p className="word-definition">{wordData.definition}</p>
                            <p className="word-example"><em>"{wordData.example}"</em></p>
                        </div>
                        {completedToday && (
                            <p className="completion-message">✅ Vandaag voltooid! Kom morgen terug voor een nieuw woord.</p>
                        )}
                    </div>
                )}



                <Keyboard
                    onKeyPress={handleKeyPress}
                    keyStatus={keyboardStatus}
                    disabled={gameStatus !== 'playing' || completedToday}
                    player={player}
                />
            </div>

            {showStats && (
                <StatsModal
                    player={player}
                    onClose={() => setShowStats(false)}
                />
            )}

            {showConfetti && <ConfettiEffect />}
        </div>
    );
}

export default GameBoard;

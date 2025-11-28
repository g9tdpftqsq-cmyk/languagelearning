import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { getWordsByLevel } from '../data/germanWords';
import { getWordsByLevel as getDutchWords } from '../data/dutchWords';
import { getTodayString, getDailyWordIndex } from '../utils/dateUtils';
import './HomePage.css';

function HomePage({ onSelectPlayer }) {
    const [dailyGerman, setDailyGerman] = useState(null);
    const [dailyDutch, setDailyDutch] = useState(null);
    const [hiddenWords, setHiddenWords] = useState([]);

    useEffect(() => {
        // Get daily words for display
        const today = getTodayString();
        const germanList = getWordsByLevel(1); // Show level 1 words as teaser
        const dutchList = getDutchWords(1);

        const germanIndex = getDailyWordIndex(today, 1, germanList.length);
        const dutchIndex = getDailyWordIndex(today, 1, dutchList.length);

        // Pick a different word for the homepage preview (random but consistent for the day)
        // We simply add an offset to the daily index
        const previewGermanIndex = (germanIndex + 5) % germanList.length;
        const previewDutchIndex = (dutchIndex + 5) % dutchList.length;

        setDailyGerman(germanList[previewGermanIndex]);
        setDailyDutch(dutchList[previewDutchIndex]);

        // Generate some random hidden words
        const randomWords = [
            { id: 1, text: "Liefde", hidden: true, x: 10, y: 20 },
            { id: 2, text: "Avontuur", hidden: true, x: 85, y: 15 },
            { id: 3, text: "Samen", hidden: true, x: 15, y: 80 },
            { id: 4, text: "Toekomst", hidden: true, x: 80, y: 75 },
        ];
        setHiddenWords(randomWords);
    }, []);

    const handleSelect = (player) => {
        storage.setPlayer(player);
        onSelectPlayer(player);
    };

    const toggleHiddenWord = (id) => {
        setHiddenWords(prev => prev.map(w =>
            w.id === id ? { ...w, hidden: !w.hidden } : w
        ));
    };

    return (
        <div className="homepage">
            <div className="paper-texture"></div>

            {/* Decorative background elements */}
            {hiddenWords.map(word => (
                <div
                    key={word.id}
                    className={`hidden-word ${word.hidden ? 'blurred' : 'revealed'}`}
                    style={{ left: `${word.x}%`, top: `${word.y}%` }}
                    onClick={() => toggleHiddenWord(word.id)}
                >
                    {word.text}
                </div>
            ))}

            <div className="homepage-content">
                <header className="hand-drawn-header">
                    <h1 className="title">Dagelijkse Taal Puzzel</h1>
                    <div className="decoration-line"></div>
                    <p className="subtitle">Voor Nino & Johanna</p>
                </header>

                <div className="player-selection">
                    <div className="player-card-wrapper">
                        <button
                            className="player-card nino-card"
                            onClick={() => handleSelect('nino')}
                        >
                            <div className="image-frame">
                                <img src="/assets/nino.jpg" alt="Nino" />
                            </div>
                            <div className="card-label">
                                <h2>Nino</h2>
                                <span className="learning-badge">Leert Duits 🇩🇪</span>
                            </div>
                        </button>
                        {dailyGerman && (
                            <div className="word-preview">
                                <span className="preview-label">Woord van de dag:</span>
                                <span className="preview-word">{dailyGerman.word}</span>
                            </div>
                        )}
                    </div>

                    <div className="player-card-wrapper">
                        <button
                            className="player-card johanna-card"
                            onClick={() => handleSelect('johanna')}
                        >
                            <div className="image-frame">
                                <img src="/assets/johanna.jpg" alt="Johanna" />
                            </div>
                            <div className="card-label">
                                <h2>Johanna</h2>
                                <span className="learning-badge">Leert Nederlands 🇳🇱</span>
                            </div>
                        </button>
                        {dailyDutch && (
                            <div className="word-preview">
                                <span className="preview-label">Woord van de dag:</span>
                                <span className="preview-word">{dailyDutch.word}</span>
                            </div>
                        )}
                    </div>
                </div>

                <footer className="hand-drawn-footer">
                    <p>Elke dag een nieuw woordje leren ✨</p>
                    <div className="doodles">
                        <span>✏️</span>
                        <span>📚</span>
                        <span>💭</span>
                    </div>
                </footer>
            </div>
        </div>
    );
}

export default HomePage;

import { storage } from '../utils/storage';
import './StatsModal.css';

function StatsModal({ player, onClose }) {
    const currentStreak = storage.getCurrentStreak();
    const bestStreak = storage.getBestStreak();
    const totalWins = storage.getTotalWins();
    const totalGames = storage.getTotalGames();
    const level = storage.getLevel();
    const streakProgress = storage.getStreakProgress();
    const learnedWords = storage.getLearnedWords();

    const winPercentage = totalGames > 0 ? Math.round((totalWins / totalGames) * 100) : 0;
    const progressPercentage = (streakProgress / 5) * 100;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>📊 Statistieken</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <div className="stats-grid">
                    <div className="stat-item">
                        <div className="stat-value">{totalGames}</div>
                        <div className="stat-label">Gespeeld</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">{winPercentage}%</div>
                        <div className="stat-label">Gewonnen</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">🔥 {currentStreak}</div>
                        <div className="stat-label">Huidige Streak</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-value">⭐ {bestStreak}</div>
                        <div className="stat-label">Beste Streak</div>
                    </div>
                </div>

                <div className="level-info">
                    <h3>Level {level}</h3>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                    <p className="progress-text">
                        {streakProgress}/5 dagen voor Level {level < 3 ? level + 1 : 'MAX'}
                    </p>
                </div>

                <div className="learned-words-section">
                    <h3>📚 Geleerde Woorden ({learnedWords.length})</h3>
                    <div className="learned-words-list">
                        {learnedWords.length === 0 ? (
                            <p className="no-words">Nog geen woorden geleerd. Begin vandaag!</p>
                        ) : (
                            learnedWords.slice().reverse().slice(0, 10).map((word, i) => (
                                <div key={i} className="learned-word-item">
                                    <div className="word-pair">
                                        <strong>{word.word}</strong> = {word.translation}
                                    </div>
                                    <div className="word-meta">
                                        {word.date} • {word.attempts} pogingen
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    {learnedWords.length > 10 && (
                        <p className="more-words">En {learnedWords.length - 10} meer...</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default StatsModal;

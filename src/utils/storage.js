// LocalStorage management for game state

const STORAGE_KEYS = {
    PLAYER: 'language-app-player',
    LEVEL: 'language-app-level',
    CURRENT_STREAK: 'language-app-current-streak',
    BEST_STREAK: 'language-app-best-streak',
    LAST_PLAYED: 'language-app-last-played',
    COMPLETED_TODAY: 'language-app-completed-today',
    LEARNED_WORDS: 'language-app-learned-words',
    GAME_STATE: 'language-app-game-state',
    TOTAL_WINS: 'language-app-total-wins',
    TOTAL_GAMES: 'language-app-total-games',
    STREAK_PROGRESS: 'language-app-streak-progress'
};

export const storage = {
    // Player selection
    getPlayer: () => localStorage.getItem(STORAGE_KEYS.PLAYER),
    setPlayer: (player) => localStorage.setItem(STORAGE_KEYS.PLAYER, player),

    // Level
    getLevel: () => parseInt(localStorage.getItem(STORAGE_KEYS.LEVEL) || '1'),
    setLevel: (level) => localStorage.setItem(STORAGE_KEYS.LEVEL, level.toString()),

    // Streaks
    getCurrentStreak: () => parseInt(localStorage.getItem(STORAGE_KEYS.CURRENT_STREAK) || '0'),
    setCurrentStreak: (streak) => localStorage.setItem(STORAGE_KEYS.CURRENT_STREAK, streak.toString()),

    getBestStreak: () => parseInt(localStorage.getItem(STORAGE_KEYS.BEST_STREAK) || '0'),
    setBestStreak: (streak) => localStorage.setItem(STORAGE_KEYS.BEST_STREAK, streak.toString()),

    // Streak progress (days at current level)
    getStreakProgress: () => parseInt(localStorage.getItem(STORAGE_KEYS.STREAK_PROGRESS) || '0'),
    setStreakProgress: (progress) => localStorage.setItem(STORAGE_KEYS.STREAK_PROGRESS, progress.toString()),

    // Last played date
    getLastPlayed: () => localStorage.getItem(STORAGE_KEYS.LAST_PLAYED),
    setLastPlayed: (date) => localStorage.setItem(STORAGE_KEYS.LAST_PLAYED, date),

    // Completed today
    getCompletedToday: () => localStorage.getItem(STORAGE_KEYS.COMPLETED_TODAY) === 'true',
    setCompletedToday: (completed) => localStorage.setItem(STORAGE_KEYS.COMPLETED_TODAY, completed.toString()),

    // Learned words
    getLearnedWords: () => {
        const words = localStorage.getItem(STORAGE_KEYS.LEARNED_WORDS);
        return words ? JSON.parse(words) : [];
    },
    addLearnedWord: (wordData) => {
        const words = storage.getLearnedWords();
        words.push(wordData);
        localStorage.setItem(STORAGE_KEYS.LEARNED_WORDS, JSON.stringify(words));
    },

    // Game state
    getGameState: () => {
        const state = localStorage.getItem(STORAGE_KEYS.GAME_STATE);
        return state ? JSON.parse(state) : null;
    },
    setGameState: (state) => {
        localStorage.setItem(STORAGE_KEYS.GAME_STATE, JSON.stringify(state));
    },
    clearGameState: () => {
        localStorage.removeItem(STORAGE_KEYS.GAME_STATE);
    },

    // Statistics
    getTotalWins: () => parseInt(localStorage.getItem(STORAGE_KEYS.TOTAL_WINS) || '0'),
    setTotalWins: (wins) => localStorage.setItem(STORAGE_KEYS.TOTAL_WINS, wins.toString()),
    incrementWins: () => {
        const wins = storage.getTotalWins();
        storage.setTotalWins(wins + 1);
    },

    getTotalGames: () => parseInt(localStorage.getItem(STORAGE_KEYS.TOTAL_GAMES) || '0'),
    setTotalGames: (games) => localStorage.setItem(STORAGE_KEYS.TOTAL_GAMES, games.toString()),
    incrementGames: () => {
        const games = storage.getTotalGames();
        storage.setTotalGames(games + 1);
    },

    // Clear all data
    clearAll: () => {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    }
};

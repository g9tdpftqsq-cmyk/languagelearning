// Date utility functions for daily word selection

export const getTodayString = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
};

export const getDailyWordIndex = (dateString, level, wordListLength) => {
    // Create a deterministic index based on date and level
    const hash = dateString.split('').reduce((acc, char) => {
        return acc + char.charCodeAt(0);
    }, 0);

    const levelMultiplier = level * 1000;
    const seed = hash + levelMultiplier;

    return seed % wordListLength;
};

export const isNewDay = (lastPlayedDate) => {
    if (!lastPlayedDate) return true;
    return lastPlayedDate !== getTodayString();
};

export const getYesterdayString = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
};

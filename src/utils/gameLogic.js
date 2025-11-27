// Core game logic functions

export const checkGuess = (guess, target) => {
    const result = [];
    const targetLetters = target.split('');
    const guessLetters = guess.split('');
    const used = new Array(target.length).fill(false);

    // First pass: mark correct positions (green)
    for (let i = 0; i < guessLetters.length; i++) {
        if (guessLetters[i] === targetLetters[i]) {
            result[i] = 'correct';
            used[i] = true;
        }
    }

    // Second pass: mark present but wrong position (yellow)
    for (let i = 0; i < guessLetters.length; i++) {
        if (result[i] === 'correct') continue;

        const foundIndex = targetLetters.findIndex((letter, idx) =>
            letter === guessLetters[i] && !used[idx]
        );

        if (foundIndex !== -1) {
            result[i] = 'present';
            used[foundIndex] = true;
        } else {
            result[i] = 'absent';
        }
    }

    return result;
};

export const isValidGuess = (guess) => {
    // Basic validation: must be 5 letters
    return guess && guess.length === 5 && /^[A-ZÄÖÜß]+$/i.test(guess);
};

export const normalizeWord = (word) => {
    // Normalize special characters for comparison
    return word
        .toUpperCase()
        .replace(/Ä/g, 'A')
        .replace(/Ö/g, 'O')
        .replace(/Ü/g, 'U')
        .replace(/ß/g, 'SS');
};

export const getKeyboardStatus = (guesses, target) => {
    const status = {};

    guesses.forEach(guess => {
        const result = checkGuess(guess, target);
        guess.split('').forEach((letter, i) => {
            const currentStatus = status[letter];
            const newStatus = result[i];

            // Priority: correct > present > absent
            if (newStatus === 'correct') {
                status[letter] = 'correct';
            } else if (newStatus === 'present' && currentStatus !== 'correct') {
                status[letter] = 'present';
            } else if (!currentStatus) {
                status[letter] = newStatus;
            }
        });
    });

    return status;
};

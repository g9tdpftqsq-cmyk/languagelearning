import { checkGuess } from '../utils/gameLogic';
import './Grid.css';

const MAX_GUESSES = 6;
const WORD_LENGTH = 5;

function Grid({ guesses, currentGuess, targetWord, shake }) {
    const empties = MAX_GUESSES - guesses.length - (currentGuess ? 1 : 0);

    return (
        <div className="grid">
            {/* Completed guesses */}
            {guesses.map((guess, i) => (
                <Row key={i} guess={guess} targetWord={targetWord} isSubmitted={true} />
            ))}

            {/* Current guess */}
            {currentGuess && (
                <Row guess={currentGuess} targetWord={targetWord} isSubmitted={false} shake={shake} />
            )}

            {/* Empty rows */}
            {Array(empties).fill(null).map((_, i) => (
                <Row key={`empty-${i}`} guess="" targetWord={targetWord} isSubmitted={false} />
            ))}
        </div>
    );
}

function Row({ guess, targetWord, isSubmitted, shake }) {
    const letters = guess.split('');
    const empties = WORD_LENGTH - letters.length;
    const result = isSubmitted ? checkGuess(guess, targetWord) : [];

    return (
        <div className={`grid-row ${shake ? 'shake' : ''}`}>
            {letters.map((letter, i) => (
                <div
                    key={i}
                    className={`grid-cell ${isSubmitted ? `flip ${result[i]}` : 'filled'}`}
                    style={isSubmitted ? { animationDelay: `${i * 0.1}s` } : {}}
                >
                    {letter}
                </div>
            ))}
            {Array(empties).fill(null).map((_, i) => (
                <div key={`empty-${i}`} className="grid-cell"></div>
            ))}
        </div>
    );
}

export default Grid;

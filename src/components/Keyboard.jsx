import { useEffect } from 'react';
import './Keyboard.css';

const GERMAN_LAYOUT = [
    ['Q', 'W', 'E', 'R', 'T', 'Z', 'U', 'I', 'O', 'P', 'Ü'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ö', 'Ä'],
    ['ENTER', 'Y', 'X', 'C', 'V', 'B', 'N', 'M', 'ß', 'BACKSPACE']
];

const DUTCH_LAYOUT = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
];

function Keyboard({ onKeyPress, keyStatus, disabled, player }) {
    const layout = player === 'nino' ? GERMAN_LAYOUT : DUTCH_LAYOUT;

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (disabled) return;

            if (e.key === 'Enter') {
                onKeyPress('ENTER');
            } else if (e.key === 'Backspace') {
                onKeyPress('BACKSPACE');
            } else if (/^[a-zäöüß]$/i.test(e.key)) {
                onKeyPress(e.key.toUpperCase());
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onKeyPress, disabled]);

    const handleClick = (key) => {
        if (disabled) return;
        onKeyPress(key);
    };

    return (
        <div className="keyboard">
            {layout.map((row, i) => (
                <div key={i} className="keyboard-row">
                    {row.map(key => (
                        <button
                            key={key}
                            className={`keyboard-key ${key.length > 1 ? 'special' : ''} ${keyStatus[key] || ''}`}
                            onClick={() => handleClick(key)}
                            disabled={disabled}
                        >
                            {key === 'BACKSPACE' ? '⌫' : key}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default Keyboard;

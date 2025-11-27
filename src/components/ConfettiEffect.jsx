import { useEffect, useState } from 'react';
import './ConfettiEffect.css';

function ConfettiEffect() {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        const newParticles = Array.from({ length: 50 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            animationDuration: 2 + Math.random() * 3,
            animationDelay: Math.random() * 0.5,
            color: ['#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#ffd700', '#ff6b6b'][Math.floor(Math.random() * 6)]
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="confetti-container">
            {particles.map(particle => (
                <div
                    key={particle.id}
                    className="confetti-particle"
                    style={{
                        left: `${particle.left}%`,
                        animationDuration: `${particle.animationDuration}s`,
                        animationDelay: `${particle.animationDelay}s`,
                        backgroundColor: particle.color
                    }}
                />
            ))}
        </div>
    );
}

export default ConfettiEffect;

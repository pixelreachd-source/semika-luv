import React, { useEffect, useRef } from 'react';

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  opacity: number;
  fadeSpeed: number;
  swaySpeed: number;
  scaleSpeed: number;
}

export default function FloatingHearts() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: HeartParticle[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Helper to draw a heart shape
    const drawHeart = (x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      
      // We will draw a heart shape
      const d = size;
      ctx.moveTo(0, 0);
      // Bezier curves to form heart cheeks
      ctx.bezierCurveTo(-d / 2, -d / 2, -d, d / 3, 0, d * 1.1);
      ctx.bezierCurveTo(d, d / 3, d / 2, -d / 2, 0, 0);

      // Soft pink color #F8D7E8 with opacity
      ctx.fillStyle = `rgba(248, 215, 232, ${opacity})`;
      ctx.fill();
      ctx.restore();
    };

    // Spawn a single heart particle
    const createHeart = (atBottom = false): HeartParticle => {
      return {
        x: Math.random() * canvas.width,
        y: atBottom ? canvas.height + 20 : Math.random() * canvas.height,
        size: 8 + Math.random() * 16,
        speedY: -(0.4 + Math.random() * 0.8),
        speedX: (Math.random() - 0.5) * 0.3,
        angle: Math.random() * Math.PI,
        opacity: 0.1 + Math.random() * 0.5,
        fadeSpeed: 0.002 + Math.random() * 0.003,
        swaySpeed: 0.01 + Math.random() * 0.02,
        scaleSpeed: 0.005 + Math.random() * 0.01
      };
    };

    // Pre-populate particles
    for (let i = 0; i < 40; i++) {
      particles.push(createHeart(false));
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Move particle upwards
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time * p.swaySpeed) * 0.25;

        // Draw the heart shape (pointing up, so let's adjust coords)
        drawHeart(p.x, p.y, p.size, p.opacity);

        // Respawn if off screen or fully transparent
        if (p.y < -20) {
          particles[index] = createHeart(true);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-10 mix-blend-multiply opacity-85" 
      id="floating-hearts-canvas"
    />
  );
}

import { useState, useEffect, useRef } from "react";

const BOOT_LINES = [
  "> INITIALIZING SYSTEM...",
  "> LOADING MODULES...",
  "> ESTABLISHING SECURE CONNECTION...",
  "> VERIFYING IDENTITY...",
  "> ACCESS GRANTED.",
];

const REDIRECT_URL = "https://harshalhonde.com";

export default function App() {
  const [phase, setPhase] = useState(0); // 0=boot, 1=reveal, 2=redirect
  const [bootIndex, setBootIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [showSubtext, setShowSubtext] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const cursorRef = useRef(null);

  // Phase 0: Boot-up lines
  useEffect(() => {
    if (phase !== 0) return;
    if (bootIndex < BOOT_LINES.length) {
      const timer = setTimeout(() => {
        setBootIndex((i) => i + 1);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setPhase(1), 600);
      return () => clearTimeout(timer);
    }
  }, [phase, bootIndex]);

  // Phase 1: Type "Harshal has created another one"
  const revealText = "Harshal has created another one";
  useEffect(() => {
    if (phase !== 1) return;
    if (typedText.length < revealText.length) {
      const timer = setTimeout(() => {
        setTypedText(revealText.slice(0, typedText.length + 1));
      }, 50);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowSubtext(true), 400);
      return () => clearTimeout(timer);
    }
  }, [phase, typedText]);

  useEffect(() => {
    if (showSubtext) {
      const timer = setTimeout(() => setPhase(2), 2000);
      return () => clearTimeout(timer);
    }
  }, [showSubtext]);

  // Phase 2: Progress bar + redirect
  useEffect(() => {
    if (phase !== 2) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => {
          window.location.href = REDIRECT_URL;
        }, 800);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  return (
    <div className={`splash-container ${fadeOut ? "fade-out" : ""}`}>
      {/* Scanline overlay */}
      <div className="scanlines" />

      {/* CRT vignette */}
      <div className="vignette" />

      {/* Floating particles */}
      <div className="particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="content">
        {/* Phase 0: Boot sequence */}
        {phase === 0 && (
          <div className="boot-sequence">
            <div className="terminal-header">
              <span className="terminal-dot red" />
              <span className="terminal-dot yellow" />
              <span className="terminal-dot green" />
              <span className="terminal-title">system_boot.sh</span>
            </div>
            <div className="terminal-body">
              {BOOT_LINES.slice(0, bootIndex).map((line, i) => (
                <div
                  key={i}
                  className="boot-line"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {line}
                </div>
              ))}
              <span className="cursor" ref={cursorRef}>
                █
              </span>
            </div>
          </div>
        )}

        {/* Phase 1: Reveal */}
        {phase === 1 && (
          <div className="reveal-phase">
            <div className="glitch-wrapper">
              <h1 className="glitch-text" data-text={typedText}>
                {typedText}
                <span className="typing-cursor">|</span>
              </h1>
            </div>
            {showSubtext && (
              <div className="subtext-container">
                <p className="subtext">
                  <span className="arrow">→</span> which is at{" "}
                  <a
                    href={REDIRECT_URL}
                    className="domain-link"
                    onClick={(e) => e.preventDefault()}
                  >
                    harshalhonde.com
                  </a>
                </p>
              </div>
            )}
          </div>
        )}

        {/* Phase 2: Redirect */}
        {phase === 2 && (
          <div className="redirect-phase">
            <div className="redirect-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 3l4 4-4 4" />
                <path d="M17 7H7a4 4 0 000 8h1" />
              </svg>
            </div>
            <h2 className="redirect-text">
              {"> REDIRECTING TO PORTFOLIO V2..."}
            </h2>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
              <span className="progress-text">{progress}%</span>
            </div>
            <p className="redirect-url">
              <span className="url-protocol">https://</span>
              harshalhonde.com
            </p>
          </div>
        )}
      </div>

      {/* Bottom status bar */}
      <div className="status-bar">
        <span className="status-left">
          <span className="status-dot" /> SYSTEM ONLINE
        </span>
        <span className="status-right">v1.0 → v2.0</span>
      </div>
    </div>
  );
}

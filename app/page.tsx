import DitherBackground from "./DitherBackground";

export default function Home() {
  return (
    <section className="hero" id="hero">
      {/* ── Animated WebGL Background ──────────────────── */}
      <div className="hero__background">
        <DitherBackground />
      </div>

      {/* ── Overlay Content ────────────────────────────── */}
      <div className="hero__content glass-panel">
        <h1 className="hero__name animate-in animate-in--delay-1">
          Daksh Deshpande
        </h1>

        <p className="hero__role animate-in animate-in--delay-2">
          B.Tech 2nd Year Student
        </p>

        <hr className="hero__divider animate-in animate-in--delay-2" />

        <p className="hero__tagline animate-in animate-in--delay-3">
          Aspiring Software Engineer &amp; Full-Stack Developer
        </p>

        <p className="hero__skills animate-in animate-in--delay-4">
          Python &middot; JavaScript &middot; React &middot; Node.js &middot;
          HTML &middot; CSS &middot; MongoDB &middot; C &middot; C++ &middot;
          Data Structures &amp; Algorithms
        </p>

        <nav className="hero__links animate-in animate-in--delay-5" aria-label="Social links">
          <a
            className="hero__link"
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            id="link-github"
          >
            GitHub
          </a>
          <a
            className="hero__link"
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            id="link-linkedin"
          >
            LinkedIn
          </a>
          <a
            className="hero__link"
            href="mailto:hello@example.com"
            id="link-email"
          >
            Contact
          </a>
        </nav>
      </div>
    </section>
  );
}

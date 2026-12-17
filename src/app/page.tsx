import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="ambient" />

      <main className="simple">
        <div className="simple-inner">
          <div className="simple-brand">
            <Image
              src="/icon-1024.png"
              alt="PitchIQ app icon"
              width={92}
              height={92}
              priority
            />
          </div>

          <h1 className="simple-title">
            Read the game.
            <br />
            <span className="grad-accent">Call the pitch.</span>
          </h1>

          <p className="simple-lead">
            The training tool that helps catchers and pitchers think one pitch
            ahead — powered by real game data.
          </p>

          <div className="simple-cta">
            <a
              className="btn-store"
              href="https://apps.apple.com/app/id6783911918"
              aria-label="Download PitchIQ on the App Store"
            >
              <span className="glyph">
                <i />
                <i className="lit" />
                <i />
                <i />
              </span>
              <span className="store-txt">
                <small>Download on the</small>
                <b>App&nbsp;Store</b>
              </span>
            </a>
          </div>

          <div className="simple-note">
            <span className="dotline" />
            <span>Now on iPhone &amp; iPad</span>
            <span className="dotline" />
          </div>

          <Link className="simple-coaches" href="/coaches">
            Coach a team? See PitchIQ for teams &rarr;
          </Link>

          <a className="simple-contact" href="mailto:hello@predictivesports.io">
            hello@predictivesports.io
          </a>
        </div>

        <footer className="simple-footer">
          <nav>
            <Link href="/coaches">For Coaches</Link>
            <Link href="/support">Support</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/parents">For Parents</Link>
          </nav>
          <span>&copy; 2026 Predictive Sports, LLC</span>
        </footer>
      </main>
    </>
  );
}

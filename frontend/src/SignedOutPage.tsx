import { SignInButton, SignUpButton } from "@clerk/react";
import "./Landing.css";
import { Link } from "react-router";

// The hero card's example week. Illustration, not live data, and labeled
// that way on the page. Only satellites Zenith actually tracks.
const SAMPLE_PASSES = [
    { day: "Tonight", name: "ISS (Zarya)", detail: "9:06pm · 74° W · 6 min", quality: "Excellent" },
    { day: "Tonight", name: "Tiangong (CSS)", detail: "9:41pm · 38° SSE · 4 min", quality: "Good" },
    { day: "Tomorrow", name: "ISS (Zarya)", detail: "8:19pm · 41° NW · 5 min", quality: "Excellent" },
    { day: "Thu", name: "Hubble", detail: "9:58pm · 22° SSW · 3 min", quality: "Fair" },
];

const STEPS = [
    {
        title: "Say where you'll be standing",
        text: "A city, a back garden, a campsite two hours out of town. Passes depend entirely on where you are: a satellite that goes straight overhead for you can be below the horizon for someone a few hundred miles away.",
    },
    {
        title: "Pick what you want to see",
        text: "Start with the space station. It's the brightest thing up there and the easiest first sighting.",
    },
    {
        title: "Go outside at the right minute",
        text: "Every pass comes with one plain sentence: where to face, how high to look, and how long it stays visible. No star charts and no jargon to look up first.",
    },
];

const SIGHTS = [
    {
        title: "The space station",
        text: "Brighter than every star, crossing the sky in about six minutes. Once you've seen it, you can't miss it again.",
    },
    {
        title: "Tiangong",
        text: "China's space station. A little fainter than the ISS, and just as easy to follow once you know where to look.",
    },
    {
        title: "Hubble",
        text: "The famous telescope. Its orbit stays near the equator, so it's visible from roughly the southern half of the US and further south.",
    },
];

function SignedOutPage() {
    return (
        <div className="landing">
            {/* ---- Header ---- */}
            <header className="landing-header">
                <div className="landing-inner landing-header-row">
                    <span className="landing-brand">
                        <span className="landing-dot" />
                        Zenith
                    </span>
                    {/* These jump down the page to the section with that id */}
                    <nav className="landing-nav" aria-label="Sections">
                        <a href="#how">How it works</a>
                        <a href="#see">What you can see</a>
                        <a href="#accuracy">Accuracy</a>
                    </nav>
                    <SignUpButton mode="modal">
                        <button className="landing-btn">Create account</button>
                    </SignUpButton>
                </div>
            </header>

            {/* ---- Hero ---- */}
            <section className="landing-inner landing-hero">
                <div>
                    <h1 className="landing-title">
                        Satellites cross over you most clear nights.{" "}
                        <span className="landing-title-accent">Zenith tells you when to look up.</span>
                    </h1>
                    <p className="landing-lead">
                        You don't need a telescope or any idea what you're doing. Tell Zenith where
                        you'll be standing and which satellites interest you, and you get a week of
                        pass times, each with the direction to face, how high to look, and how long
                        it stays up.
                    </p>
                    <div className="landing-actions">
                        <SignUpButton mode="modal">
                            <button className="landing-btn">Create a free account</button>
                        </SignUpButton>
                        <SignInButton mode="modal">
                            <button className="landing-link">Log in</button>
                        </SignInButton>
                    </div>
                    <p className="landing-small">
                        An account saves your location and your satellite list, so your week is
                        ready every time you open it.
                    </p>
                </div>

                {/* Example week card */}
                <div className="landing-card">
                    <p className="landing-card-eyebrow">Example week</p>
                    <p className="landing-card-title">4 viewings, 7 nights</p>
                    {SAMPLE_PASSES.map((pass, index) => (
                        // The list never changes order, so position is a safe key
                        <div key={index} className="landing-card-row">
                            <span className={pass.day === "Tonight" ? "landing-card-day tonight" : "landing-card-day"}>
                                {pass.day}
                            </span>
                            <span className="landing-card-main">
                                <span className="landing-card-name">{pass.name}</span>
                                <span className="landing-card-detail">{pass.detail}</span>
                            </span>
                            {/* Same color classes as the real pass cards */}
                            <span className={`quality-${pass.quality.toLowerCase()}`}>{pass.quality}</span>
                        </div>
                    ))}
                    <p className="landing-card-note">
                        Every viewing opens its own page, with one sentence telling you where to look.
                    </p>
                </div>
            </section>

            {/* ---- How it works ---- */}
            <section id="how" className="landing-inner landing-section">
                <p className="landing-eyebrow">How it works</p>
                {STEPS.map((step, index) => (
                    <div key={step.title} className="landing-step">
                        {/* padStart(2, "0") turns 1 into "01" */}
                        <span className="landing-step-num">{String(index + 1).padStart(2, "0")}</span>
                        <h3 className="landing-step-title">{step.title}</h3>
                        <p className="landing-step-text">{step.text}</p>
                    </div>
                ))}
            </section>

            {/* ---- What you can see ---- */}
            <section id="see" className="landing-inner landing-section">
                <p className="landing-eyebrow">What you can see</p>
                <h2 className="landing-h2">More crosses over than you'd think</h2>
                <p className="landing-lead">
                    All of these are visible with nothing but your eyes, from an ordinary back
                    garden, on an ordinary clear night.
                </p>
                <div className="landing-sights">
                    {SIGHTS.map((sight) => (
                        <div key={sight.title} className="landing-sight">
                            <h3 className="landing-sight-title">{sight.title}</h3>
                            <p className="landing-sight-text">{sight.text}</p>
                        </div>
                    ))}
                </div>
                <p className="landing-small">More satellites are on the way as the catalog grows.</p>
            </section>

            {/* ---- Accuracy band (full width) ---- */}
            <section id="accuracy" className="landing-band">
                <div className="landing-inner">
                    <h2 className="landing-h2">The times come from real orbital data, not an estimate</h2>
                    <div className="landing-facts">
                        <div>
                            <p className="landing-fact-label">Orbital data</p>
                            <p>Public tracking data from CelesTrak, refreshed daily so the times don't drift.</p>
                        </div>
                        <div>
                            <p className="landing-fact-label">The math</p>
                            <p>Passes are computed with Skyfield, an open-source astronomy library, and checked against Heavens-Above.</p>
                        </div>
                        <div>
                            <p className="landing-fact-label">Your clock</p>
                            <p>Times are always local to the place you're watching from, not your phone's zone if you've traveled.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---- Final call to action ---- */}
            <section className="landing-inner landing-section">
                <h2 className="landing-h2">Next clear night, know what's up there</h2>
                <p className="landing-lead">
                    Making an account takes about a minute: one location, one satellite, and your
                    week fills in.
                </p>
                <div className="landing-actions">
                    <SignUpButton mode="modal">
                        <button className="landing-btn">Create a free account</button>
                    </SignUpButton>
                    <SignInButton mode="modal">
                        <button className="landing-link">I already have one</button>
                    </SignInButton>
                </div>
            </section>

            {/* ---- Footer ---- */}
            <footer className="landing-inner landing-footer">
                <span className="landing-brand">Zenith</span>
                <span>For anyone who’s ever wondered what that moving star was.</span>
                <Link to="/privacy">Privacy policy</Link>
            </footer>
        </div>
    );
}

export default SignedOutPage;
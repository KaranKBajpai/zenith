import { useState } from "react";
import { useClerk, useUser } from "@clerk/react";
import { formatTime, getClockFormat, setClockFormat, type ClockFormat } from "./format";
import "./Settings.css";

// Where the code lives, for the About card
const REPO_URL = "https://github.com/KaranKBajpai/zenith";

function Settings() {
    // The signed-in user's details (we only need the email).
    const { user } = useUser();
    // Clerk actions: open the account screen, sign out.
    const { openUserProfile, signOut } = useClerk();

    // Start from whatever this browser saved last time.
    const [clock, setClock] = useState<ClockFormat>(getClockFormat());

    function chooseClock(format: ClockFormat) {
        setClockFormat(format); // remember it (survives reloads)
        setClock(format); // redraw this page right away
    }

    // The current time on this device, in the chosen format, as a preview
    const deviceTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const preview = formatTime(new Date().toISOString(), deviceTz);

    // ?. = "if it exists". Shows nothing until Clerk has loaded the user.
    const email = user?.primaryEmailAddress?.emailAddress;

    return (
        <main className="page">
            <h1 className="page-title">Settings</h1>

            {/* ---- Account ---- */}
            <p className="settings-heading">Account</p>
            <section className="settings-card">
                <div className="settings-row">
                    <div>
                        <p className="settings-label">Signed in as</p>
                        <p className="settings-value">{email ?? "..."}</p>
                    </div>
                </div>

                {/* Opens Clerk's own account screen over this page */}
                <button type="button" className="settings-row settings-action" onClick={() => openUserProfile()}>
                    <div>
                        <p className="settings-value">Manage account</p>
                        <p className="settings-sub">Password, email address and sign-in methods</p>
                    </div>
                    <span className="settings-chevron">›</span>
                </button>

                {/* redirectUrl: "/" so the next sign-in lands on Home, not here */}
                <button type="button" className="settings-row settings-action" onClick={() => signOut({ redirectUrl: "/"})}>
                    <p className="settings-value">Sign out</p>
                </button>
            </section>

            {/* ---- Display ---- */}
            <p className="settings-heading">Display</p>
            <section className="settings-card">
                <div className="settings-row">
                    <div>
                        <p className="settings-value">Clock</p>
                        <p className="settings-sub">Right now: {preview}</p>
                    </div>
                    {/* Two buttons that act like one switch */}
                    <div className="segmented" role="group" aria-label="Clock format">
                        <button
                            type="button"
                            className={clock === "12h" ? "segmented-option active" : "segmented-option"}
                            onClick={() => chooseClock("12h")}
                        >
                            12-hour
                        </button>
                        <button 
                            type="button"
                            className={clock === "24h" ? "segmented-option active" : "segmented-option"}
                            onClick={() => chooseClock("24h")}
                        >
                            24-hour
                        </button>
                    </div>
                </div>
                <p className="settings-note">Saved on this device.</p>
            </section>


            {/* ---- About ---- */}
            <p className="settings-heading">About</p>
            <section className="settings-card">
                <div className="settings-row">
                    <div>
                        <p className="settings-value">Where the data comes from</p>
                        <p className="settings-sub">
                            Orbital data from CelesTrak, refreshed daily. Passes computed with Skyfield.
                            Place search by{" "}
                            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
                                © OpenStreetMap contributors
                            </a>
                            .
                        </p>
                    </div>
                </div>
                <a className="settings-row settings-action" href={REPO_URL} target="_blank" rel="noreferrer">
                    <p className="settings-value">Source code on GitHub</p>
                    <span className="settings-chevron">↗</span>
                </a>
            </section>
        </main>
    );
}

export default Settings;
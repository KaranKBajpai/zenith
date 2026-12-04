import { Link } from "react-router";
import "./Privacy.css";

// Bump the date every time you edit the policy, so readers know which version they're reading.
const CONTACT_EMAIL = "mr.karanb@gmail.com";
const LAST_UPDATED = "December 4, 2026";

// Public page: no sign-in needed. Plain words on purpose.
function Privacy() {
    return (
        <main className="page privacy-page">
            <Link to="/" className="privacy-back">← Back to Zenith</Link>

            <h1>Privacy Policy</h1>
            <p className="privacy-updated">Last updated: {LAST_UPDATED}</p>

            <p>
                Zenith is a personal project by Karan Bajpai. It tells you when
                satellites will pass over the places you care about. This page
                explains what Zenith stores, why, and how to delete it.
            </p>

            <h2>What Zenith stores</h2>
            <ul>
                <li><strong>Your account:</strong> your email address, and your name and profile picture if you sign in with Google.</li>
                <li><strong>Places you save:</strong> the name you give each place, its coordinates, and its time zone.</li>
                <li><strong>Satellites you follow.</strong></li>
                <li><strong>Pass predictions</strong> calculated for your places.</li>
            </ul>

            <h2>How it's used</h2>
            <p>
                Only to calculate and show your satellite passes. Zenith has no
                ads, does not sell your data, and does not use tracking or
                analytics tools.
            </p>

            <h2>Services that handle your data</h2>
            <ul>
                <li><strong>Clerk:</strong> sign-in and accounts.</li>
                <li><strong>Google:</strong> only if you choose "Continue with Google."</li>
                <li><strong>Supabase:</strong> the database where your data is stored.</li>
                <li><strong>Fly.io:</strong> runs Zenith's server.</li>
                <li><strong>Vercel:</strong> hosts the website.</li>
                <li>
                    <strong>OpenStreetMap Nominatim:</strong> when you look up a place
                    by name, Zenith's server sends the text you typed to Nominatim
                    to find its coordinates.
                </li>
            </ul>

            <h2>Cookies</h2>
            <p>
                Clerk uses cookies to keep you signed in. Zenith uses no other cookies.
            </p>

            <h2>Deleting your data</h2>
            <p>
                Go to <strong>Settings → Delete account</strong>. This permanently
                deletes your account, your places, the satellites you follow, and
                your passes from Zenith's database.
            </p>

            <h2>Children</h2>
            <p>Zenith is not meant for children under 13.</p>

            <h2>Changes</h2>
            <p>
                If this policy changes, the date at the top of this page will change too.
            </p>

            <h2>Contact</h2>
            <p>
                Questions? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
        </main>
    );
}

export default Privacy;
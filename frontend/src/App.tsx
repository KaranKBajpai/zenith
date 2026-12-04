
import { BrowserRouter, Route, Routes } from "react-router";
import { Show, useAuth } from "@clerk/react";
import { setTokenGetter } from "./api";
import Home from "./Home";
import NavBar from "./NavBar";
import Settings from "./Settings";
import Locations from "./Locations";
import Satellites from "./Satellites";
import PassDetail from "./PassDetail";
import SignedOutPage from "./SignedOutPage";
import Onboarding from "./Onboarding";
import Privacy from "./Privacy";

// Hands Clerk's getToken to api.ts, so every request can carry the token.
// It draws nothing on screen.
function AuthBridge() {
    const { getToken } = useAuth();
    // Set during the draw, not in a useEffect, so it's guaranteed to be in
    // place before any page's useEffect sends its first request.
    setTokenGetter(getToken);
    return null;
}

function MainApp() {
    return (
        <>
            {/* Signed out: show only the sign-in page */}
            <Show when="signed-out">
                <SignedOutPage />
            </Show>

            {/* Signed in: the real app. */}
            <Show when="signed-in">
                {/* Must come before the pages, so the token is ready for their requests. */}
                <AuthBridge />
                {/* Top bar on wide screens, tab bar on phones. Holds the avatar too. */}
                <NavBar />

                {/* Which page shows for which address. */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/satellites" element={<Satellites />} />
                    <Route path="/locations" element={<Locations />} />
                    <Route path="/passes/:id" element={<PassDetail />} />
                    <Route path="/welcome" element={<Onboarding />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </Show>
        </>
    );
}

// Checks the address first, then sign-in.
function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public: anyone can open it, signed in or not.
                    Google needs to reach this to approve sign-in. */}
                <Route path="/privacy" element={<Privacy />} />

                {/* "/*" means "any other address, including deeper ones like /passes/5". */}
                <Route path="/*" element={<MainApp />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
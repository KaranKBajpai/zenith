import { useEffect, useState } from "react";

const DESKTOP_QUERY = "(min-width: 1024px)";

// A custom hook: our own "use..." function, built from React's hooks.
// Returns true when the window is desktop-sized, and re-renders the
// component whenever the window crosses that line
function useIsDesktop(): boolean {
    // matchMedia = the JavaScript version of a CSS media query.
    // The () => ... form runs only on the first render.
    const [isDesktop, setIsDesktop] = useState (
        () => window.matchMedia(DESKTOP_QUERY).matches
    );

    useEffect(() => {
        const media = window.matchMedia(DESKTOP_QUERY);
        // Called by the browser whenvever the window crosses 1024px.
        const update = () => setIsDesktop(media.matches);
        media.addEventListener("change", update);
        // Cleanup: stop listening when the page goes away.
        return () => media.removeEventListener("change", update);
    }, [])

    return isDesktop
}

export default useIsDesktop
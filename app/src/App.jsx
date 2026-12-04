import { Routes, Route, Navigate } from "react-router-dom";
import Dash from "./pages/Dash/Dash.jsx";
import Stats from "./pages/Stats/Stats.jsx";
import Roster from "./pages/Roster/Roster.jsx";
import Navbar from "./components/Navbar.jsx";
import Standings from "./pages/Standings/Standings.jsx";
import InProgress from "./components/InProgress.jsx";
import { getCurrentSeason } from "./utils/season.js";

const today = new Date().toLocaleDateString("fr-CA"); // AAAA-MM-JJ
const season = getCurrentSeason();


const pages = (
    <>
        <Route index element={<Dash />} />
        <Route path="stats" element={<Navigate to={`${season}/2`} replace />} />
        <Route path="stats/:season/:gameType" element={<Stats />} />
        <Route path="roster" element={<Navigate to={season} replace />} />
        <Route path="roster/:season" element={<Roster />} />
        <Route path="standings" element={<Navigate to={`${today}/wildcard`} replace />} />
        <Route path="standings/:date/:format" element={<Standings />} />
        <Route path="schedule" element={<InProgress />} />
    </>
);

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/">{pages}</Route>
                <Route path="/fr">{pages}</Route>
                <Route path="/fr/*" element={<Navigate to="/fr" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
}

export default App;

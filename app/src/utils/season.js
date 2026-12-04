// Mois à partir duquel on passe à la nouvelle saison (0 = janvier, 8 = septembre)
const SEASON_START_MONTH = 8;

export function getCurrentSeason(date = new Date()) {
    const year = date.getFullYear();
    const startYear = date.getMonth() >= SEASON_START_MONTH ? year : year - 1;
    return `${startYear}${startYear + 1}`;
}
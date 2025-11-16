const restaurantModel = require('../models/restaurantModel');
const { normalizeDistanceScore, normalizeRatingScore } = require('../utils/normalizer');

// Bobot faktor algoritma
const WEIGHT_DISTANCE = 0.5;
const WEIGHT_RATING = 0.3;
const WEIGHT_PREFERENCE = 0.2;

async function getRecommendations(userId, userLat, userLon, maxDistance) {
    const nearbyRestos = await restaurantModel.getNearbyRestaurants(userLat, userLon, maxDistance);
    const userPrefs = restaurantModel.getUserPreferences(userId);

    // Hitung skor untuk tiap resto
    const scoredRestos = nearbyRestos.map(resto => {
        const prefValue = userPrefs[resto.category] || 0;
        const Sd = normalizeDistanceScore(resto.distancekm, maxDistance);
        const Sr = normalizeRatingScore(resto.avgrating);
        const Sp = normalizeRatingScore(prefValue);
        const finalScore = WEIGHT_DISTANCE * Sd + WEIGHT_RATING * Sr + WEIGHT_PREFERENCE * Sp;
        return {
            id: resto.id,
            name: resto.name,
            category: resto.category,
            avgrating: resto.avgrating,
            distancekm: resto.distancekm.toFixed(2),
            finalScore: finalScore.toFixed(4)
        };
    });

    // Urutkan berdasarkan skor tertinggi
    scoredRestos.sort((a, b) => b.finalScore - a.finalScore);
    return scoredRestos;
}

module.exports = { getRecommendations };

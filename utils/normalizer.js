// Normalisasi Jarak (0-1)
const normalizeDistanceScore = (distance, maxDistance = 10) => {
    return 1 - Math.min(distance, maxDistance) / maxDistance;
};

// Normalisasi Rating (0-1)
const normalizeRatingScore = (rating, maxRating = 5) => {
    return rating / maxRating;
};

module.exports = { normalizeDistanceScore, normalizeRatingScore };

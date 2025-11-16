const db = require('../config/db');

// Mengambil restoran terdekat dengan Haversine
function getNearbyRestaurants(userLat, userLon, maxDistance) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT id, name, latitude, longitude, avgrating, category,
            6371 * acos(
                cos(radians(?)) * cos(radians(latitude)) *
                cos(radians(longitude) - radians(?)) +
                sin(radians(?)) * sin(radians(latitude))
            ) AS distancekm
            FROM restaurants
            HAVING distancekm <= ?
            ORDER BY distancekm ASC
        `;
        db.query(sql, [userLat, userLon, userLat, maxDistance], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

// Dummy preferensi pengguna
function getUserPreferences(userId) {
    // Sebenarnya ambil dari database, di sini hardcode contoh preferensi
    const mockPrefs = { 'Italia': 5, 'Seafood': 3, 'Jawa': 1 };
    return mockPrefs;
}

module.exports = { getNearbyRestaurants, getUserPreferences };

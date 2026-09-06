// Map crop names to their geo-tagged field photos
// These images are stored in public/crops/ and served as static assets.

const cropImageMap = {
  Rice: "/crops/rice.jpg",
  Wheat: "/crops/wheat.jpg",
  Cotton: "/crops/cotton.jpg",
  Soybean: "/crops/soybean.jpg",
  Sugarcane: "/crops/sugarcane.jpg",
  // Fallbacks — reuse closest match for crops without dedicated images
  Maize: "/crops/rice.jpg",
  Mustard: "/crops/wheat.jpg",
  Bajra: "/crops/wheat.jpg",
  Groundnut: "/crops/soybean.jpg",
};

/**
 * Get the field photo URL for a given crop name.
 * Returns a default crop image if no specific image is found.
 */
export function getCropImage(cropName) {
  if (!cropName) return "/crops/rice.jpg";
  return cropImageMap[cropName] || "/crops/rice.jpg";
}

/**
 * Generate a set of geo-tagged mock photos for a farmer's field verification.
 * Each photo gets a unique caption, timestamp, GPS coordinate, and the correct crop image.
 */
export function generateGeoTaggedPhotos(crop, gps, farmerId) {
  const cropImg = getCropImage(crop);
  const now = new Date();

  return [
    {
      id: `${farmerId}-geo-1`,
      image: cropImg,
      caption: `${crop} field — wide angle overview`,
      dateTime: new Date(now.getTime() - 15 * 60000).toLocaleString("en-IN"),
      gpsLocation: `${gps.lat.toFixed(4)}°N, ${gps.lng.toFixed(4)}°E`,
    },
    {
      id: `${farmerId}-geo-2`,
      image: cropImg,
      caption: `${crop} crop — close-up detail`,
      dateTime: new Date(now.getTime() - 10 * 60000).toLocaleString("en-IN"),
      gpsLocation: `${(gps.lat + 0.0001).toFixed(4)}°N, ${(gps.lng + 0.0001).toFixed(4)}°E`,
    },
    {
      id: `${farmerId}-geo-3`,
      image: cropImg,
      caption: `Field boundary — geo-tagged`,
      dateTime: now.toLocaleString("en-IN"),
      gpsLocation: `${(gps.lat + 0.0002).toFixed(4)}°N, ${(gps.lng - 0.0001).toFixed(4)}°E`,
    },
  ];
}

/**
 * Get a pool of 8 pre-seeded field photos for the mock upload picker.
 * Each entry cycles through existing crop images with deterministic IDs
 * matching the rules in mocks/photoEvidenceRules.js.
 */
export function getFieldPhotos() {
  const images = [
    '/crops/rice.jpg',
    '/crops/wheat.jpg',
    '/crops/cotton.jpg',
    '/crops/soybean.jpg',
    '/crops/sugarcane.jpg',
    '/crops/rice.jpg',
    '/crops/wheat.jpg',
    '/crops/cotton.jpg',
  ];

  return images.map((img, i) => ({
    id: `photo-0${i + 1}`,
    url: img,
  }));
}


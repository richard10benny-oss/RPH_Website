// Photographs live in public/images. `credits.json` beside them records the
// source and licence of each file.
//
// Only rp-hall.jpg is a verified photograph of this hall. Every other stock
// image has been removed from the galleries, the legacy reel and the project
// cards; the slots that used to hold them are empty and waiting for real hall
// photos.
//
// A null or missing key returns null rather than a "/images/null.jpg" that
// would 404 and render as a broken image. Callers should treat null as
// "no photo yet" and show their own empty state.
export const img = (key) => (key ? `/images/${key}.jpg` : null)

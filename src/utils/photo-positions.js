/**
 * Each position is the scroll offset that centers one photo.
 * Subtracting whole loops gives the shortest path to a copy of that photo.
 */
export function distanceToPhoto(position, scrollLeft, loopWidth) {
  const distance = position - scrollLeft;
  return distance - Math.round(distance / loopWidth) * loopWidth;
}

/** Find the photo nearest the center, even when the photos have different widths. */
export function closestPhoto(positions, scrollLeft, loopWidth) {
  let closest = 0;
  let shortest = Infinity;

  for (const [index, position] of positions.entries()) {
    const distance = Math.abs(distanceToPhoto(position, scrollLeft, loopWidth));
    if (distance < shortest) {
      closest = index;
      shortest = distance;
    }
  }

  return closest;
}

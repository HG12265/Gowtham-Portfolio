/**
 * Joins truthy class name strings cleanly without extra dependencies.
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

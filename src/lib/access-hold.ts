/**
 * Access hold — 2 Dec 2026, the Owner's word.
 *
 * Nothing grants app access while the NAPTUNE partner settles what is owed.
 * Every grant path answers as it always did and writes nothing, so no screen
 * breaks and nobody is told more than they already knew. Adding a client still
 * creates the row, but it stays pending and cannot sign in; approving,
 * activating, renewing and verifying a mentor are no-ops.
 *
 * Undo: set ACCESS_HOLD to false and deploy. Nothing in the database needs
 * reversing.
 */
export const ACCESS_HOLD = true;

/** Actions that create or extend app access. */
export function isAccessGrant(type: string, action: string): boolean {
  if (!ACCESS_HOLD) return false;
  if (type === "app_user" && (action === "approve" || action === "activate" || action === "extendAccess")) return true;
  if (type === "renew" && action === "byEmail") return true;
  if (type === "distributor" && action === "verify") return true;
  return false;
}

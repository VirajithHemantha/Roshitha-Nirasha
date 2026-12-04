/** Shared wedding details used by the invitation and the /admin link generator. */
export const GROOM_NAME = "Roshitha";
export const BRIDE_NAME = "Nirasha";

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

/** Combine prefix + name into the name shown on the invitation. "Dear" adds nothing here. */
export function buildDisplayName(prefix: Prefix, rawName: string): string {
  const name = rawName.trim().replace(/\s+/g, " ");
  if (!name) return "";
  switch (prefix) {
    case "Family":
      return `${name} and Family`;
    case "Dear":
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

/** Path segment for a guest: spaces become "_", everything else is URL-encoded. */
export function encodeGuestPath(displayName: string): string {
  return displayName
    .split(" ")
    .map((part) => encodeURIComponent(part))
    .join("_");
}

/** Read the guest's display name from the current URL path, e.g. /Mr._Sanjaya → "Mr. Sanjaya". */
export function guestNameFromPath(pathname: string): string {
  const segment = pathname.replace(/^\/+|\/+$/g, "").split("/")[0] ?? "";
  if (!segment) return "";
  let decoded: string;
  try {
    decoded = decodeURIComponent(segment.replace(/_/g, " "));
  } catch {
    decoded = segment.replace(/_/g, " ");
  }
  return decoded.replace(/\s+/g, " ").trim().slice(0, 80);
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;
}

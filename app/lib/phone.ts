// Landskoder till telefonfältet i Saturnusvänner-formuläret.
// Sverige och grannländerna först, sedan i nummerordning.
export const DEFAULT_DIAL_CODE = "+46";

export const DIAL_CODES: { code: string; country: string }[] = [
  { code: "+46", country: "SE" },
  { code: "+45", country: "DK" },
  { code: "+47", country: "NO" },
  { code: "+358", country: "FI" },
  { code: "+354", country: "IS" },
  { code: "+1", country: "US/CA" },
  { code: "+20", country: "EG" },
  { code: "+27", country: "ZA" },
  { code: "+30", country: "GR" },
  { code: "+31", country: "NL" },
  { code: "+32", country: "BE" },
  { code: "+33", country: "FR" },
  { code: "+34", country: "ES" },
  { code: "+36", country: "HU" },
  { code: "+39", country: "IT" },
  { code: "+40", country: "RO" },
  { code: "+41", country: "CH" },
  { code: "+43", country: "AT" },
  { code: "+44", country: "GB" },
  { code: "+48", country: "PL" },
  { code: "+49", country: "DE" },
  { code: "+52", country: "MX" },
  { code: "+54", country: "AR" },
  { code: "+55", country: "BR" },
  { code: "+56", country: "CL" },
  { code: "+57", country: "CO" },
  { code: "+61", country: "AU" },
  { code: "+64", country: "NZ" },
  { code: "+81", country: "JP" },
  { code: "+82", country: "KR" },
  { code: "+86", country: "CN" },
  { code: "+90", country: "TR" },
  { code: "+91", country: "IN" },
  { code: "+92", country: "PK" },
  { code: "+93", country: "AF" },
  { code: "+98", country: "IR" },
  { code: "+212", country: "MA" },
  { code: "+234", country: "NG" },
  { code: "+251", country: "ET" },
  { code: "+252", country: "SO" },
  { code: "+254", country: "KE" },
  { code: "+351", country: "PT" },
  { code: "+353", country: "IE" },
  { code: "+370", country: "LT" },
  { code: "+371", country: "LV" },
  { code: "+372", country: "EE" },
  { code: "+380", country: "UA" },
  { code: "+381", country: "RS" },
  { code: "+385", country: "HR" },
  { code: "+387", country: "BA" },
  { code: "+420", country: "CZ" },
  { code: "+421", country: "SK" },
  { code: "+961", country: "LB" },
  { code: "+963", country: "SY" },
  { code: "+964", country: "IQ" },
  { code: "+972", country: "IL" },
];

/**
 * Joins country code and number into one international number, e.g.
 * ("+46", "070-123 45 67") -> "+46 701234567". A number typed with its own
 * "+" wins over the chosen code. Returns null when it is not a plausible number.
 */
export function internationalPhone(code: string, number: string): string | null {
  const typed = number.trim();
  const digits = typed.replace(/\D/g, "");
  if (/[^\d\s()+.\-]/.test(typed)) return null;

  if (typed.startsWith("+")) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  if (!DIAL_CODES.some((d) => d.code === code)) return null;
  const national = digits.replace(/^0+/, "");
  if (national.length < 5 || national.length + code.length - 1 > 15) return null;
  return `${code} ${national}`;
}

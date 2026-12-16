export function parseAdminEmails(raw: string | undefined): string[] {
  return (raw ?? '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean)
}

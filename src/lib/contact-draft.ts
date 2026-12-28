const ADDRESS = 'cyberneticstech001@gmail.com';
export const CONTACT_LIMITS = { name: 100, email: 254, subject: 150, message: 2000 } as const;
type Fields = { name: string; email: string; subject: string; message: string };
export function contactDraft(input: Fields): string {
  const name = input.name.trim(), email = input.email.trim(), subject = input.subject.trim(), message = input.message.trim();
  for (const [field, value] of Object.entries({ name, email, subject, message })) {
    if (!value || value.length > CONTACT_LIMITS[field as keyof Fields]) throw new Error('Please complete all fields within the displayed limits.');
  }
  if (/[\r\n\u0000]/.test(name + email + subject) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid name, email and subject.');
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const draft = `mailto:${ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (draft.length > 8000) throw new Error('The draft is too long for an email link. Please shorten it or email us directly.');
  return draft;
}

export const LIMITS = { name: 100, email: 254, phone: 30, message: 2000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9 ().-]{7,}$/;

export function validateContact(body) {
  const data = {};
  const errors = {};
  for (const field of Object.keys(LIMITS)) {
    const value = body?.[field];
    data[field] = typeof value === 'string' ? value.trim() : '';
    if (data[field].length > LIMITS[field]) {
      errors[field] = `Please keep this under ${LIMITS[field]} characters.`;
    }
  }

  if (!data.name) errors.name = 'Please enter your name.';
  if (!EMAIL.test(data.email)) errors.email ??= 'Please enter a valid email address.';
  if (data.phone && !PHONE.test(data.phone)) errors.phone ??= 'Please enter a valid phone number.';
  if (!data.message) errors.message = 'Please tell us a little about your project.';

  return { data, errors, valid: Object.keys(errors).length === 0 };
}

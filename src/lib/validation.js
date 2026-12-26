export const FIELDS = ['name', 'email', 'subject', 'message'];

export const LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 2000 },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an error message for one field, or '' when it is valid. */
export function validateField(name, rawValue) {
  const value = (rawValue ?? '').trim();

  switch (name) {
    case 'name':
      if (!value) return 'Please enter your name.';
      if (value.length < LIMITS.name.min) return 'Name must be at least 2 characters.';
      if (value.length > LIMITS.name.max) return 'Name must be 80 characters or fewer.';
      return '';
    case 'email':
      if (!value) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.';
      return '';
    case 'subject':
      if (!value) return 'Please add a short subject.';
      if (value.length < LIMITS.subject.min) return 'Subject must be at least 3 characters.';
      if (value.length > LIMITS.subject.max) return 'Subject must be 120 characters or fewer.';
      return '';
    case 'message':
      if (!value) return 'Please write a message.';
      if (value.length < LIMITS.message.min) return 'Message should be at least 20 characters.';
      if (value.length > LIMITS.message.max) return 'Message must be 2000 characters or fewer.';
      return '';
    default:
      return '';
  }
}

/** Returns an object of { field: message } for every invalid field (empty when valid). */
export function validateForm(values) {
  return Object.fromEntries(
    FIELDS.map((field) => [field, validateField(field, values[field])]).filter(
      ([, error]) => error,
    ),
  );
}

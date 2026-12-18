import { CONTACT_FORM } from '@/utils/constants';

export type EnquiryFieldDefinition = (typeof CONTACT_FORM.fields)[number];
export type Enquiry = Record<EnquiryFieldDefinition['name'], string>;

export const ENQUIRY_FIELD_LIMITS = {
  name: 120,
  email: 254,
  organisation: 200,
  service: 120,
  message: 5000,
  phone: 50,
  timing: 200,
} satisfies Record<keyof Enquiry, number>;

const UNICODE_FLAG = 'u';
const EMAIL_LOCAL_PART = new RegExp(
  "^[\\p{L}\\p{M}\\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\\.[\\p{L}\\p{M}\\p{N}!#$%&'*+/=?^_`{|}~-]+)*$",
  UNICODE_FLAG
);
const EMAIL_DOMAIN_LABEL = new RegExp(
  '^[\\p{L}\\p{N}](?:[\\p{L}\\p{M}\\p{N}-]{0,61}[\\p{L}\\p{M}\\p{N}])?$',
  UNICODE_FLAG
);

export function validateEnquiryField(field: EnquiryFieldDefinition, value: string) {
  const trimmed = value.trim();
  const limit = ENQUIRY_FIELD_LIMITS[field.name];
  if (trimmed.length > limit) return `Please use ${limit} characters or fewer.`;
  if (!('error' in field)) return true;
  if (!trimmed) return field.error;
  if (field.type === 'email' && !isValidEnquiryEmail(trimmed)) {
    return field.error;
  }
  if (field.type === 'select' && !CONTACT_FORM.services.some((service) => service === trimmed)) {
    return field.error;
  }
  return true;
}

function isValidEnquiryEmail(email: string) {
  const [localPart, domain, extra] = email.split('@');
  if (extra !== undefined || !domain || !EMAIL_LOCAL_PART.test(localPart)) return false;

  const labels = domain.split('.');
  return labels.length > 1 && labels.every((label) => EMAIL_DOMAIN_LABEL.test(label));
}

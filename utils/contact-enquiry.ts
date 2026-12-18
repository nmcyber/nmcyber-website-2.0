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

export function validateEnquiryField(field: EnquiryFieldDefinition, value: string) {
  const trimmed = value.trim();
  const limit = ENQUIRY_FIELD_LIMITS[field.name];
  if (trimmed.length > limit) return `Please use ${limit} characters or fewer.`;
  if (!('error' in field)) return true;
  if (!trimmed) return field.error;
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return field.error;
  }
  if (field.type === 'select' && !CONTACT_FORM.services.some((service) => service === trimmed)) {
    return field.error;
  }
  return true;
}

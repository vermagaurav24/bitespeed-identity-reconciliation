import type { ContactResponse } from "../types/contactTypes.js";

export const formatContactResponse = (
  primaryContactId: number,
  emails: string[],
  phoneNumbers: string[],
  secondaryContactIds: number[]
): ContactResponse => {
  return {
    contact: {
      primaryContactId,
      emails,
      phoneNumbers,
      secondaryContactIds
    }
  };
};
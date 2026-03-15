import prisma from "../prisma/prismaClient.js";

const identifyService = async (
  email?: string,
  phoneNumber?: string
) => {

  // find contacts with matching email or phone
// find contacts with matching email or phone

  const conditions = [];

  if (email) {
    conditions.push({ email });
  }

  if (phoneNumber) {
    conditions.push({ phoneNumber });
  }

  const existingContacts = await prisma.contact.findMany({
    where: {
      OR: conditions
    },
    orderBy: {
      createdAt: "asc"
    }
  });

  // CASE 1: No existing contact
  if (existingContacts.length === 0) {
    const newContact = await prisma.contact.create({
      data: {
        email: email ?? null,
        phoneNumber: phoneNumber ?? null,
        linkPrecedence: "primary"
      }
    });

    return {
      contact: {
        primaryContactId: newContact.id,
        emails: newContact.email ? [newContact.email] : [],
        phoneNumbers: newContact.phoneNumber ? [newContact.phoneNumber] : [],
        secondaryContactIds: []
      }
    };
  }

  // find primary contact
  let primaryContact = existingContacts.find(
    (contact) => contact.linkPrecedence === "primary"
  );

  if (!primaryContact) {
    primaryContact = existingContacts[0];
  }

  if (!primaryContact) {
    throw new Error("Primary contact not found");
  }

  // check if new information exists
  const emailExists = existingContacts.some(
    (contact) => contact.email === email
  );

  const phoneExists = existingContacts.some(
    (contact) => contact.phoneNumber === phoneNumber
  );

  // CASE 2: create secondary contact if new info
  if (!emailExists || !phoneExists) {
    await prisma.contact.create({
      data: {
        email: email ?? null,
        phoneNumber: phoneNumber ?? null,
        linkedId: primaryContact.id,
        linkPrecedence: "secondary"
      }
    });
  }

  // get all linked contacts
  const linkedContacts = await prisma.contact.findMany({
    where: {
      OR: [
        { id: primaryContact.id },
        { linkedId: primaryContact.id }
      ]
    }
  });

  const emails = [
    ...new Set(
      linkedContacts
        .map((c) => c.email)
        .filter((email): email is string => email !== null)
    )
  ];

  const phoneNumbers = [
    ...new Set(
      linkedContacts
        .map((c) => c.phoneNumber)
        .filter((phone): phone is string => phone !== null)
    )
  ];

  const secondaryContactIds = linkedContacts
    .filter((c) => c.linkPrecedence === "secondary")
    .map((c) => c.id);

  return {
    contact: {
      primaryContactId: primaryContact.id,
      emails,
      phoneNumbers,
      secondaryContactIds
    }
  };
};

export default identifyService;
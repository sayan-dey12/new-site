import "server-only";

import { Types } from "mongoose";

import { connectDB } from "@/dbConfig/dbConfig";
import Contact from "@/models/contact";
import { isAdmin } from "@/lib/auth";

type ContactDocument = {
  _id: Types.ObjectId;
  email: string;
  source?: string;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
};

export type ContactListItem = {
  _id: string;
  email: string;
  source: string;
  ip: string;
  userAgent: string;
  createdAt: string;
};

export async function getAdminContacts(): Promise<ContactListItem[]> {

  if (!(await isAdmin())) {
    throw new Error("Unauthorized");
  }

  await connectDB();

  const contacts = await Contact.find({})
    .select("_id email source ip userAgent createdAt")
    .sort({ createdAt: -1, _id: -1 })
    .lean<ContactDocument[]>();

  return contacts.map((contact) => ({
    _id: String(contact._id),

    email: contact.email,

    source: contact.source ?? "unknown",

    ip: contact.ip ?? "unknown",

    userAgent: contact.userAgent ?? "unknown",

    createdAt: new Date(contact.createdAt).toISOString(),
  }));
}
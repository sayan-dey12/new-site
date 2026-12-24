import { redirect } from "next/navigation";

import { isAdmin } from "@/lib/auth";

import {
  getAdminContacts,
  type ContactListItem,
} from "@/lib/contacts";

export const dynamic = "force-dynamic";

export default async function ContactsPage() {

  // Protect the admin page.

  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  let contacts: ContactListItem[] = [];

  let error = false;

  try {

    contacts = await getAdminContacts();

  } catch (err) {

    console.error("Failed to retrieve contacts:", err);

    error = true;

  }

  return (
    <div className="space-y-6">

      {/* Heading */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <h1 className="text-2xl font-bold">
          Contacts / Leads
        </h1>

        {!error && (
          <span className="font-mono text-sm text-muted-foreground">
            Total Contacts: {contacts.length}
          </span>
        )}

      </div>

      {/* Error State */}

      {error ? (

        <div
          role="alert"
          className="
            border border-destructive/30
            bg-destructive/10
            rounded-xl p-6
            text-center
          "
        >

          <h2 className="font-semibold text-destructive">
            Unable to retrieve contacts
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Please refresh the page or check the server logs.
          </p>

        </div>

      ) : (

        <div className="overflow-x-auto border border-border rounded-xl">

          <table className="w-full text-sm">

            <thead className="bg-muted text-left">

              <tr>
                <th className="p-3">Email</th>
                <th className="p-3">Source</th>
                <th className="p-3">IP</th>
                <th className="p-3">Device</th>
                <th className="p-3">Date</th>
              </tr>

            </thead>

            <tbody className="bg-card">

              {contacts.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="p-10 text-center text-muted-foreground"
                  >
                    No contacts have been submitted yet.
                  </td>

                </tr>

              ) : (

                contacts.map((contact) => (

                  <tr
                    key={contact._id}
                    className="
                      border-t border-border
                      hover:bg-muted/40
                      transition-colors
                    "
                  >

                    <td className="p-3">
                      {contact.email}
                    </td>

                    <td className="p-3">
                      {contact.source}
                    </td>

                    <td className="p-3 text-xs font-mono">
                      {contact.ip}
                    </td>

                    <td className="p-3 text-xs max-w-50">

                      <div className="max-w-75 max-h-20 overflow-auto wrap-break-word">
                        {contact.userAgent}
                      </div>

                    </td>

                    <td className="p-3 whitespace-nowrap">

                      {new Date(contact.createdAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          timeZone: "Asia/Kolkata",
                        }
                      )}

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}
// app/protected/page.tsx
"use client"
import { useSession } from "next-auth/react";

export default function ProtectedPage() {
  const { data: session } = useSession();
  console.log("Session", session)

  return (
    <nav>
      {session ? (
        <p>Signed in as {session.user?.email}</p>
      ) : (
        <p>Not signed in</p>
      )}
    </nav>
  );
}

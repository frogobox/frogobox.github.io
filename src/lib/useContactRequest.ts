import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "failed";

export function useContactRequest() {
  const [status, setStatus] = useState<Status>("idle");

  const send = async (fields: Record<string, string>) => {
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      setStatus(response.ok ? "sent" : "failed");
      return response.ok;
    } catch {
      setStatus("failed");
      return false;
    }
  };

  return { status, send };
}

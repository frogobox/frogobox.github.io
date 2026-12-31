"use client";

import { SerwistProvider } from "@serwist/turbopack/react";

export default function ServiceWorker() {
  return (
    <SerwistProvider
      swUrl="/serwist/sw.js"
      options={{ type: "classic" }}
      cacheOnNavigation={false}
      disable={process.env.NODE_ENV === "development"}
    />
  );
}

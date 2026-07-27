"use client";
import React from "react";

export default function SchemaMarkup({ schema }: { schema: Record<string, any> }) {
  if (!schema) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

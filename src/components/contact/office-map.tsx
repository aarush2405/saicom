"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { addressOneLine, site } from "@/content/site";
import { buttonStyles } from "@/components/ui/button";

const QUERY = encodeURIComponent(`${site.name}, ${addressOneLine}`);

/** Nothing is requested from Google until the visitor asks for the map. */
export function OfficeMap() {
  const [shown, setShown] = useState(false);
  return (
    <div className="mt-6">
      {shown ? (
        <iframe
          title={`Map of ${addressOneLine}`}
          src={`https://www.google.com/maps?q=${QUERY}&output=embed`}
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups"
          className="h-80 w-full rounded-card border"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setShown(true)}
            className={buttonStyles({ variant: "outline" })}
          >
            <MapPin className="size-5" strokeWidth={1.5} aria-hidden />
            Show map
          </button>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${QUERY}`}
            target="_blank"
            rel="noreferrer noopener"
            className={buttonStyles({ variant: "outline" })}
          >
            Open in Google Maps
          </a>
        </div>
      )}
      <p className="mt-3 text-sm text-ink-2">Showing the map connects you to Google.</p>
    </div>
  );
}

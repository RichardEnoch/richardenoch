// src/components/common/FrameGuard.jsx
//
// Keeps an embedded page from stealing the page's scroll.
//
// An iframe that is live under the cursor takes every wheel event, so a reader
// scrolling down the case study suddenly scrolls the embedded site instead and
// the page feels stuck. The guard lets the frame run (it loads, animates, and
// can be watched) while wheel scrolling keeps moving the page. One click hands
// the frame the wheel; moving the pointer away hands it back.

import React, { useState } from "react";

export default function FrameGuard({ children, label = "Click to scroll inside" }) {
  const [engaged, setEngaged] = useState(false);

  return (
    <div className="group/fg relative h-full w-full" onMouseLeave={() => setEngaged(false)}>
      {children}
      {!engaged && (
        <button
          type="button"
          onClick={() => setEngaged(true)}
          className="absolute inset-0 flex cursor-pointer items-end justify-center bg-transparent pb-6"
          aria-label={label}
        >
          <span className="rounded-full border border-white/15 bg-black/70 px-4 py-2 text-[13px] font-semibold text-white opacity-0 shadow-lg backdrop-blur transition-opacity duration-200 group-hover/fg:opacity-100">
            {label}
          </span>
        </button>
      )}
    </div>
  );
}

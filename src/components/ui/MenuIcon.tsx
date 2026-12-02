import React from 'react';

// Three plain bars. Drawn with CSS so the client navbar does not pull the
// FontAwesome runtime into the browser bundle for a single icon.
export function MenuIcon() {
  return (
    <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
      <span className="h-0.5 rounded-full bg-current" />
      <span className="h-0.5 rounded-full bg-current" />
      <span className="h-0.5 rounded-full bg-current" />
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";

export function Typewriter({ words }: { words: string[] }) {
  const [{ word, length, deleting }, setState] = useState({ word: 0, length: 0, deleting: false });

  useEffect(() => {
    const full = words[word].length;
    const atEnd = !deleting && length === full;
    const delay = atEnd ? 1800 : deleting ? 45 : 95;
    const timer = setTimeout(() => {
      if (atEnd) setState({ word, length, deleting: true });
      else if (deleting && length === 0) setState({ word: (word + 1) % words.length, length: 0, deleting: false });
      else setState({ word, length: length + (deleting ? -1 : 1), deleting });
    }, delay);
    return () => clearTimeout(timer);
  }, [words, word, length, deleting]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden className="text-primary inline-block min-h-[1.2em] whitespace-nowrap">
        {words[word].slice(0, length)}
        <span className="bg-primary ml-1 inline-block h-[0.9em] w-0.75 -translate-y-[0.05em] animate-pulse align-middle md:ml-2" />
      </span>
    </>
  );
}

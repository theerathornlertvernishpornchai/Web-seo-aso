"use client";

import { useMemo, useState } from "react";
import { hashText, bangkokYmd } from "@/lib/mongkol";
import { reflectionLibrary, reflectionTopics, tarotCards } from "@/lib/tool-catalog";

export function TarotPick() {
  const card = tarotCards[hashText(bangkokYmd()) % tarotCards.length];
  return (
    <article className="mu-card">
      <h2>{card.name}</h2>
      <p>{card.meaning}</p>
      <p>{card.action}</p>
    </article>
  );
}

export function HoroscopePick() {
  const topics = Object.keys(reflectionTopics);
  const [topic, setTopic] = useState(topics[0] ?? "งาน");
  const items = useMemo(
    () => reflectionLibrary.filter((item) => item.topic === topic),
    [topic],
  );
  return (
    <div>
      <p>
        {topics.map((item) => (
          <button key={item} type="button" onClick={() => setTopic(item)} style={{ marginRight: 8 }}>
            {item}
          </button>
        ))}
      </p>
      {items.map((item) => (
        <article className="mu-card" key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

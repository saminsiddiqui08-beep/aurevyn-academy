"use client";

import { Photo } from "@/components/ui/photo";
import { useData } from "@/data/use-data";
import type { Leader } from "@/domain/schemas";

export function LiveLeaders({ fallback, only }: { fallback: Leader[]; only?: string }) {
  const { data } = useData((r) => r.content.leaders(), ["leaders"], [], { lazy: true });
  const list = (data ?? fallback).filter((leader) => !only || leader.id === only);
  return (
    <ul className="mt-14 grid gap-10 md:grid-cols-3">
      {list.map((leader) => (
        <li key={leader.id}>
          <Photo
            name={leader.image}
            sizes="(min-width: 768px) 30vw, 100vw"
            frame="arch"
            className="aspect-[4/5]"
          />
          <p className="eyebrow mt-5 text-teal-text">{leader.role}</p>
          <h3 className="display mt-2 text-[2rem] leading-none">{leader.name}</h3>
          <p className="mt-3 text-muted">{leader.bio}</p>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { Layers } from "@/components/ui/Layers";
import { useEffect, useRef, useState } from "react";
import { rooms } from "@/config/site";
import { asset } from "@/lib/asset";

/** Layanan per ruang. Di layar lebar, foto tetap di tempat dan berganti mengikuti bacaan. */
export function Rooms() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = list.current?.children;
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    Array.from(items).forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section id="layanan" className="rooms">
      <i className="seam" aria-hidden="true" />
      <Layers />
      <div className="rooms-ghost" aria-hidden="true">
        Layanan
      </div>
      <div className="wrap">
        <header className="head">
          <h2 data-reveal="wipe">Layanan dan ruang klinik</h2>
          <p data-reveal="up">Disusun menurut tempat Anda akan dilayani. Gambar ruang adalah ilustrasi.</p>
        </header>

        <div className="rooms-grid">
          <div className="rooms-stage" aria-hidden="true">
            {rooms.map((room, i) => (
              <img
                key={room.id}
                src={asset(room.image)}
                alt=""
                width={1600}
                height={1067}
                loading="lazy"
                className={i === active ? "is-on" : i < active ? "is-past" : ""}
              />
            ))}
            <div className="rooms-cap">
              <p key={active}>{rooms[active].title}</p>
              <div className="rooms-bars">
                {rooms.map((room, i) => (
                  <span key={room.id} className={i <= active ? "is-on" : ""} />
                ))}
              </div>
            </div>
          </div>

          <ol ref={list} className="rooms-list">
            {rooms.map((room, i) => (
              <li key={room.id} data-i={i} className={`room${i === active ? " is-active" : ""}`}>
                <div className="room-media" data-reveal="image">
                  <img
                    src={asset(room.image)}
                    alt={room.alt}
                    width={1600}
                    height={1067}
                    loading="lazy"
                  />
                </div>
                <h3>{room.title}</h3>
                <p className="room-summary">{room.summary}</p>
                <dl>
                  {room.services.map((s) => (
                    <div key={s.name}>
                      <dt>{s.name}</dt>
                      <dd>{s.detail}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <i className="shade" aria-hidden="true" />
    </section>
  );
}

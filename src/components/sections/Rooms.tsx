"use client";

import { useEffect, useRef } from "react";
import { rooms } from "@/config/site";
import { asset } from "@/lib/asset";
import { loadMotion } from "@/lib/motion";

/**
 * Bab "Ruang": lorong foto.
 *
 * Empat ruang klinik ditumpuk di satu panggung lengket. Selama 480svh gulir,
 * foto saling menumpuk-tumpuk silang sementara judul, ringkasan, dan daftar
 * layanan naik dari balik topengnya masing-masing. Bingkai foto bergerak lebih
 * cepat daripada gambarnya, jadi ruang terasa punya kedalaman.
 *
 * Di bawah 900px atau dengan reduced motion, lorong ini kembali menjadi daftar
 * biasa: foto di atas, teks di bawah, tanpa tumpang tindih.
 */
export function Rooms() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert = () => {};

    void (async () => {
      try {
        const { gsap, ScrollTrigger } = await loadMotion();
        if (cancelled) return;

        const mm = gsap.matchMedia(el);
        mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
          const plates = gsap.utils.toArray<HTMLElement>(".room-plate", el);
          if (!plates.length) return;

          const head = el.querySelector<HTMLElement>(".rooms-head");
          const ticks = gsap.utils.toArray<HTMLElement>(".rooms-tick", el);
          const total = String(plates.length).padStart(2, "0");
          const seg = 1 / plates.length;

          const parts = plates.map((plate) => ({
            media: plate.querySelector<HTMLElement>(".room-media")!,
            scrim: plate.querySelector<HTMLElement>(".room-scrim")!,
            body: plate.querySelector<HTMLElement>(".room-body")!,
            img: plate.querySelector<HTMLElement>(".room-media img")!,
            rises: plate.querySelectorAll<HTMLElement>(".room-rise"),
            fades: plate.querySelectorAll<HTMLElement>(".room-fade"),
          }));

          // Keadaan awal: hanya ruang pertama yang terlihat, dan ia sudah
          // berada di bentuk akhirnya. Tween `fromTo` pada posisi 0 tetap
          // memakai nilai awalnya sampai waktu bergerak, jadi ruang pertama
          // tidak boleh diserahkan pada tween — ia harus dipasang langsung.
          parts.forEach((part, i) => {
            gsap.set([part.media, part.scrim, part.body], { autoAlpha: i === 0 ? 1 : 0 });
            if (i === 0) {
              gsap.set(part.rises, { yPercent: 0, y: 0 });
              gsap.set(part.fades, { y: 0, autoAlpha: 1 });
            }
          });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });

          // Judul bab menyingkir setelah lorong dimasuki; judul ruang yang
          // mengambil alih.
          if (head) {
            tl.to(head, { autoAlpha: 0, y: -28, duration: seg * 0.5, ease: "power2.in" }, seg * 0.05);
          }

          parts.forEach((part, i) => {
            const at = i * seg;

            if (i > 0) {
              const prev = parts[i - 1];
              // Teks lama pergi lebih dulu, baru fotonya menyusul: tidak pernah
              // ada dua keterangan yang terbaca bersamaan.
              tl.to(prev.body, { autoAlpha: 0, y: -20, duration: seg * 0.18, ease: "power2.in" }, at - seg * 0.22);
              tl.to(prev.media, { autoAlpha: 0, duration: seg * 0.3 }, at - seg * 0.16);
              tl.to(prev.scrim, { autoAlpha: 0, duration: seg * 0.3 }, at - seg * 0.16);

              tl.fromTo(part.media, { autoAlpha: 0 }, { autoAlpha: 1, duration: seg * 0.3 }, at - seg * 0.08);
              tl.fromTo(part.scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: seg * 0.3 }, at - seg * 0.08);
              tl.fromTo(part.body, { autoAlpha: 0 }, { autoAlpha: 1, duration: seg * 0.12 }, at + seg * 0.04);
              tl.fromTo(
                part.rises,
                { yPercent: 116, y: 0 },
                { yPercent: 0, y: 0, duration: seg * 0.36, stagger: seg * 0.05, ease: "power3.out" },
                at + seg * 0.14,
              );
              tl.fromTo(
                part.fades,
                { y: 20, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: seg * 0.28, stagger: seg * 0.045, ease: "power2.out" },
                at + seg * 0.22,
              );
            }

            // Bingkai bergerak lebih cepat daripada gambar di dalamnya.
            tl.fromTo(part.img, { scale: 1.16 }, { scale: 1, duration: seg * 0.9, ease: "power2.out" }, at);
            tl.to(part.img, { scale: 1.05, duration: seg * 0.6 }, at + seg * 0.4);
          });

          // Penghitung ruang: satu-satunya penanda posisi di dalam lorong.
          const paintHud = (progress: number) => {
            const idx = Math.min(plates.length - 1, Math.floor(progress / seg));
            if (counter.current) {
              counter.current.textContent = `${String(idx + 1).padStart(2, "0")} / ${total}`;
            }
            ticks.forEach((tick, i) => tick.classList.toggle("is-on", i <= idx));
          };

          const hud = ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => paintHud(self.progress),
            onRefresh: (self) => paintHud(self.progress),
          });
          paintHud(0);

          return () => {
            hud.kill();
            gsap.set(
              el.querySelectorAll(
                ".room-media, .room-scrim, .room-body, .room-media img, .room-rise, .room-fade, .rooms-head",
              ),
              { clearProps: "all" },
            );
          };
        });

        revert = () => mm.revert();
      } catch {
        /* Biarkan lorong tampil sebagai daftar biasa. */
      }
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="layanan"
      className="rooms scene scene-rooms"
      data-scene="rooms"
      data-chapter="Ruang"
      data-atmo="#0b2135"
      aria-labelledby="ruang-judul"
    >
      <div className="scene-stage">
        <header className="rooms-head">
          <div className="wrap">
            <h2 id="ruang-judul">Layanan dan ruang klinik</h2>
            <p className="rooms-note">Disusun menurut tempat Anda akan dilayani. Gambar ruang adalah ilustrasi.</p>
          </div>
        </header>

        <div className="rooms-stack">
          {rooms.map((room) => (
            <figure key={room.id} className="room-plate">
              <div className="room-media">
                <img src={asset(room.image)} alt={room.alt} width={1600} height={1067} loading="lazy" />
              </div>
              <div className="room-scrim" aria-hidden="true" />
              <figcaption className="room-body">
                <div className="wrap room-body-inner">
                  <h3 className="room-title">
                    {/* `room-rise` harus berada pada span di dalam topeng, bukan
                        pada topengnya. Keadaan awal di CSS dan tween GSAP
                        menggerakkan anak topeng; bila kelasnya ditaruh di
                        pembungkus, judul tidak pernah naik dari baliknya. */}
                    <span className="mask-line">
                      <span className="room-rise">{room.title}</span>
                    </span>
                  </h3>
                  <p className="room-summary room-fade">{room.summary}</p>
                  <ul className="room-services">
                    {room.services.map((s) => (
                      <li key={s.name} className="room-service room-fade">
                        <span className="room-service-name">{s.name}</span>
                        <span className="room-service-detail">{s.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="rooms-hud" aria-hidden="true">
          <span ref={counter} className="rooms-count">
            01 / {String(rooms.length).padStart(2, "0")}
          </span>
          <span className="rooms-ticks">
            {rooms.map((room, i) => (
              <span key={room.id} className={`rooms-tick${i === 0 ? " is-on" : ""}`} />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}

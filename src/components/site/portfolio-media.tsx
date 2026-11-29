"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioImage, PortfolioMedia } from "@/content/portfolio";

export function PortfolioPicture({ image, full = false }: { image: PortfolioImage; full?: boolean }) {
  const srcSet = !full && image.preview ? `${image.preview.src} ${image.preview.width}w, ${image.src} ${image.width}w` : undefined;
  // Native images avoid the inline styles that would violate this site's CSP.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={image.src} srcSet={srcSet} sizes={srcSet ? "(max-width: 720px) 92vw, 33vw" : undefined}
    alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />;
}

function VideoPlayer({ media }: { media: Extract<PortfolioMedia, { kind: "video" }> }) {
  const [requested, setRequested] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (requested) player.current?.focus();
  }, [requested]);
  return (
    <figure>
      {requested ? (
        <video ref={player} aria-label={media.title} controls playsInline preload="none" poster={media.poster.src}
          width={media.poster.width} height={media.poster.height} src={media.src}
          tabIndex={0}>
          <track default kind="captions" src={media.captions} srcLang="en" label="English" />
        </video>
      ) : <button type="button" className="media-trigger" onClick={() => setRequested(true)}>
        <PortfolioPicture image={media.poster} /><span>Load video · {media.title}</span>
      </button>}
      {media.transcript && <details><summary>Transcript</summary><p>{media.transcript}</p></details>}
    </figure>
  );
}

function ImageViewer({ images, title }: { images: readonly PortfolioImage[]; title: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = selected === null ? undefined : images[selected];

  function advance(direction: number) {
    setSelected((current) => current === null ? null : (current + direction + images.length) % images.length);
  }

  return (
    <figure>
      <ul className={images.length > 1 ? "media-slides" : "media-single"} aria-label={title}>
        {images.map((image, index) => <li key={image.src}><button type="button" className="media-trigger"
          aria-label={`Enlarge ${image.alt}`} onClick={(event) => {
            trigger.current = event.currentTarget;
            setSelected(index);
            dialog.current?.showModal();
          }}><PortfolioPicture image={image} /></button></li>)}
      </ul>
      <dialog ref={dialog} className="media-dialog booking-dialog" aria-label={title}
        onKeyDown={(event) => {
          if (images.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            advance(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onClose={() => { setSelected(null); trigger.current?.focus(); }}>
        <div className="booking-heading">
          <p aria-live="polite">{selected === null ? "" : `${selected + 1} of ${images.length}`}</p>
          <form method="dialog"><button type="submit" aria-label="Close image" autoFocus>×</button></form>
        </div>
        {active && <PortfolioPicture image={active} full />}
        {images.length > 1 && <div className="media-controls">
          <button type="button" className="btn" onClick={() => advance(-1)}>Previous</button>
          <button type="button" className="btn" onClick={() => advance(1)}>Next</button>
        </div>}
      </dialog>
    </figure>
  );
}

export function ProjectMedia({ media }: { media: PortfolioMedia }) {
  if (media.kind === "video") return <VideoPlayer media={media} />;
  return <ImageViewer images={media.kind === "carousel" ? media.slides : [media.image]} title={media.title} />;
}

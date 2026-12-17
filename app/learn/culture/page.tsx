import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Culture" };

export default function LearnCulturePage() {
  return (
    <div className="view on learn-view learn-photo" id="view-learn-culture">
      <LearnHeader id="learn-culture" />
      <section className="s sub-first" aria-label="Culture">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Jump to a topic">
            <span className="kicker">Jump to</span>
            <button type="button" data-jump="cu-embroidery" style={{ "--sw": "var(--red)" } as CSSProperties}>
              Embroidery
            </button>
            <button type="button" data-jump="cu-archives" style={{ "--sw": "var(--green)" } as CSSProperties}>
              Archives
            </button>
            <button type="button" data-jump="cu-poetry" style={{ "--sw": "var(--fg)" } as CSSProperties}>
              Poetry
            </button>
            <button type="button" data-jump="cu-food" style={{ "--sw": "var(--red)" } as CSSProperties}>
              Food
            </button>
          </div>
          <div className="cu-list">
            <section className="cu anchor" id="cu-embroidery" aria-labelledby="cu-embroidery-h">
              <div className="cu-art">
                <svg viewBox="0 0 640 400" aria-hidden="true" focusable="false">
                  <rect width="640" height="400" fill="#efe5cf" />
                  <path d="M0 0 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 5 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 10 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 15 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 20 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 25 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 30 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 35 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 40 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 45 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 50 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 55 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 60 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 65 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 70 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 75 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 80 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 85 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 90 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 95 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 100 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 105 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 110 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 115 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 120 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 125 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 130 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 135 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 140 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 145 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 150 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 155 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 160 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 165 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 170 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 175 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 180 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 185 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 190 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 195 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 200 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 205 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 210 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 215 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 220 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 225 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 230 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 235 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 240 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 245 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 250 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 255 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 260 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 265 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 270 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 275 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 280 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 285 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 290 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 295 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 300 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 305 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 310 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 315 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 320 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 325 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 330 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 335 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 340 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 345 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 350 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 355 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 360 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 365 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 370 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 375 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 380 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 385 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 390 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 395 H640" stroke="#d9ccad" strokeWidth="1" opacity=".55" />
                  <path d="M0 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M5 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M10 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M15 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M20 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M25 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M30 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M35 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M40 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M45 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M50 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M55 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M60 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M65 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M70 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M75 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M80 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M85 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M90 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M95 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M100 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M105 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M110 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M115 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M120 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M125 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M130 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M135 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M140 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M145 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M150 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M155 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M160 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M165 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M170 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M175 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M180 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M185 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M190 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M195 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M200 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M205 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M210 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M215 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M220 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M225 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M230 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M235 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M240 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M245 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M250 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M255 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M260 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M265 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M270 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M275 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M280 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M285 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M290 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M295 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M300 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M305 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M310 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M315 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M320 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M325 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M330 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M335 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M340 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M345 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M350 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M355 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M360 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M365 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M370 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M375 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M380 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M385 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M390 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M395 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M400 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M405 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M410 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M415 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M420 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M425 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M430 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M435 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M440 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M445 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M450 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M455 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M460 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M465 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M470 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M475 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M480 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M485 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M490 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M495 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M500 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M505 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M510 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M515 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M520 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M525 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M530 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M535 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M540 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M545 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M550 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M555 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M560 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M565 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M570 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M575 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M580 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M585 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M590 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M595 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M600 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M605 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M610 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M615 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M620 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M625 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M630 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path d="M635 0 V400" stroke="#d9ccad" strokeWidth="1" opacity=".35" />
                  <path
                    d="M2 22L8 28M8 22L2 28M2 372L8 378M8 372L2 378M12 22L18 28M18 22L12 28M12 372L18 378M18 372L12 378M12 32L18 38M18 32L12 38M12 362L18 368M18 362L12 368M22 22L28 28M28 22L22 28M22 372L28 378M28 372L22 378M22 32L28 38M28 32L22 38M22 362L28 368M28 362L22 368M22 42L28 48M28 42L22 48M22 352L28 358M28 352L22 358M32 22L38 28M38 22L32 28M32 372L38 378M38 372L32 378M32 32L38 38M38 32L32 38M32 362L38 368M38 362L32 368M32 42L38 48M38 42L32 48M32 352L38 358M38 352L32 358M32 52L38 58M38 52L32 58M32 342L38 348M38 342L32 348M42 22L48 28M48 22L42 28M42 372L48 378M48 372L42 378M42 32L48 38M48 32L42 38M42 362L48 368M48 362L42 368M42 42L48 48M48 42L42 48M42 352L48 358M48 352L42 358M52 22L58 28M58 22L52 28M52 372L58 378M58 372L52 378M52 32L58 38M58 32L52 38M52 362L58 368M58 362L52 368M62 22L68 28M68 22L62 28M62 372L68 378M68 372L62 378M72 22L78 28M78 22L72 28M72 372L78 378M78 372L72 378M72 32L78 38M78 32L72 38M72 362L78 368M78 362L72 368M82 22L88 28M88 22L82 28M82 372L88 378M88 372L82 378M82 32L88 38M88 32L82 38M82 362L88 368M88 362L82 368M82 42L88 48M88 42L82 48M82 352L88 358M88 352L82 358M92 22L98 28M98 22L92 28M92 372L98 378M98 372L92 378M92 32L98 38M98 32L92 38M92 362L98 368M98 362L92 368M92 42L98 48M98 42L92 48M92 352L98 358M98 352L92 358M92 52L98 58M98 52L92 58M92 342L98 348M98 342L92 348M102 22L108 28M108 22L102 28M102 372L108 378M108 372L102 378M102 32L108 38M108 32L102 38M102 362L108 368M108 362L102 368M102 42L108 48M108 42L102 48M102 352L108 358M108 352L102 358M112 22L118 28M118 22L112 28M112 372L118 378M118 372L112 378M112 32L118 38M118 32L112 38M112 362L118 368M118 362L112 368M122 22L128 28M128 22L122 28M122 372L128 378M128 372L122 378M132 22L138 28M138 22L132 28M132 372L138 378M138 372L132 378M132 32L138 38M138 32L132 38M132 362L138 368M138 362L132 368M142 22L148 28M148 22L142 28M142 372L148 378M148 372L142 378M142 32L148 38M148 32L142 38M142 362L148 368M148 362L142 368M142 42L148 48M148 42L142 48M142 352L148 358M148 352L142 358M152 22L158 28M158 22L152 28M152 372L158 378M158 372L152 378M152 32L158 38M158 32L152 38M152 362L158 368M158 362L152 368M152 42L158 48M158 42L152 48M152 352L158 358M158 352L152 358M152 52L158 58M158 52L152 58M152 342L158 348M158 342L152 348M162 22L168 28M168 22L162 28M162 372L168 378M168 372L162 378M162 32L168 38M168 32L162 38M162 362L168 368M168 362L162 368M162 42L168 48M168 42L162 48M162 352L168 358M168 352L162 358M172 22L178 28M178 22L172 28M172 372L178 378M178 372L172 378M172 32L178 38M178 32L172 38M172 362L178 368M178 362L172 368M182 22L188 28M188 22L182 28M182 372L188 378M188 372L182 378M192 22L198 28M198 22L192 28M192 372L198 378M198 372L192 378M192 32L198 38M198 32L192 38M192 362L198 368M198 362L192 368M202 22L208 28M208 22L202 28M202 372L208 378M208 372L202 378M202 32L208 38M208 32L202 38M202 362L208 368M208 362L202 368M202 42L208 48M208 42L202 48M202 352L208 358M208 352L202 358M212 22L218 28M218 22L212 28M212 372L218 378M218 372L212 378M212 32L218 38M218 32L212 38M212 362L218 368M218 362L212 368M212 42L218 48M218 42L212 48M212 352L218 358M218 352L212 358M212 52L218 58M218 52L212 58M212 342L218 348M218 342L212 348M222 22L228 28M228 22L222 28M222 372L228 378M228 372L222 378M222 32L228 38M228 32L222 38M222 362L228 368M228 362L222 368M222 42L228 48M228 42L222 48M222 352L228 358M228 352L222 358M232 22L238 28M238 22L232 28M232 372L238 378M238 372L232 378M232 32L238 38M238 32L232 38M232 362L238 368M238 362L232 368M242 22L248 28M248 22L242 28M242 372L248 378M248 372L242 378M252 22L258 28M258 22L252 28M252 372L258 378M258 372L252 378M252 32L258 38M258 32L252 38M252 362L258 368M258 362L252 368M262 22L268 28M268 22L262 28M262 372L268 378M268 372L262 378M262 32L268 38M268 32L262 38M262 362L268 368M268 362L262 368M262 42L268 48M268 42L262 48M262 352L268 358M268 352L262 358M272 22L278 28M278 22L272 28M272 372L278 378M278 372L272 378M272 32L278 38M278 32L272 38M272 362L278 368M278 362L272 368M272 42L278 48M278 42L272 48M272 352L278 358M278 352L272 358M272 52L278 58M278 52L272 58M272 342L278 348M278 342L272 348M282 22L288 28M288 22L282 28M282 372L288 378M288 372L282 378M282 32L288 38M288 32L282 38M282 362L288 368M288 362L282 368M282 42L288 48M288 42L282 48M282 352L288 358M288 352L282 358M292 22L298 28M298 22L292 28M292 372L298 378M298 372L292 378M292 32L298 38M298 32L292 38M292 362L298 368M298 362L292 368M302 22L308 28M308 22L302 28M302 372L308 378M308 372L302 378M312 22L318 28M318 22L312 28M312 372L318 378M318 372L312 378M312 32L318 38M318 32L312 38M312 362L318 368M318 362L312 368M322 22L328 28M328 22L322 28M322 372L328 378M328 372L322 378M322 32L328 38M328 32L322 38M322 362L328 368M328 362L322 368M322 42L328 48M328 42L322 48M322 352L328 358M328 352L322 358M332 22L338 28M338 22L332 28M332 372L338 378M338 372L332 378M332 32L338 38M338 32L332 38M332 362L338 368M338 362L332 368M332 42L338 48M338 42L332 48M332 352L338 358M338 352L332 358M332 52L338 58M338 52L332 58M332 342L338 348M338 342L332 348M342 22L348 28M348 22L342 28M342 372L348 378M348 372L342 378M342 32L348 38M348 32L342 38M342 362L348 368M348 362L342 368M342 42L348 48M348 42L342 48M342 352L348 358M348 352L342 358M352 22L358 28M358 22L352 28M352 372L358 378M358 372L352 378M352 32L358 38M358 32L352 38M352 362L358 368M358 362L352 368M362 22L368 28M368 22L362 28M362 372L368 378M368 372L362 378M372 22L378 28M378 22L372 28M372 372L378 378M378 372L372 378M372 32L378 38M378 32L372 38M372 362L378 368M378 362L372 368M382 22L388 28M388 22L382 28M382 372L388 378M388 372L382 378M382 32L388 38M388 32L382 38M382 362L388 368M388 362L382 368M382 42L388 48M388 42L382 48M382 352L388 358M388 352L382 358M392 22L398 28M398 22L392 28M392 372L398 378M398 372L392 378M392 32L398 38M398 32L392 38M392 362L398 368M398 362L392 368M392 42L398 48M398 42L392 48M392 352L398 358M398 352L392 358M392 52L398 58M398 52L392 58M392 342L398 348M398 342L392 348M402 22L408 28M408 22L402 28M402 372L408 378M408 372L402 378M402 32L408 38M408 32L402 38M402 362L408 368M408 362L402 368M402 42L408 48M408 42L402 48M402 352L408 358M408 352L402 358M412 22L418 28M418 22L412 28M412 372L418 378M418 372L412 378M412 32L418 38M418 32L412 38M412 362L418 368M418 362L412 368M422 22L428 28M428 22L422 28M422 372L428 378M428 372L422 378M432 22L438 28M438 22L432 28M432 372L438 378M438 372L432 378M432 32L438 38M438 32L432 38M432 362L438 368M438 362L432 368M442 22L448 28M448 22L442 28M442 372L448 378M448 372L442 378M442 32L448 38M448 32L442 38M442 362L448 368M448 362L442 368M442 42L448 48M448 42L442 48M442 352L448 358M448 352L442 358M452 22L458 28M458 22L452 28M452 372L458 378M458 372L452 378M452 32L458 38M458 32L452 38M452 362L458 368M458 362L452 368M452 42L458 48M458 42L452 48M452 352L458 358M458 352L452 358M452 52L458 58M458 52L452 58M452 342L458 348M458 342L452 348M462 22L468 28M468 22L462 28M462 372L468 378M468 372L462 378M462 32L468 38M468 32L462 38M462 362L468 368M468 362L462 368M462 42L468 48M468 42L462 48M462 352L468 358M468 352L462 358M472 22L478 28M478 22L472 28M472 372L478 378M478 372L472 378M472 32L478 38M478 32L472 38M472 362L478 368M478 362L472 368M482 22L488 28M488 22L482 28M482 372L488 378M488 372L482 378M492 22L498 28M498 22L492 28M492 372L498 378M498 372L492 378M492 32L498 38M498 32L492 38M492 362L498 368M498 362L492 368M502 22L508 28M508 22L502 28M502 372L508 378M508 372L502 378M502 32L508 38M508 32L502 38M502 362L508 368M508 362L502 368M502 42L508 48M508 42L502 48M502 352L508 358M508 352L502 358M512 22L518 28M518 22L512 28M512 372L518 378M518 372L512 378M512 32L518 38M518 32L512 38M512 362L518 368M518 362L512 368M512 42L518 48M518 42L512 48M512 352L518 358M518 352L512 358M512 52L518 58M518 52L512 58M512 342L518 348M518 342L512 348M522 22L528 28M528 22L522 28M522 372L528 378M528 372L522 378M522 32L528 38M528 32L522 38M522 362L528 368M528 362L522 368M522 42L528 48M528 42L522 48M522 352L528 358M528 352L522 358M532 22L538 28M538 22L532 28M532 372L538 378M538 372L532 378M532 32L538 38M538 32L532 38M532 362L538 368M538 362L532 368M542 22L548 28M548 22L542 28M542 372L548 378M548 372L542 378M552 22L558 28M558 22L552 28M552 372L558 378M558 372L552 378M552 32L558 38M558 32L552 38M552 362L558 368M558 362L552 368M562 22L568 28M568 22L562 28M562 372L568 378M568 372L562 378M562 32L568 38M568 32L562 38M562 362L568 368M568 362L562 368M562 42L568 48M568 42L562 48M562 352L568 358M568 352L562 358M572 22L578 28M578 22L572 28M572 372L578 378M578 372L572 378M572 32L578 38M578 32L572 38M572 362L578 368M578 362L572 368M572 42L578 48M578 42L572 48M572 352L578 358M578 352L572 358M572 52L578 58M578 52L572 58M572 342L578 348M578 342L572 348M582 22L588 28M588 22L582 28M582 372L588 378M588 372L582 378M582 32L588 38M588 32L582 38M582 362L588 368M588 362L582 368M582 42L588 48M588 42L582 48M582 352L588 358M588 352L582 358M592 22L598 28M598 22L592 28M592 372L598 378M598 372L592 378M592 32L598 38M598 32L592 38M592 362L598 368M598 362L592 368M602 22L608 28M608 22L602 28M602 372L608 378M608 372L602 378M612 22L618 28M618 22L612 28M612 372L618 378M618 372L612 378M612 32L618 38M618 32L612 38M612 362L618 368M618 362L612 368M622 22L628 28M628 22L622 28M622 372L628 378M628 372L622 378M622 32L628 38M628 32L622 38M622 362L628 368M628 362L622 368M622 42L628 48M628 42L622 48M622 352L628 358M628 352L622 358M632 22L638 28M638 22L632 28M632 372L638 378M638 372L632 378M632 32L638 38M638 32L632 38M632 362L638 368M638 362L632 368M632 42L638 48M638 42L632 48M632 352L638 358M638 352L632 358M632 52L638 58M638 52L632 58M632 342L638 348M638 342L632 348M252 202L258 208M258 202L252 208M262 192L268 198M268 192L262 198M262 202L268 208M268 202L262 208M262 212L268 218M268 212L262 218M272 152L278 158M278 152L272 158M272 162L278 168M278 162L272 168M272 172L278 178M278 172L272 178M272 182L278 188M278 182L272 188M272 192L278 198M278 192L272 198M272 202L278 208M278 202L272 208M272 212L278 218M278 212L272 218M272 222L278 228M278 222L272 228M272 232L278 238M278 232L272 238M272 242L278 248M278 242L272 248M272 252L278 258M278 252L272 258M282 152L288 158M288 152L282 158M282 162L288 168M288 162L282 168M282 172L288 178M288 172L282 178M282 182L288 188M288 182L282 188M282 192L288 198M288 192L282 198M282 212L288 218M288 212L282 218M282 222L288 228M288 222L282 228M282 232L288 238M288 232L282 238M282 242L288 248M288 242L282 248M282 252L288 258M288 252L282 258M292 152L298 158M298 152L292 158M292 162L298 168M298 162L292 168M292 172L298 178M298 172L292 178M292 182L298 188M298 182L292 188M292 222L298 228M298 222L292 228M292 232L298 238M298 232L292 238M292 242L298 248M298 242L292 248M292 252L298 258M298 252L292 258M302 152L308 158M308 152L302 158M302 162L308 168M308 162L302 168M302 172L308 178M308 172L302 178M302 232L308 238M308 232L302 238M302 242L308 248M308 242L302 248M302 252L308 258M308 252L302 258M312 142L318 148M318 142L312 148M312 152L318 158M318 152L312 158M312 162L318 168M318 162L312 168M312 202L318 208M318 202L312 208M312 242L318 248M318 242L312 248M312 252L318 258M318 252L312 258M312 262L318 268M318 262L312 268M322 132L328 138M328 132L322 138M322 142L328 148M328 142L322 148M322 152L328 158M328 152L322 158M322 192L328 198M328 192L322 198M322 202L328 208M328 202L322 208M322 212L328 218M328 212L322 218M322 252L328 258M328 252L322 258M322 262L328 268M328 262L322 268M322 272L328 278M328 272L322 278M332 142L338 148M338 142L332 148M332 152L338 158M338 152L332 158M332 162L338 168M338 162L332 168M332 202L338 208M338 202L332 208M332 242L338 248M338 242L332 248M332 252L338 258M338 252L332 258M332 262L338 268M338 262L332 268M342 152L348 158M348 152L342 158M342 162L348 168M348 162L342 168M342 172L348 178M348 172L342 178M342 232L348 238M348 232L342 238M342 242L348 248M348 242L342 248M342 252L348 258M348 252L342 258M352 152L358 158M358 152L352 158M352 162L358 168M358 162L352 168M352 172L358 178M358 172L352 178M352 182L358 188M358 182L352 188M352 222L358 228M358 222L352 228M352 232L358 238M358 232L352 238M352 242L358 248M358 242L352 248M352 252L358 258M358 252L352 258M362 152L368 158M368 152L362 158M362 162L368 168M368 162L362 168M362 172L368 178M368 172L362 178M362 182L368 188M368 182L362 188M362 192L368 198M368 192L362 198M362 212L368 218M368 212L362 218M362 222L368 228M368 222L362 228M362 232L368 238M368 232L362 238M362 242L368 248M368 242L362 248M362 252L368 258M368 252L362 258M372 152L378 158M378 152L372 158M372 162L378 168M378 162L372 168M372 172L378 178M378 172L372 178M372 182L378 188M378 182L372 188M372 192L378 198M378 192L372 198M372 202L378 208M378 202L372 208M372 212L378 218M378 212L372 218M372 222L378 228M378 222L372 228M372 232L378 238M378 232L372 238M372 242L378 248M378 242L372 248M372 252L378 258M378 252L372 258M382 192L388 198M388 192L382 198M382 202L388 208M388 202L382 208M382 212L388 218M388 212L382 218M392 202L398 208M398 202L392 208M52 202L58 208M58 202L52 208M62 192L68 198M68 192L62 198M62 202L68 208M68 202L62 208M62 212L68 218M68 212L62 218M72 182L78 188M78 182L72 188M72 192L78 198M78 192L72 198M72 212L78 218M78 212L72 218M72 222L78 228M78 222L72 228M82 172L88 178M88 172L82 178M82 182L88 188M88 182L82 188M82 222L88 228M88 222L82 228M82 232L88 238M88 232L82 238M92 182L98 188M98 182L92 188M92 192L98 198M98 192L92 198M92 212L98 218M98 212L92 218M92 222L98 228M98 222L92 228M102 192L108 198M108 192L102 198M102 202L108 208M108 202L102 208M102 212L108 218M108 212L102 218M112 202L118 208M118 202L112 208M532 202L538 208M538 202L532 208M542 192L548 198M548 192L542 198M542 202L548 208M548 202L542 208M542 212L548 218M548 212L542 218M552 182L558 188M558 182L552 188M552 192L558 198M558 192L552 198M552 212L558 218M558 212L552 218M552 222L558 228M558 222L552 228M562 172L568 178M568 172L562 178M562 182L568 188M568 182L562 188M562 222L568 228M568 222L562 228M562 232L568 238M568 232L562 238M572 182L578 188M578 182L572 188M572 192L578 198M578 192L572 198M572 212L578 218M578 212L572 218M572 222L578 228M578 222L572 228M582 192L588 198M588 192L582 198M582 202L588 208M588 202L582 208M582 212L588 218M588 212L582 218M592 202L598 208M598 202L592 208M132 112L138 118M138 112L132 118M122 122L128 128M128 122L122 128M142 122L148 128M148 122L142 128M132 132L138 138M138 132L132 138M512 112L518 118M518 112L512 118M502 122L508 128M508 122L502 128M522 122L528 128M528 122L522 128M512 132L518 138M518 132L512 138M132 272L138 278M138 272L132 278M122 282L128 288M128 282L122 288M142 282L148 288M148 282L142 288M132 292L138 298M138 292L132 298M512 272L518 278M518 272L512 278M502 282L508 288M508 282L502 288M522 282L528 288M528 282L522 288M512 292L518 298M518 292L512 298M262 292L268 298M268 292L262 298M252 302L258 308M258 302L252 308M272 302L278 308M278 302L272 308M262 312L268 318M268 312L262 318M382 292L388 298M388 292L382 298M372 302L378 308M378 302L372 308M392 302L398 308M398 302L392 308M382 312L388 318M388 312L382 318M262 92L268 98M268 92L262 98M252 102L258 108M258 102L252 108M272 102L278 108M278 102L272 108M262 112L268 118M268 112L262 118M382 92L388 98M388 92L382 98M372 102L378 108M378 102L372 108M392 102L398 108M398 102L392 108M382 112L388 118M388 112L382 118"
                    stroke="#a4122b"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M2 72L8 78M8 72L2 78M2 322L8 328M8 322L2 328M22 72L28 78M28 72L22 78M22 322L28 328M28 322L22 328M42 72L48 78M48 72L42 78M42 322L48 328M48 322L42 328M62 72L68 78M68 72L62 78M62 322L68 328M68 322L62 328M82 72L88 78M88 72L82 78M82 322L88 328M88 322L82 328M102 72L108 78M108 72L102 78M102 322L108 328M108 322L102 328M122 72L128 78M128 72L122 78M122 322L128 328M128 322L122 328M142 72L148 78M148 72L142 78M142 322L148 328M148 322L142 328M162 72L168 78M168 72L162 78M162 322L168 328M168 322L162 328M182 72L188 78M188 72L182 78M182 322L188 328M188 322L182 328M202 72L208 78M208 72L202 78M202 322L208 328M208 322L202 328M222 72L228 78M228 72L222 78M222 322L228 328M228 322L222 328M242 72L248 78M248 72L242 78M242 322L248 328M248 322L242 328M262 72L268 78M268 72L262 78M262 322L268 328M268 322L262 328M282 72L288 78M288 72L282 78M282 322L288 328M288 322L282 328M302 72L308 78M308 72L302 78M302 322L308 328M308 322L302 328M322 72L328 78M328 72L322 78M322 322L328 328M328 322L322 328M342 72L348 78M348 72L342 78M342 322L348 328M348 322L342 328M362 72L368 78M368 72L362 78M362 322L368 328M368 322L362 328M382 72L388 78M388 72L382 78M382 322L388 328M388 322L382 328M402 72L408 78M408 72L402 78M402 322L408 328M408 322L402 328M422 72L428 78M428 72L422 78M422 322L428 328M428 322L422 328M442 72L448 78M448 72L442 78M442 322L448 328M448 322L442 328M462 72L468 78M468 72L462 78M462 322L468 328M468 322L462 328M482 72L488 78M488 72L482 78M482 322L488 328M488 322L482 328M502 72L508 78M508 72L502 78M502 322L508 328M508 322L502 328M522 72L528 78M528 72L522 78M522 322L528 328M528 322L522 328M542 72L548 78M548 72L542 78M542 322L548 328M548 322L542 328M562 72L568 78M568 72L562 78M562 322L568 328M568 322L562 328M582 72L588 78M588 72L582 78M582 322L588 328M588 322L582 328M602 72L608 78M608 72L602 78M602 322L608 328M608 322L602 328M622 72L628 78M628 72L622 78M622 322L628 328M628 322L622 328M292 202L298 208M298 202L292 208M302 192L308 198M308 192L302 198M302 202L308 208M308 202L302 208M302 212L308 218M308 212L302 218M312 182L318 188M318 182L312 188M312 192L318 198M318 192L312 198M312 212L318 218M318 212L312 218M312 222L318 228M318 222L312 228M322 172L328 178M328 172L322 178M322 182L328 188M328 182L322 188M322 222L328 228M328 222L322 228M322 232L328 238M328 232L322 238M332 182L338 188M338 182L332 188M332 192L338 198M338 192L332 198M332 212L338 218M338 212L332 218M332 222L338 228M338 222L332 228M342 192L348 198M348 192L342 198M342 202L348 208M348 202L342 208M342 212L348 218M348 212L342 218M352 202L358 208M358 202L352 208M72 202L78 208M78 202L72 208M82 192L88 198M88 192L82 198M82 202L88 208M88 202L82 208M82 212L88 218M88 212L82 218M92 202L98 208M98 202L92 208M552 202L558 208M558 202L552 208M562 192L568 198M568 192L562 198M562 202L568 208M568 202L562 208M562 212L568 218M568 212L562 218M572 202L578 208M578 202L572 208M192 122L198 128M198 122L192 128M182 132L188 138M188 132L182 138M202 152L208 158M208 152L202 158M192 162L198 168M198 162L192 168M182 172L188 178M188 172L182 178M222 172L228 178M228 172L222 178M172 182L178 188M178 182L172 188M212 182L218 188M218 182L212 188M162 192L168 198M168 192L162 198M202 192L208 198M208 192L202 198M152 202L158 208M158 202L152 208M192 202L198 208M198 202L192 208M232 202L238 208M238 202L232 208M192 212L198 218M198 212L192 218M192 222L198 228M198 222L192 228M452 122L458 128M458 122L452 128M442 132L448 138M448 132L442 138M462 152L468 158M468 152L462 158M452 162L458 168M458 162L452 168M442 172L448 178M448 172L442 178M482 172L488 178M488 172L482 178M432 182L438 188M438 182L432 188M472 182L478 188M478 182L472 188M422 192L428 198M428 192L422 198M462 192L468 198M468 192L462 198M412 202L418 208M418 202L412 208M452 202L458 208M458 202L452 208M492 202L498 208M498 202L492 208M452 212L458 218M458 212L452 218M452 222L458 228M458 222L452 228"
                    stroke="#1d1b18"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M192 132L198 138M198 132L192 138M202 132L208 138M208 132L202 138M182 142L188 148M188 142L182 148M192 142L198 148M198 142L192 148M202 142L208 148M208 142L202 148M172 152L178 158M178 152L172 158M182 152L188 158M188 152L182 158M192 152L198 158M198 152L192 158M212 152L218 158M218 152L212 158M172 162L178 168M178 162L172 168M182 162L188 168M188 162L182 168M202 162L208 168M208 162L202 168M212 162L218 168M218 162L212 168M162 172L168 178M168 172L162 178M172 172L178 178M178 172L172 178M192 172L198 178M198 172L192 178M202 172L208 178M208 172L202 178M212 172L218 178M218 172L212 178M162 182L168 188M168 182L162 188M182 182L188 188M188 182L182 188M192 182L198 188M198 182L192 188M202 182L208 188M208 182L202 188M222 182L228 188M228 182L222 188M152 192L158 198M158 192L152 198M172 192L178 198M178 192L172 198M182 192L188 198M188 192L182 198M192 192L198 198M198 192L192 198M212 192L218 198M218 192L212 198M222 192L228 198M228 192L222 198M232 192L238 198M238 192L232 198M162 202L168 208M168 202L162 208M172 202L178 208M178 202L172 208M182 202L188 208M188 202L182 208M202 202L208 208M208 202L202 208M212 202L218 208M218 202L212 208M222 202L228 208M228 202L222 208M452 132L458 138M458 132L452 138M462 132L468 138M468 132L462 138M442 142L448 148M448 142L442 148M452 142L458 148M458 142L452 148M462 142L468 148M468 142L462 148M432 152L438 158M438 152L432 158M442 152L448 158M448 152L442 158M452 152L458 158M458 152L452 158M472 152L478 158M478 152L472 158M432 162L438 168M438 162L432 168M442 162L448 168M448 162L442 168M462 162L468 168M468 162L462 168M472 162L478 168M478 162L472 168M422 172L428 178M428 172L422 178M432 172L438 178M438 172L432 178M452 172L458 178M458 172L452 178M462 172L468 178M468 172L462 178M472 172L478 178M478 172L472 178M422 182L428 188M428 182L422 188M442 182L448 188M448 182L442 188M452 182L458 188M458 182L452 188M462 182L468 188M468 182L462 188M482 182L488 188M488 182L482 188M412 192L418 198M418 192L412 198M432 192L438 198M438 192L432 198M442 192L448 198M448 192L442 198M452 192L458 198M458 192L452 198M472 192L478 198M478 192L472 198M482 192L488 198M488 192L482 198M492 192L498 198M498 192L492 198M422 202L428 208M428 202L422 208M432 202L438 208M438 202L432 208M442 202L448 208M448 202L442 208M462 202L468 208M468 202L462 208M472 202L478 208M478 202L472 208M482 202L488 208M488 202L482 208"
                    stroke="#2f6b3c"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M640 300 C 600 290, 590 250, 560 262 S 520 300, 482 284"
                    fill="none"
                    stroke="#a4122b"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <g transform="translate(470 282) rotate(-24)">
                    <rect x="-4" y="-2.5" width="92" height="5" rx="2.5" fill="#9aa1a6" />
                    <rect x="74" y="-1.2" width="10" height="2.4" rx="1.2" fill="#efe5cf" />
                    <path d="M-4 -2.5 L-16 0 L-4 2.5 Z" fill="#9aa1a6" />
                  </g>
                </svg>
              </div>
              <div className="cu-body">
                <span className="cu-ar" lang="ar" dir="rtl">
                  تطريز
                </span>
                <h3 id="cu-embroidery-h">Embroidery</h3>
                <p className="cu-lede">
                  Tatreez: the cross-stitch that could tell you where a dress came from.
                </p>
                <p>
                  Tatreez is Palestinian embroidery, mostly worked in cross-stitch. For generations women
                  stitched it by hand onto the thobe, the long dress, covering the chest, sleeves and cuffs,
                  with panels running down the skirt. It was traditionally sewn in silk thread on linen,
                  cotton or wool, and it is a social craft: women gather in each other's homes to stitch,
                  often with their daughters, and the skill passes from mother to daughter.
                </p>
                <p>
                  A dress could tell you where its wearer came from. Each region had its own colours and
                  motifs. Ramallah dresses were known for red cross-stitch on locally woven linen, while
                  Bethlehem was famous for couching, which lays gold or silver cord in curving patterns. The
                  colours and designs could also show whether a woman was married and how well off her family
                  was.
                </p>
                <p>
                  Tatreez has also been a form of protest. During the First Intifada, which began in 1987,
                  Israel banned public display of the Palestinian flag and flags were confiscated, so women in
                  the West Bank stitched its colours and national symbols into what became known as intifada
                  dresses. In 2021 UNESCO added the art of embroidery in Palestine to its Representative List
                  of the Intangible Cultural Heritage of Humanity.
                </p>
                <p className="cu-try">
                  <strong>Try this</strong> Pick a simple motif from Tirazain's open-access archive of more
                  than 1,000 patterns and stitch it: all you need is cross-stitch fabric, embroidery thread
                  and a needle.
                </p>
                <div className="cu-links">
                  <a className="cu-link" href="https://tirazain.com/" target="_blank" rel="noopener">
                    Tirazain pattern archive ↗
                  </a>
                  <a
                    className="cu-link"
                    href="https://artsandculture.google.com/story/aQUBtwXxH-DhKQ"
                    target="_blank"
                    rel="noopener"
                  >
                    Tiraz dress collection ↗
                  </a>
                </div>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://ich.unesco.org/en/RL/the-art-of-embroidery-in-palestine-practices-skills-knowledge-and-rituals-01722"
                    target="_blank"
                    rel="noopener"
                  >
                    UNESCO ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.palquest.org/en/node/14497"
                    target="_blank"
                    rel="noopener"
                  >
                    PalQuest ↗
                  </a>
                  <a
                    className="src"
                    href="https://hub.catalogit.app/the-palestinian-museum/folder/entry/%D8%AB%D9%88%D8%A8-%D8%A7%D9%84%D8%A7%D9%86%D8%AA%D9%81%D8%A7%D8%B6%D8%A9"
                    target="_blank"
                    rel="noopener"
                  >
                    Palestinian Museum ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.metmuseum.org/perspectives/tatreez-in-time"
                    target="_blank"
                    rel="noopener"
                  >
                    The Met ↗
                  </a>
                </div>
              </div>
            </section>
            <section className="cu anchor" id="cu-archives" aria-labelledby="cu-archives-h">
              <div className="cu-art">
                <svg viewBox="0 0 640 400" aria-hidden="true" focusable="false">
                  <rect width="640" height="400" fill="#26301a" />
                  <g transform="translate(300 40) rotate(4)">
                    <rect width="300" height="230" fill="#e9dcbc" />
                    <rect
                      x="10"
                      y="10"
                      width="280"
                      height="210"
                      fill="none"
                      stroke="#8c6a3f"
                      strokeWidth="1.5"
                    />
                    <ellipse
                      cx="150"
                      cy="120"
                      rx="39"
                      ry="24"
                      fill="none"
                      stroke="#b08a57"
                      strokeWidth="1.2"
                      opacity=".8"
                    />
                    <ellipse
                      cx="156"
                      cy="116"
                      rx="62"
                      ry="38"
                      fill="none"
                      stroke="#b08a57"
                      strokeWidth="1.2"
                      opacity=".8"
                    />
                    <ellipse
                      cx="162"
                      cy="112"
                      rx="85"
                      ry="52"
                      fill="none"
                      stroke="#b08a57"
                      strokeWidth="1.2"
                      opacity=".8"
                    />
                    <ellipse
                      cx="168"
                      cy="108"
                      rx="109"
                      ry="67"
                      fill="none"
                      stroke="#b08a57"
                      strokeWidth="1.2"
                      opacity=".8"
                    />
                    <ellipse
                      cx="174"
                      cy="104"
                      rx="132"
                      ry="81"
                      fill="none"
                      stroke="#b08a57"
                      strokeWidth="1.2"
                      opacity=".8"
                    />
                    <ellipse
                      cx="180"
                      cy="100"
                      rx="156"
                      ry="96"
                      fill="none"
                      stroke="#b08a57"
                      strokeWidth="1.2"
                      opacity=".8"
                    />
                    <path
                      d="M10 180 C 80 150, 120 190, 190 140 S 260 90, 290 100"
                      fill="none"
                      stroke="#6b4a2b"
                      strokeWidth="2.5"
                      strokeDasharray="7 5"
                    />
                    <rect x="70" y="70" width="7" height="7" fill="#3a2a1a" />
                    <rect x="78" y="74" width="7" height="7" fill="#3a2a1a" />
                    <rect x="66" y="80" width="7" height="7" fill="#3a2a1a" />
                    <rect x="74" y="84" width="7" height="7" fill="#3a2a1a" />
                    <rect x="205" y="165" width="7" height="7" fill="#3a2a1a" />
                    <rect x="214" y="160" width="7" height="7" fill="#3a2a1a" />
                    <rect x="210" y="172" width="7" height="7" fill="#3a2a1a" />
                    <rect x="230" y="60" width="7" height="7" fill="#3a2a1a" />
                    <rect x="238" y="66" width="7" height="7" fill="#3a2a1a" />
                    <path
                      d="M40 210 C 70 200, 90 205, 120 196"
                      fill="none"
                      stroke="#4f7fa0"
                      strokeWidth="3"
                    />
                  </g>
                  <g transform="translate(40 60) rotate(-7)">
                    <rect width="250" height="190" fill="#f3efe4" />
                    <rect x="12" y="12" width="226" height="150" fill="#cdb58c" />
                    <rect x="12" y="12" width="226" height="70" fill="#ddc9a3" />
                    <rect x="60" y="70" width="120" height="92" fill="#8f7350" />
                    <path d="M60 70 L120 48 L180 70 Z" fill="#7a5f40" />
                    <path d="M80 162 V122 a14 14 0 0 1 28 0 V162 Z" fill="#4a3826" />
                    <path d="M132 116 V98 a10 10 0 0 1 20 0 V116 Z" fill="#4a3826" />
                    <rect x="205" y="110" width="7" height="52" fill="#5a4630" />
                    <ellipse cx="208" cy="100" rx="26" ry="20" fill="#6f6243" />
                    <ellipse cx="196" cy="110" rx="14" ry="10" fill="#6f6243" />
                    <rect x="12" y="150" width="226" height="12" fill="#a88f66" />
                  </g>
                  <g transform="translate(150 215) rotate(5)">
                    <rect width="210" height="160" fill="#f3efe4" />
                    <rect x="10" y="10" width="190" height="120" fill="#b89f78" />
                    <circle cx="45" cy="50" r="11" fill="#3e2f20" />
                    <path d="M28 130 V80 a17 17 0 0 1 34 0 V130 Z" fill="#4b3a28" />
                    <circle cx="85" cy="38" r="12" fill="#3e2f20" />
                    <path d="M66 130 V71 a18 18 0 0 1 37 0 V130 Z" fill="#4b3a28" />
                    <circle cx="125" cy="42" r="11" fill="#3e2f20" />
                    <path d="M107 130 V73 a17 17 0 0 1 35 0 V130 Z" fill="#4b3a28" />
                    <circle cx="160" cy="70" r="8" fill="#3e2f20" />
                    <path d="M146 130 V94 a13 13 0 0 1 27 0 V130 Z" fill="#4b3a28" />
                    <rect x="10" y="10" width="190" height="120" fill="#5b4632" opacity=".12" />
                  </g>
                  <g transform="translate(400 300) rotate(-8)">
                    <rect width="300" height="74" fill="#121212" />
                    <rect x="8" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="8" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="28" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="28" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="48" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="48" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="68" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="68" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="88" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="88" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="108" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="108" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="128" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="128" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="148" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="148" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="168" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="168" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="188" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="188" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="208" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="208" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="228" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="228" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="248" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="248" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="268" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="268" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="288" y="6" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="288" y="60" width="10" height="8" rx="2" fill="#26301a" />
                    <rect x="10" y="18" width="86" height="38" fill="#7d6a52" />
                    <circle cx="40" cy="40" r="9" fill="#3e2f20" opacity=".7" />
                    <rect x="106" y="18" width="86" height="38" fill="#a08a6a" />
                    <circle cx="136" cy="40" r="9" fill="#3e2f20" opacity=".7" />
                    <rect x="202" y="18" width="86" height="38" fill="#8a7658" />
                    <circle cx="232" cy="40" r="9" fill="#3e2f20" opacity=".7" />
                  </g>
                </svg>
              </div>
              <div className="cu-body">
                <span className="cu-ar" lang="ar" dir="rtl">
                  أرشيف
                </span>
                <h3 id="cu-archives-h">Archives</h3>
                <p className="cu-lede">Photographs, papers, maps and voices from before and after 1948.</p>
                <p>
                  When at least 750,000 Palestinians were driven from their homes or fled in 1947–49, family
                  photographs, deeds and letters were lost or scattered, and hundreds of villages were emptied
                  or destroyed. Today several projects collect what survives and make it free for anyone to
                  explore.
                </p>
                <p>
                  The Palestinian Museum Digital Archive, launched in 2018 by the Palestinian Museum in
                  Birzeit, gathers identity papers, letters, diaries, maps, photographs, films and audio
                  recordings shared by Palestinians, telling history from the point of view of ordinary
                  people. It now holds hundreds of thousands of digitised items.
                </p>
                <p>
                  UNRWA, the UN agency for Palestine refugees, was set up in 1949 and has photographed and
                  filmed refugee life for decades. Its archive, including more than 430,000 negatives and 75
                  films, joined UNESCO's Memory of the World Register in 2009. Palestine Open Maps lets you
                  explore detailed British maps from the 1940s and find towns and villages as they were before
                  1948. And the Palestinian Oral History Archive at the American University of Beirut holds
                  about 1,000 hours of interviews with first-generation Palestinians in Lebanon.
                </p>
                <p className="cu-try">
                  <strong>Try this</strong> Look up a town or village on Palestine Open Maps, then search for
                  the same place in the Palestinian Museum Digital Archive.
                </p>
                <div className="cu-links">
                  <a className="cu-link" href="https://palarchive.org/" target="_blank" rel="noopener">
                    Palestinian Museum Digital Archive ↗
                  </a>
                  <a className="cu-link" href="https://palopenmaps.org/en" target="_blank" rel="noopener">
                    Palestine Open Maps ↗
                  </a>
                  <a
                    className="cu-link"
                    href="https://libraries.aub.edu.lb/poha/"
                    target="_blank"
                    rel="noopener"
                  >
                    Palestinian Oral History Archive ↗
                  </a>
                </div>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://palarchive.org/index.php/About/Index/lang/en_US"
                    target="_blank"
                    rel="noopener"
                  >
                    Palestinian Museum ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.un.org/unispal/?p=201637"
                    target="_blank"
                    rel="noopener"
                  >
                    United Nations ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.aljazeera.com/features/2023/5/15/nakba-mapping-palestinian-villages-destroyed-by-israel-in-1948"
                    target="_blank"
                    rel="noopener"
                  >
                    Al Jazeera ↗
                  </a>
                  <a
                    className="src"
                    href="https://libraries.aub.edu.lb/poha/Content/about"
                    target="_blank"
                    rel="noopener"
                  >
                    American University of Beirut ↗
                  </a>
                </div>
              </div>
            </section>
            <section className="cu anchor" id="cu-poetry" aria-labelledby="cu-poetry-h">
              <div className="cu-art">
                <svg viewBox="0 0 640 400" aria-hidden="true" focusable="false">
                  <rect width="640" height="400" fill="#151515" />
                  <path
                    d="M60 70 H580"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <path
                    d="M90 110 H540"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <path
                    d="M60 150 H500"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <path
                    d="M90 190 H580"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <path
                    d="M60 230 H540"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <path
                    d="M90 270 H500"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <path
                    d="M60 310 H580"
                    stroke="#f4f1e8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity=".08"
                  />
                  <text
                    x="320"
                    y="225"
                    textAnchor="middle"
                    fontFamily="Reem Kufi, Noto Kufi Arabic, Geeza Pro, sans-serif"
                    fontWeight="700"
                    fontSize="190"
                    fill="#f4f1e8"
                  >
                    {" "}
                    شعر{" "}
                  </text>
                  <path
                    d="M70 330 C 200 300, 330 350, 470 300 S 590 250, 610 230"
                    fill="none"
                    stroke="#7a6a3a"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <ellipse cx="110" cy="334" rx="26" ry="7" fill="#8aa866" transform="rotate(-5 110 334)" />
                  <ellipse cx="150" cy="300" rx="26" ry="7" fill="#6f8f4e" transform="rotate(10 150 300)" />
                  <ellipse cx="190" cy="330" rx="26" ry="7" fill="#6f8f4e" transform="rotate(-15 190 330)" />
                  <ellipse cx="230" cy="310" rx="26" ry="7" fill="#8aa866" transform="rotate(5 230 310)" />
                  <ellipse cx="270" cy="342" rx="26" ry="7" fill="#6f8f4e" transform="rotate(-10 270 342)" />
                  <ellipse cx="310" cy="322" rx="26" ry="7" fill="#6f8f4e" transform="rotate(15 310 322)" />
                  <ellipse cx="350" cy="342" rx="26" ry="7" fill="#8aa866" transform="rotate(-5 350 342)" />
                  <ellipse cx="390" cy="310" rx="26" ry="7" fill="#6f8f4e" transform="rotate(10 390 310)" />
                  <ellipse cx="430" cy="324" rx="26" ry="7" fill="#6f8f4e" transform="rotate(-15 430 324)" />
                  <ellipse cx="470" cy="288" rx="26" ry="7" fill="#8aa866" transform="rotate(5 470 288)" />
                  <ellipse cx="510" cy="296" rx="26" ry="7" fill="#6f8f4e" transform="rotate(-10 510 296)" />
                  <ellipse cx="550" cy="252" rx="26" ry="7" fill="#6f8f4e" transform="rotate(15 550 252)" />
                  <ellipse cx="585" cy="256" rx="26" ry="7" fill="#8aa866" transform="rotate(-5 585 256)" />
                  <ellipse cx="205" cy="338" rx="9" ry="12" fill="#2b3a1c" />
                  <ellipse cx="365" cy="344" rx="9" ry="12" fill="#2b3a1c" />
                  <ellipse cx="520" cy="300" rx="9" ry="12" fill="#2b3a1c" />
                  <rect x="0" y="390" width="640" height="10" fill="#ce1126" />
                </svg>
              </div>
              <div className="cu-body">
                <span className="cu-ar" lang="ar" dir="rtl">
                  شعر
                </span>
                <h3 id="cu-poetry-h">Poetry</h3>
                <p className="cu-lede">Poems of land, exile and home, from Nablus to Gaza.</p>
                <p>
                  Mahmoud Darwish (1941–2008) is widely regarded as Palestine's national poet. He was born in
                  al-Birwa in the Galilee; his family fled to Lebanon in 1948 and came back to find the
                  village razed. His 1964 poem “Identity Card” became a protest anthem, and in 1988 he helped
                  draft the Palestinian Declaration of Independence. He published more than 30 books; in
                  English, start with <cite>Unfortunately, It Was Paradise</cite> or{" "}
                  <cite>The Butterfly's Burden</cite>.
                </p>
                <p>
                  Fadwa Tuqan (1917–2003) of Nablus, often called the “Poet of Palestine”, began with poems of
                  love and nature and, after 1967, wrote about life under occupation. Her autobiography,{" "}
                  <cite>A Mountainous Journey</cite>, is available in English.
                </p>
                <p>
                  A new generation writes about Gaza. Refaat Alareer, who taught literature and creative
                  writing at the Islamic University of Gaza, wrote the poem “If I Must Die”, which was shared
                  around the world after he was killed in an Israeli airstrike on 6 December 2023. Mosab Abu
                  Toha's first collection, <cite>Things You May Find Hidden in My Ear</cite> (2022), won an
                  American Book Award, and in 2025 he won the Pulitzer Prize for Commentary for his New Yorker
                  essays on the war in Gaza.
                </p>
                <p className="cu-try">
                  <strong>Try this</strong> Read Refaat Alareer's “If I Must Die”. It is a short poem, and it
                  has been translated into many languages.
                </p>
                <div className="cu-links">
                  <a
                    className="cu-link"
                    href="https://www.palquest.org/en/node/6550"
                    target="_blank"
                    rel="noopener"
                  >
                    Mahmoud Darwish on PalQuest ↗
                  </a>
                  <a
                    className="cu-link"
                    href="https://poets.org/poet/refaat-alareer"
                    target="_blank"
                    rel="noopener"
                  >
                    Refaat Alareer on Poets.org ↗
                  </a>
                </div>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.palquest.org/en/node/6550"
                    target="_blank"
                    rel="noopener"
                  >
                    PalQuest ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.aljazeera.com/features/2024/3/13/remembering-mahmoud-darwish-the-poetic-voice-of-palestine"
                    target="_blank"
                    rel="noopener"
                  >
                    Al Jazeera ↗
                  </a>
                  <a className="src" href="https://palquest.org/en/node/6580" target="_blank" rel="noopener">
                    PalQuest on Fadwa Tuqan ↗
                  </a>
                  <a
                    className="src"
                    href="https://poets.org/poet/refaat-alareer"
                    target="_blank"
                    rel="noopener"
                  >
                    Poets.org ↗
                  </a>
                  <a
                    className="src"
                    href="https://pulitzer.org/prize-winners-by-year/2025"
                    target="_blank"
                    rel="noopener"
                  >
                    Pulitzer Prizes ↗
                  </a>
                </div>
              </div>
            </section>
            <section className="cu anchor" id="cu-food" aria-labelledby="cu-food-h">
              <div className="cu-art">
                <svg viewBox="0 0 640 400" aria-hidden="true" focusable="false">
                  <rect width="640" height="400" fill="#3d5228" />
                  <path d="M10 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M10 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M34 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M34 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M58 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M58 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M82 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M82 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M106 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M106 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M130 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M130 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M154 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M154 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M178 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M178 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M202 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M202 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M226 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M226 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M250 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M250 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M274 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M274 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M298 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M298 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M322 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M322 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M346 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M346 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M370 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M370 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M394 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M394 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M418 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M418 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M442 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M442 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M466 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M466 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M490 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M490 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M514 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M514 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M538 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M538 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M562 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M562 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M586 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M586 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M610 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M610 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M634 14 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <path d="M634 386 l6 -6 l6 6 l-6 6 Z" fill="#ce1126" opacity=".8" />
                  <circle cx="250" cy="205" r="150" fill="#b9bcbf" />
                  <circle cx="250" cy="205" r="138" fill="#d5d7d9" />
                  <circle cx="250" cy="205" r="112" fill="#e9cf8f" />
                  <ellipse
                    cx="336.0"
                    cy="205.0"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(90.0 336.0 205.0)"
                  />
                  <ellipse
                    cx="336.0"
                    cy="205.0"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(90.0 336.0 205.0)"
                  />
                  <ellipse
                    cx="327.5"
                    cy="242.3"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(115.7 327.5 242.3)"
                  />
                  <ellipse
                    cx="327.5"
                    cy="242.3"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(115.7 327.5 242.3)"
                  />
                  <ellipse
                    cx="303.6"
                    cy="272.2"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(141.4 303.6 272.2)"
                  />
                  <ellipse
                    cx="303.6"
                    cy="272.2"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(141.4 303.6 272.2)"
                  />
                  <ellipse
                    cx="269.1"
                    cy="288.8"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(167.1 269.1 288.8)"
                  />
                  <ellipse
                    cx="269.1"
                    cy="288.8"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(167.1 269.1 288.8)"
                  />
                  <ellipse
                    cx="230.9"
                    cy="288.8"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(192.9 230.9 288.8)"
                  />
                  <ellipse
                    cx="230.9"
                    cy="288.8"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(192.9 230.9 288.8)"
                  />
                  <ellipse
                    cx="196.4"
                    cy="272.2"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(218.6 196.4 272.2)"
                  />
                  <ellipse
                    cx="196.4"
                    cy="272.2"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(218.6 196.4 272.2)"
                  />
                  <ellipse
                    cx="172.5"
                    cy="242.3"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(244.3 172.5 242.3)"
                  />
                  <ellipse
                    cx="172.5"
                    cy="242.3"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(244.3 172.5 242.3)"
                  />
                  <ellipse
                    cx="164.0"
                    cy="205.0"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(270.0 164.0 205.0)"
                  />
                  <ellipse
                    cx="164.0"
                    cy="205.0"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(270.0 164.0 205.0)"
                  />
                  <ellipse
                    cx="172.5"
                    cy="167.7"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(295.7 172.5 167.7)"
                  />
                  <ellipse
                    cx="172.5"
                    cy="167.7"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(295.7 172.5 167.7)"
                  />
                  <ellipse
                    cx="196.4"
                    cy="137.8"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(321.4 196.4 137.8)"
                  />
                  <ellipse
                    cx="196.4"
                    cy="137.8"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(321.4 196.4 137.8)"
                  />
                  <ellipse
                    cx="230.9"
                    cy="121.2"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(347.1 230.9 121.2)"
                  />
                  <ellipse
                    cx="230.9"
                    cy="121.2"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(347.1 230.9 121.2)"
                  />
                  <ellipse
                    cx="269.1"
                    cy="121.2"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(372.9 269.1 121.2)"
                  />
                  <ellipse
                    cx="269.1"
                    cy="121.2"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(372.9 269.1 121.2)"
                  />
                  <ellipse
                    cx="303.6"
                    cy="137.8"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(398.6 303.6 137.8)"
                  />
                  <ellipse
                    cx="303.6"
                    cy="137.8"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(398.6 303.6 137.8)"
                  />
                  <ellipse
                    cx="327.5"
                    cy="167.7"
                    rx="22"
                    ry="16"
                    fill="#3b2140"
                    transform="rotate(424.3 327.5 167.7)"
                  />
                  <ellipse
                    cx="327.5"
                    cy="167.7"
                    rx="14"
                    ry="9"
                    fill="#c9a86a"
                    transform="rotate(424.3 327.5 167.7)"
                  />
                  <ellipse
                    cx="261.3"
                    cy="220.8"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(12 261.3 220.8)"
                  />
                  <ellipse
                    cx="245.8"
                    cy="204.0"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(149 245.8 204.0)"
                  />
                  <ellipse
                    cx="246.5"
                    cy="204.8"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(22 246.5 204.8)"
                  />
                  <ellipse
                    cx="273.6"
                    cy="216.1"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(141 273.6 216.1)"
                  />
                  <ellipse
                    cx="261.8"
                    cy="182.4"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(57 261.8 182.4)"
                  />
                  <ellipse
                    cx="217.2"
                    cy="186.2"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(147 217.2 186.2)"
                  />
                  <ellipse
                    cx="283.4"
                    cy="215.8"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(11 283.4 215.8)"
                  />
                  <ellipse
                    cx="272.4"
                    cy="229.8"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(36 272.4 229.8)"
                  />
                  <ellipse
                    cx="220.7"
                    cy="191.0"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(174 220.7 191.0)"
                  />
                  <ellipse
                    cx="240.6"
                    cy="199.7"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(48 240.6 199.7)"
                  />
                  <ellipse
                    cx="228.7"
                    cy="198.4"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(144 228.7 198.4)"
                  />
                  <ellipse
                    cx="251.0"
                    cy="208.4"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(136 251.0 208.4)"
                  />
                  <ellipse
                    cx="239.9"
                    cy="228.6"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(116 239.9 228.6)"
                  />
                  <ellipse
                    cx="250.2"
                    cy="226.7"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(178 250.2 226.7)"
                  />
                  <ellipse
                    cx="290.7"
                    cy="228.0"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(134 290.7 228.0)"
                  />
                  <ellipse
                    cx="233.5"
                    cy="229.7"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(73 233.5 229.7)"
                  />
                  <ellipse
                    cx="282.7"
                    cy="221.2"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(107 282.7 221.2)"
                  />
                  <ellipse
                    cx="244.6"
                    cy="213.3"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(107 244.6 213.3)"
                  />
                  <ellipse
                    cx="248.8"
                    cy="203.0"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(146 248.8 203.0)"
                  />
                  <ellipse
                    cx="269.7"
                    cy="162.0"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(177 269.7 162.0)"
                  />
                  <ellipse
                    cx="229.0"
                    cy="205.4"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(17 229.0 205.4)"
                  />
                  <ellipse
                    cx="297.4"
                    cy="187.8"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(178 297.4 187.8)"
                  />
                  <ellipse
                    cx="287.0"
                    cy="219.8"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(79 287.0 219.8)"
                  />
                  <ellipse
                    cx="288.8"
                    cy="203.3"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(72 288.8 203.3)"
                  />
                  <ellipse
                    cx="282.6"
                    cy="177.0"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(5 282.6 177.0)"
                  />
                  <ellipse
                    cx="215.3"
                    cy="249.5"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(29 215.3 249.5)"
                  />
                  <ellipse
                    cx="255.9"
                    cy="234.0"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(33 255.9 234.0)"
                  />
                  <ellipse
                    cx="214.5"
                    cy="231.5"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(20 214.5 231.5)"
                  />
                  <ellipse
                    cx="241.9"
                    cy="210.8"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(35 241.9 210.8)"
                  />
                  <ellipse
                    cx="282.3"
                    cy="167.9"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(180 282.3 167.9)"
                  />
                  <ellipse
                    cx="234.3"
                    cy="224.3"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(59 234.3 224.3)"
                  />
                  <ellipse
                    cx="254.0"
                    cy="213.1"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(168 254.0 213.1)"
                  />
                  <ellipse
                    cx="236.1"
                    cy="206.3"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(46 236.1 206.3)"
                  />
                  <ellipse
                    cx="265.8"
                    cy="205.4"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(136 265.8 205.4)"
                  />
                  <ellipse
                    cx="229.7"
                    cy="196.0"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(176 229.7 196.0)"
                  />
                  <ellipse
                    cx="299.1"
                    cy="189.1"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(173 299.1 189.1)"
                  />
                  <ellipse
                    cx="207.2"
                    cy="216.9"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(143 207.2 216.9)"
                  />
                  <ellipse
                    cx="231.0"
                    cy="219.0"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(123 231.0 219.0)"
                  />
                  <ellipse
                    cx="285.2"
                    cy="219.5"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(53 285.2 219.5)"
                  />
                  <ellipse
                    cx="270.4"
                    cy="221.8"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(13 270.4 221.8)"
                  />
                  <ellipse
                    cx="244.4"
                    cy="202.5"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(25 244.4 202.5)"
                  />
                  <ellipse
                    cx="207.0"
                    cy="167.7"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(53 207.0 167.7)"
                  />
                  <ellipse
                    cx="271.9"
                    cy="234.6"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(88 271.9 234.6)"
                  />
                  <ellipse
                    cx="214.3"
                    cy="210.8"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(124 214.3 210.8)"
                  />
                  <ellipse
                    cx="191.8"
                    cy="217.6"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(79 191.8 217.6)"
                  />
                  <ellipse
                    cx="254.1"
                    cy="208.1"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(67 254.1 208.1)"
                  />
                  <ellipse
                    cx="239.8"
                    cy="178.2"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(5 239.8 178.2)"
                  />
                  <ellipse
                    cx="261.8"
                    cy="201.3"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(37 261.8 201.3)"
                  />
                  <ellipse
                    cx="285.5"
                    cy="183.7"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(76 285.5 183.7)"
                  />
                  <ellipse
                    cx="288.4"
                    cy="160.6"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(66 288.4 160.6)"
                  />
                  <ellipse
                    cx="276.1"
                    cy="188.0"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(57 276.1 188.0)"
                  />
                  <ellipse
                    cx="255.8"
                    cy="173.6"
                    rx="4"
                    ry="2"
                    fill="#d9b46a"
                    transform="rotate(162 255.8 173.6)"
                  />
                  <ellipse
                    cx="255.0"
                    cy="192.6"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(61 255.0 192.6)"
                  />
                  <ellipse
                    cx="246.9"
                    cy="156.0"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(51 246.9 156.0)"
                  />
                  <ellipse
                    cx="230.9"
                    cy="229.5"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(7 230.9 229.5)"
                  />
                  <ellipse
                    cx="203.3"
                    cy="213.2"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(177 203.3 213.2)"
                  />
                  <ellipse
                    cx="229.7"
                    cy="235.1"
                    rx="4"
                    ry="2"
                    fill="#f7ecc9"
                    transform="rotate(89 229.7 235.1)"
                  />
                  <ellipse
                    cx="212.2"
                    cy="248.1"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(26 212.2 248.1)"
                  />
                  <ellipse
                    cx="254.5"
                    cy="217.9"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(123 254.5 217.9)"
                  />
                  <ellipse
                    cx="280.3"
                    cy="183.0"
                    rx="4"
                    ry="2"
                    fill="#f4e3b3"
                    transform="rotate(122 280.3 183.0)"
                  />
                  <ellipse cx="261.6" cy="197.6" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="229.2" cy="178.9" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="261.3" cy="215.6" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="248.1" cy="197.3" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="263.3" cy="193.9" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="247.7" cy="202.4" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="277.2" cy="195.4" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="221.1" cy="211.8" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <ellipse cx="255.5" cy="208.2" rx="5" ry="3" fill="#f6efd9" stroke="#c7a35c" />
                  <circle cx="280.0" cy="203.7" r="4" fill="#4f8a3c" />
                  <circle cx="279.6" cy="210.2" r="4" fill="#4f8a3c" />
                  <circle cx="224.8" cy="188.8" r="4" fill="#4f8a3c" />
                  <circle cx="220.7" cy="211.5" r="4" fill="#4f8a3c" />
                  <circle cx="233.3" cy="180.1" r="4" fill="#4f8a3c" />
                  <circle cx="227.1" cy="185.6" r="4" fill="#4f8a3c" />
                  <circle cx="225.3" cy="188.0" r="4" fill="#4f8a3c" />
                  <circle cx="500" cy="120" r="92" fill="#c98f4d" />
                  <circle cx="500" cy="120" r="84" fill="#d9a461" />
                  <circle cx="432.8" cy="130.9" r="3.5" fill="#b97b3c" opacity=".7" />
                  <circle cx="489.2" cy="116.6" r="5.4" fill="#b97b3c" opacity=".7" />
                  <circle cx="497.6" cy="103.8" r="5.2" fill="#b97b3c" opacity=".7" />
                  <circle cx="545.6" cy="174.6" r="3.6" fill="#b97b3c" opacity=".7" />
                  <circle cx="508.2" cy="111.6" r="3.6" fill="#b97b3c" opacity=".7" />
                  <circle cx="442.7" cy="119.6" r="4.0" fill="#b97b3c" opacity=".7" />
                  <circle cx="440.7" cy="103.0" r="3.2" fill="#b97b3c" opacity=".7" />
                  <circle cx="495.8" cy="54.5" r="5.0" fill="#b97b3c" opacity=".7" />
                  <circle cx="516.7" cy="81.4" r="5.5" fill="#b97b3c" opacity=".7" />
                  <circle cx="513.1" cy="107.5" r="3.5" fill="#b97b3c" opacity=".7" />
                  <circle cx="436.0" cy="115.8" r="5.3" fill="#b97b3c" opacity=".7" />
                  <circle cx="454.9" cy="83.4" r="3.4" fill="#b97b3c" opacity=".7" />
                  <circle cx="530.5" cy="157.6" r="3.4" fill="#b97b3c" opacity=".7" />
                  <circle cx="548.4" cy="139.8" r="4.6" fill="#b97b3c" opacity=".7" />
                  <circle cx="442.2" cy="126.4" r="5.6" fill="#b97b3c" opacity=".7" />
                  <circle cx="520.5" cy="127.6" r="3.1" fill="#b97b3c" opacity=".7" />
                  <circle cx="531.1" cy="141.9" r="3.1" fill="#b97b3c" opacity=".7" />
                  <circle cx="511.0" cy="111.4" r="4.0" fill="#b97b3c" opacity=".7" />
                  <path
                    d="M521.9 114.4 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(51 532.9 114.4)"
                  />
                  <path
                    d="M480.2 96.7 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(136 491.2 96.7)"
                  />
                  <path
                    d="M498.8 93.9 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(63 509.8 93.9)"
                  />
                  <path
                    d="M473.9 74.2 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(66 484.9 74.2)"
                  />
                  <path
                    d="M532.4 97.1 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(51 543.4 97.1)"
                  />
                  <path
                    d="M493.0 113.6 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(31 504.0 113.6)"
                  />
                  <path
                    d="M475.4 130.9 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(171 486.4 130.9)"
                  />
                  <path
                    d="M489.2 124.0 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(171 500.2 124.0)"
                  />
                  <path
                    d="M486.8 126.4 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(39 497.8 126.4)"
                  />
                  <path
                    d="M521.9 106.9 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(93 532.9 106.9)"
                  />
                  <path
                    d="M519.2 158.0 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(119 530.2 158.0)"
                  />
                  <path
                    d="M498.9 171.4 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(101 509.9 171.4)"
                  />
                  <path
                    d="M495.7 114.1 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(170 506.7 114.1)"
                  />
                  <path
                    d="M493.4 112.3 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(110 504.4 112.3)"
                  />
                  <path
                    d="M511.2 119.2 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(107 522.2 119.2)"
                  />
                  <path
                    d="M494.9 136.5 q 10 -10 22 0"
                    fill="none"
                    stroke="#8e2f5a"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform="rotate(93 505.9 136.5)"
                  />
                  <path d="M470 105 q 30 -25 60 5 q -5 30 -40 30 q -25 -5 -20 -35 Z" fill="#a9572a" />
                  <circle cx="538.5" cy="124.7" r="1.6" fill="#7a1530" />
                  <circle cx="498.8" cy="120.5" r="1.6" fill="#7a1530" />
                  <circle cx="478.6" cy="158.1" r="1.6" fill="#7a1530" />
                  <circle cx="495.5" cy="119.7" r="1.6" fill="#7a1530" />
                  <circle cx="554.9" cy="114.8" r="1.6" fill="#7a1530" />
                  <circle cx="507.2" cy="118.7" r="1.6" fill="#7a1530" />
                  <circle cx="499.7" cy="122.8" r="1.6" fill="#7a1530" />
                  <circle cx="503.4" cy="101.4" r="1.6" fill="#7a1530" />
                  <circle cx="520.3" cy="141.5" r="1.6" fill="#7a1530" />
                  <circle cx="548.7" cy="89.7" r="1.6" fill="#7a1530" />
                  <circle cx="499.4" cy="130.4" r="1.6" fill="#7a1530" />
                  <circle cx="534.9" cy="100.6" r="1.6" fill="#7a1530" />
                  <circle cx="498.1" cy="114.0" r="1.6" fill="#7a1530" />
                  <circle cx="545.1" cy="137.0" r="1.6" fill="#7a1530" />
                  <circle cx="495.5" cy="122.3" r="1.6" fill="#7a1530" />
                  <circle cx="541.1" cy="103.2" r="1.6" fill="#7a1530" />
                  <circle cx="501.9" cy="114.4" r="1.6" fill="#7a1530" />
                  <circle cx="502.9" cy="116.3" r="1.6" fill="#7a1530" />
                  <circle cx="520.7" cy="95.9" r="1.6" fill="#7a1530" />
                  <circle cx="479.4" cy="152.8" r="1.6" fill="#7a1530" />
                  <circle cx="516.8" cy="111.7" r="1.6" fill="#7a1530" />
                  <circle cx="525.4" cy="146.8" r="1.6" fill="#7a1530" />
                  <circle cx="500.6" cy="127.6" r="1.6" fill="#7a1530" />
                  <circle cx="501.9" cy="123.0" r="1.6" fill="#7a1530" />
                  <circle cx="506.5" cy="140.8" r="1.6" fill="#7a1530" />
                  <circle cx="482.0" cy="170.0" r="1.6" fill="#7a1530" />
                  <circle cx="491.3" cy="153.9" r="1.6" fill="#7a1530" />
                  <circle cx="510.6" cy="141.8" r="1.6" fill="#7a1530" />
                  <circle cx="517.4" cy="122.0" r="1.6" fill="#7a1530" />
                  <circle cx="551.1" cy="124.9" r="1.6" fill="#7a1530" />
                  <circle cx="487.4" cy="115.8" r="1.6" fill="#7a1530" />
                  <circle cx="435.4" cy="130.3" r="1.6" fill="#7a1530" />
                  <circle cx="545.0" cy="155.5" r="1.6" fill="#7a1530" />
                  <circle cx="468.4" cy="134.3" r="1.6" fill="#7a1530" />
                  <circle cx="513.9" cy="96.3" r="1.6" fill="#7a1530" />
                  <circle cx="451.9" cy="118.0" r="1.6" fill="#7a1530" />
                  <circle cx="523.8" cy="117.4" r="1.6" fill="#7a1530" />
                  <circle cx="524.5" cy="77.0" r="1.6" fill="#7a1530" />
                  <circle cx="481.4" cy="98.6" r="1.6" fill="#7a1530" />
                  <circle cx="497.8" cy="123.1" r="1.6" fill="#7a1530" />
                  <circle cx="470" cy="300" r="50" fill="#f1ece0" />
                  <circle cx="470" cy="300" r="38" fill="#b59a1f" />
                  <ellipse cx="458" cy="288" rx="12" ry="6" fill="#e3cf5c" opacity=".7" />
                  <circle cx="580" cy="300" r="42" fill="#f1ece0" />
                  <circle cx="580" cy="300" r="32" fill="#6a7a3a" />
                  <circle cx="581.4" cy="301.5" r="1.4" fill="#3e4a22" />
                  <circle cx="589.1" cy="291.4" r="1.4" fill="#f2e6c2" />
                  <circle cx="601.0" cy="312.4" r="1.4" fill="#3e4a22" />
                  <circle cx="576.1" cy="292.8" r="1.4" fill="#f2e6c2" />
                  <circle cx="579.5" cy="298.8" r="1.4" fill="#f2e6c2" />
                  <circle cx="587.1" cy="310.8" r="1.4" fill="#8a1f2e" />
                  <circle cx="573.7" cy="307.2" r="1.4" fill="#3e4a22" />
                  <circle cx="579.6" cy="300.9" r="1.4" fill="#8a1f2e" />
                  <circle cx="581.1" cy="305.2" r="1.4" fill="#8a1f2e" />
                  <circle cx="569.9" cy="309.3" r="1.4" fill="#3e4a22" />
                  <circle cx="576.0" cy="294.0" r="1.4" fill="#f2e6c2" />
                  <circle cx="599.9" cy="312.8" r="1.4" fill="#f2e6c2" />
                  <circle cx="579.0" cy="300.7" r="1.4" fill="#f2e6c2" />
                  <circle cx="574.4" cy="317.4" r="1.4" fill="#f2e6c2" />
                  <circle cx="566.8" cy="292.1" r="1.4" fill="#f2e6c2" />
                  <circle cx="568.6" cy="282.6" r="1.4" fill="#3e4a22" />
                  <circle cx="572.7" cy="306.1" r="1.4" fill="#8a1f2e" />
                  <circle cx="592.4" cy="316.9" r="1.4" fill="#3e4a22" />
                  <circle cx="594.7" cy="318.9" r="1.4" fill="#3e4a22" />
                  <circle cx="594.2" cy="288.6" r="1.4" fill="#3e4a22" />
                  <circle cx="575.6" cy="286.0" r="1.4" fill="#3e4a22" />
                  <circle cx="580.3" cy="283.5" r="1.4" fill="#f2e6c2" />
                  <circle cx="587.8" cy="285.0" r="1.4" fill="#3e4a22" />
                  <circle cx="571.8" cy="281.7" r="1.4" fill="#f2e6c2" />
                  <circle cx="581.0" cy="300.6" r="1.4" fill="#3e4a22" />
                  <circle cx="578.1" cy="302.3" r="1.4" fill="#8a1f2e" />
                  <circle cx="563.0" cy="293.5" r="1.4" fill="#3e4a22" />
                  <circle cx="573.0" cy="298.6" r="1.4" fill="#8a1f2e" />
                  <circle cx="603.1" cy="300.5" r="1.4" fill="#3e4a22" />
                  <circle cx="603.7" cy="289.3" r="1.4" fill="#f2e6c2" />
                  <circle cx="579.0" cy="298.4" r="1.4" fill="#3e4a22" />
                  <circle cx="556.8" cy="303.8" r="1.4" fill="#8a1f2e" />
                  <circle cx="582.1" cy="321.8" r="1.4" fill="#f2e6c2" />
                  <circle cx="578.2" cy="271.8" r="1.4" fill="#8a1f2e" />
                  <circle cx="581.3" cy="298.2" r="1.4" fill="#3e4a22" />
                  <circle cx="579.7" cy="301.3" r="1.4" fill="#3e4a22" />
                  <circle cx="578.6" cy="298.2" r="1.4" fill="#f2e6c2" />
                  <circle cx="570.7" cy="316.5" r="1.4" fill="#3e4a22" />
                  <circle cx="574.5" cy="315.5" r="1.4" fill="#f2e6c2" />
                  <circle cx="566.0" cy="301.6" r="1.4" fill="#3e4a22" />
                  <circle cx="585.1" cy="303.7" r="1.4" fill="#8a1f2e" />
                  <circle cx="576.2" cy="314.5" r="1.4" fill="#8a1f2e" />
                  <circle cx="558.3" cy="304.7" r="1.4" fill="#3e4a22" />
                  <circle cx="588.9" cy="326.9" r="1.4" fill="#8a1f2e" />
                  <circle cx="593.2" cy="301.5" r="1.4" fill="#3e4a22" />
                  <circle cx="592.8" cy="297.4" r="1.4" fill="#8a1f2e" />
                  <circle cx="559.9" cy="317.3" r="1.4" fill="#f2e6c2" />
                  <circle cx="582.3" cy="301.2" r="1.4" fill="#3e4a22" />
                  <circle cx="552.7" cy="295.8" r="1.4" fill="#f2e6c2" />
                  <circle cx="565.4" cy="288.9" r="1.4" fill="#8a1f2e" />
                  <ellipse cx="390" cy="360" rx="11" ry="8" fill="#2a2a1e" />
                  <ellipse cx="410" cy="368" rx="11" ry="8" fill="#3c4a1e" />
                  <ellipse cx="372" cy="372" rx="11" ry="8" fill="#2a2a1e" />
                  <ellipse cx="398" cy="380" rx="11" ry="8" fill="#5a6b2a" />
                </svg>
              </div>
              <div className="cu-body">
                <span className="cu-ar" lang="ar" dir="rtl">
                  طعام
                </span>
                <h3 id="cu-food-h">Food</h3>
                <p className="cu-lede">Olive oil, sumac and bread from the taboon.</p>
                <p>
                  Palestinian cooking is built on what the land grows: olives and olive oil, wheat, lentils
                  and chickpeas, and herbs such as za'atar, which is also mixed with sesame and sumac into a
                  spice blend. The olive harvest, usually in October and November, brings whole families out
                  to pick, and the UN estimates that 80,000 to 100,000 families in the West Bank rely on
                  olives and olive oil.
                </p>
                <p>
                  Musakhan, often called Palestine's national dish, is roast chicken on taboon bread, piled
                  with onions cooked slowly in olive oil and sumac; it is traditionally made when the new
                  season's oil is pressed. Maqluba, meaning “upside down”, is rice, meat and fried vegetables
                  such as aubergine or cauliflower, cooked in one pot and flipped onto a platter at the table.
                  From Nablus comes knafeh, a sweet of melted white cheese under a crisp golden crust, soaked
                  in syrup.
                </p>
                <div className="cu-books">
                  <h4>Four cookbooks to start with</h4>
                  <ul>
                    <li>
                      <cite>The Palestinian Table</cite> by Reem Kassis
                    </li>
                    <li>
                      <cite>Falastin</cite> by Sami Tamimi and Tara Wigley
                    </li>
                    <li>
                      <cite>Zaitoun</cite> by Yasmin Khan
                    </li>
                    <li>
                      <cite>The Gaza Kitchen</cite> by Laila El-Haddad and Maggie Schmitt
                    </li>
                  </ul>
                </div>
                <p className="cu-try">
                  <strong>Try this</strong> Make musakhan: you need chicken, plenty of onions, sumac, good
                  olive oil and a flatbread. <cite>Falastin</cite> and <cite>The Palestinian Table</cite> both
                  have a recipe.
                </p>
                <div className="cu-links">
                  <a
                    className="cu-link"
                    href="https://www.penguin.com.au/recipes/2553-chicken-musakhan"
                    target="_blank"
                    rel="noopener"
                  >
                    Musakhan from Falastin ↗
                  </a>
                  <a
                    className="cu-link"
                    href="https://www.rnz.co.nz/collections/recipes/msakhan-palestinian-grilled-chicken-with-taboon-bread-and-toasted-pine-nuts"
                    target="_blank"
                    rel="noopener"
                  >
                    Msakhan by Reem Kassis ↗
                  </a>
                </div>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.ochaopt.org/content/israeli-authorities-must-urgently-act-repeated-calls-protect-palestinian-olive-harvesters-amid-unprecedented"
                    target="_blank"
                    rel="noopener"
                  >
                    UN OCHA ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.nationalgeographic.com/travel/article/cook-zaatar-food-writer-yasmin-khan"
                    target="_blank"
                    rel="noopener"
                  >
                    National Geographic ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.177milkstreet.com/2019/12/the-palestinian-table"
                    target="_blank"
                    rel="noopener"
                  >
                    Milk Street ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.vice.com/en/article/a-trip-to-the-west-banks-cheesy-dessert-capital"
                    target="_blank"
                    rel="noopener"
                  >
                    Vice ↗
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
      <Pager id="learn-culture" />
      <div className="photo-credit">
        <div className="wrap">
          Learn page photo:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Olives_Land_nablus_4.jpg"
            target="_blank"
            rel="noopener"
          >
            olive harvest near Nablus
          </a>{" "}
          by Oday Yaish,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener">
            CC BY-SA 4.0
          </a>
          , via Wikimedia Commons (resized).
        </div>
      </div>
    </div>
  );
}

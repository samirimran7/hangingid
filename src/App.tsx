/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { HangingIdCard } from './components/HangingIdCard';
import { SocialLinks, SocialPlatform } from './components/SocialLinks';
import { SpotlightPhoto } from './components/SpotlightPhoto';
import { buildFixedStandaloneHtml } from './utils/fixedHtml';

export default function App() {
  const [name, setName] = useState('SAMIR IMRAN SAGAR');
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState(
    'They see me doing nothing. The night sees everything I do.'
  );
  const [accentColor, setAccentColor] = useState('#2f7bff');

  const [idPhotoUrl, setIdPhotoUrl] = useState<string | undefined>(
    '/assets/aistudio/id_fc03ec9b.jpeg'
  );
  const [normalPhotoUrl, setNormalPhotoUrl] = useState<string | undefined>(
    '/assets/aistudio/image_2_b0fc28e2.jpeg'
  );
  const [heroPhotoUrl, setHeroPhotoUrl] = useState<string | undefined>(
    '/assets/aistudio/image_1_290e8830.jpeg'
  );

  const [links] = useState<Partial<Record<SocialPlatform, string>>>({
    Facebook: 'https://www.facebook.com/samirimransagar',
    Instagram: 'https://instagram.com/samir_imran7',
    Snapchat: 'https://www.snapchat.com/@samir_imran7',
    TikTok: 'https://www.tiktok.com/@samir_imran7',
    Discord: 'https://discord.com/users/896003159393177632',
    Telegram: 'https://t.me/samir_imran7',
    'Chess.com': 'https://www.chess.com/member/samir_imran7',
    YouTube: 'https://www.youtube.com/@samir_imran7',
    Reddit: 'https://www.reddit.com/user/samir_imran7',
    X: 'https://x.com/samir_imran7',
    WhatsApp: '',
  });
  const [swingKey, setSwingKey] = useState(0);
  const [showEditor, setShowEditor] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  useEffect(() => {
    document.title = name || 'SAMIR IMRAN SAGAR';
  }, [name]);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setter(objectUrl);
  };

  const handleCopyFixedHtml = async () => {
    try {
      const html = buildFixedStandaloneHtml({
        name,
        title,
        tagline,
        idPhotoUrl,
        normalPhotoUrl,
        heroPhotoUrl,
        links,
      });
      await navigator.clipboard.writeText(html);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2200);
    } catch {
      setCopiedHtml(false);
    }
  };

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#0c0e16] text-[#f4f6ff] text-center selection:bg-[#2f7bff]/30"
      style={{ '--strap': accentColor } as React.CSSProperties}
    >
      {/* Subtle utility controls (top-right on mobile, top-left on laptop so right strap stays clear) */}
      <div className="fixed right-4 top-4 md:left-4 md:right-auto z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSwingKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#171a27]/90 px-3 py-2 text-xs font-medium text-[#f4f6ff] backdrop-blur-md transition-colors hover:border-[#2f7bff]/60 hover:bg-[#1f2436] focus-visible:outline-2 focus-visible:outline-[#2f7bff] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Replay Swing
        </button>
        <button
          type="button"
          onClick={handleCopyFixedHtml}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#171a27]/90 px-3 py-2 text-xs font-medium text-[#f4f6ff] backdrop-blur-md transition-colors hover:border-[#2f7bff]/60 hover:bg-[#1f2436] focus-visible:outline-2 focus-visible:outline-[#2f7bff] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copiedHtml ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Copied Fixed HTML
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Fixed HTML
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setShowEditor((prev) => !prev)}
          aria-expanded={showEditor}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#171a27]/90 px-3 py-2 text-xs font-medium text-[#f4f6ff] backdrop-blur-md transition-colors hover:border-[#2f7bff]/60 hover:bg-[#1f2436] focus-visible:outline-2 focus-visible:outline-[#2f7bff] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          Customize
        </button>
      </div>

      {/* Customize Drawer */}
      {showEditor && (
        <aside
          aria-label="Customize profile card"
          className="fixed right-4 top-16 md:left-4 md:right-auto z-40 w-[min(92vw,340px)] rounded-2xl border border-white/15 bg-[#151824]/95 p-5 text-left shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-[#f4f6ff]">
              Customize Card
            </h2>
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              aria-label="Close customize panel"
              className="rounded-md p-1 text-[#f4f6ff]/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block">
              <span className="mb-1 block text-[#f4f6ff]/70">Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#0c0e16] px-3 py-2 text-sm text-[#f4f6ff] focus:border-[#2f7bff] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[#f4f6ff]/70">Card Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#0c0e16] px-3 py-2 text-sm text-[#f4f6ff] focus:border-[#2f7bff] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[#f4f6ff]/70">Tagline</span>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#0c0e16] px-3 py-2 text-sm text-[#f4f6ff] focus:border-[#2f7bff] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[#f4f6ff]/70">Lanyard Accent Color</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-9 w-12 cursor-pointer rounded border border-white/15 bg-[#0c0e16] p-0.5"
                />
                <span className="font-mono text-xs text-[#f4f6ff]/70">{accentColor}</span>
              </div>
            </label>

            <div className="border-t border-white/10 pt-3">
              <p className="mb-2 text-[#f4f6ff]/70">Optional Local Photos</p>
              <div className="grid grid-cols-3 gap-2">
                <label className="cursor-pointer rounded-lg border border-white/15 bg-[#0c0e16] px-2 py-2 text-center text-[11px] hover:border-[#2f7bff]">
                  ID Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, setIdPhotoUrl)}
                  />
                </label>
                <label className="cursor-pointer rounded-lg border border-white/15 bg-[#0c0e16] px-2 py-2 text-center text-[11px] hover:border-[#2f7bff]">
                  Base Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, setNormalPhotoUrl)}
                  />
                </label>
                <label className="cursor-pointer rounded-lg border border-white/15 bg-[#0c0e16] px-2 py-2 text-center text-[11px] hover:border-[#2f7bff]">
                  Reveal Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, setHeroPhotoUrl)}
                  />
                </label>
              </div>
            </div>
          </div>
        </aside>
      )}

      <main className="mx-auto max-w-6xl md:px-8">
        {/* Top Row: Name on left, Hanging ID on right (stacked on mobile) */}
        <section className="flex flex-col md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(300px,420px)] md:items-center md:gap-8">
          <div className="order-1 md:order-2 flex flex-col items-center">
            <HangingIdCard
              name={name}
              title={title}
              idPhotoUrl={idPhotoUrl}
              accentColor={accentColor}
              swingKey={swingKey}
            />
            <p className="mb-3 text-xs tracking-wide text-[#f4f6ff]/50">
              Grab and fling the ID card
            </p>
          </div>

          <div className="order-2 md:order-1 px-4 md:px-0 md:pt-8 md:text-left">
            <h1
              className="font-display mx-auto md:mx-0 max-w-4xl text-[clamp(32px,9vw,76px)] md:text-[clamp(38px,5vw,66px)] font-semibold leading-[1.08] tracking-tight text-[#f4f6ff]"
              style={{ textWrap: 'balance' }}
            >
              {name.split(/(r)/gi).map((part, idx) =>
                part.toLowerCase() === 'r' ? (
                  <span
                    key={idx}
                    className="text-[var(--strap)] [text-shadow:0_0_12px_var(--strap),0_0_28px_color-mix(in_srgb,var(--strap)_75%,transparent)]"
                  >
                    {part}
                  </span>
                ) : (
                  <React.Fragment key={idx}>{part}</React.Fragment>
                )
              )}
            </h1>
          </div>
        </section>

        {/* Second Row: Normal photo on left, Tagline on right (stacked on mobile) */}
        <section className="mt-4 md:mt-10 flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-12">
          <div className="order-1 flex flex-col items-center">
            <SpotlightPhoto
              normalPhotoUrl={normalPhotoUrl}
              heroPhotoUrl={heroPhotoUrl}
              accentColor={accentColor}
            />
            <p className="text-sm text-[#f4f6ff]/70">Hover or drag on the photo</p>
          </div>

          <div className="order-2 mt-8 px-6 md:mt-0 md:px-0 md:text-left">
            <p
              id="tag"
              className="font-display mx-auto md:mx-0 max-w-lg text-[clamp(20px,5.2vw,28px)] md:text-[clamp(24px,2.7vw,36px)] font-semibold leading-[1.35] tracking-tight text-[#f4f6ff]/90 md:border-l-2 md:border-[var(--strap)]/70 md:pl-7"
              style={{ textWrap: 'balance' }}
            >
              {tagline}
            </p>
          </div>
        </section>

        {/* Social Links (unchanged underneath) */}
        <SocialLinks links={links} />
      </main>
    </div>
  );
}

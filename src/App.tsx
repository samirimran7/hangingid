/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { HangingIdCard } from './components/HangingIdCard';
import { SocialLinks, SocialPlatform } from './components/SocialLinks';
import { SpotlightPhoto } from './components/SpotlightPhoto';

const PROFILE_NAME = 'SAMIR IMRAN SAGAR';
const PROFILE_TITLE = '';
const PROFILE_TAGLINE =
  'They see me doing nothing. The night sees everything I do.';
const ACCENT_COLOR = '#2f7bff';
const ID_PHOTO_URL = '/assets/aistudio/id_fc03ec9b.jpeg';
const NORMAL_PHOTO_URL = '/assets/aistudio/image_2_b0fc28e2.jpeg';
const HERO_PHOTO_URL = '/assets/aistudio/image_1_290e8830.jpeg';

const SOCIAL_LINKS: Partial<Record<SocialPlatform, string>> = {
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
};

export default function App() {
  useEffect(() => {
    document.title = PROFILE_NAME;
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#0c0e16] text-[#f4f6ff] text-center selection:bg-[#2f7bff]/30"
      style={{ '--strap': ACCENT_COLOR } as React.CSSProperties}
    >
      <main className="mx-auto max-w-6xl md:px-8">
        {/* Top Row: Name on left, Hanging ID on right (stacked on mobile) */}
        <section className="flex flex-col md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(300px,420px)] md:items-center md:gap-8">
          <div className="order-1 md:order-2 flex flex-col items-center">
            <HangingIdCard
              name={PROFILE_NAME}
              title={PROFILE_TITLE}
              idPhotoUrl={ID_PHOTO_URL}
              accentColor={ACCENT_COLOR}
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
              {PROFILE_NAME.split(/(r)/gi).map((part, idx) =>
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
              normalPhotoUrl={NORMAL_PHOTO_URL}
              heroPhotoUrl={HERO_PHOTO_URL}
              accentColor={ACCENT_COLOR}
            />
            <p className="text-sm text-[#f4f6ff]/70">Hover or drag on the photo</p>
          </div>

          <div className="order-2 mt-8 px-6 md:mt-0 md:px-0 md:text-left">
            <p
              id="tag"
              className="font-display mx-auto md:mx-0 max-w-lg text-[clamp(20px,5.2vw,28px)] md:text-[clamp(24px,2.7vw,36px)] font-semibold leading-[1.35] tracking-tight text-[#f4f6ff]/90 md:border-l-2 md:border-[var(--strap)]/70 md:pl-7"
              style={{ textWrap: 'balance' }}
            >
              {PROFILE_TAGLINE}
            </p>
          </div>
        </section>

        {/* Social Links (unchanged underneath) */}
        <SocialLinks links={SOCIAL_LINKS} />
      </main>
    </div>
  );
}

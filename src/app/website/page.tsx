"use client";

import Image from "next/image";
import Link from "next/link";
import { HeaderTools } from "@/components/HeaderTools";
import { t, type MessageKey } from "@/lib/i18n";

function tr(key: MessageKey) {
  return t(key, undefined, "en");
}

/** Public landing for parents, schools, and education partners. */
export default function WebsitePage() {

  return (
    <div className="website-page min-h-dvh bg-[#0a3d3a] text-[#fff8ee]">
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src="/art/mascot-path-hero-sharp.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[62%_22%] sm:object-[center_28%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a3d3a]/55 via-[#0a3d3a]/30 to-[#0a3d3a] sm:from-[#0a3d3a]/40 sm:via-[#0a3d3a]/20"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a3d3a] to-transparent sm:h-36"
          aria-hidden
        />

        <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:py-5">
          <div className="flex min-w-0 items-center gap-2">
            <Image
              src="/art/mascot-icon.jpg"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 rounded-full ring-2 ring-[#fff8ee]/30 sm:h-11 sm:w-11"
            />
            <span className="font-display truncate text-xl font-semibold tracking-tight sm:text-3xl">
              {tr("website.title")}
            </span>
          </div>
          <HeaderTools />
        </header>

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4.5rem)] w-full max-w-5xl flex-col justify-end px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-8 sm:min-h-[calc(100dvh-5.5rem)] sm:px-8 sm:pb-20 sm:pt-10">
          <h1 className="font-display max-w-xl text-[2.35rem] font-semibold leading-[1.08] tracking-tight motion-safe:animate-[wx-enter_0.75s_ease-out_both] sm:text-6xl">
            {tr("website.title")}
          </h1>
          <p className="mt-2 max-w-md font-display text-lg font-medium text-[#d7f0e8] motion-safe:animate-[wx-enter_0.75s_ease-out_0.08s_both] sm:mt-3 sm:text-2xl">
            {tr("website.tagline")}
          </p>
          <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-[#c5ddd6] motion-safe:animate-[wx-enter_0.75s_ease-out_0.14s_both] sm:mt-4 sm:text-lg">
            {tr("website.body")}
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full bg-[#e8913a] px-7 text-base font-bold text-[#14353a] transition hover:bg-[#f0a356] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8ee] motion-safe:animate-[wx-enter_0.75s_ease-out_0.2s_both] sm:mt-8 sm:w-fit"
          >
            {tr("website.tryNow")}
          </Link>
        </div>
      </section>

      <main>
        <section className="border-t border-white/10 bg-[#f3efe6] text-[#1d2a28]">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-16">
            <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
              <div>
                <h2 className="font-display text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-4xl">
                  {tr("website.productTitle")}
                </h2>

                <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-7">
                  <article className="border-l-[3px] border-[#e8913a] pl-3.5 sm:pl-4">
                    <h3 className="text-base font-bold tracking-tight sm:text-lg">
                      {tr("website.doorSchool")}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3d524c] sm:text-[0.95rem]">
                      {tr("website.doorSchoolBody")}
                    </p>
                  </article>
                  <article className="border-l-[3px] border-[#e8913a] pl-3.5 sm:pl-4">
                    <h3 className="text-base font-bold tracking-tight sm:text-lg">
                      {tr("website.doorWonder")}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3d524c] sm:text-[0.95rem]">
                      {tr("website.doorWonderBody")}
                    </p>
                  </article>
                </div>
              </div>

              <div
                className="mx-auto flex w-full max-w-md items-end justify-center gap-2.5 sm:max-w-none sm:gap-5"
                aria-hidden
              >
                <div className="relative w-[48%] max-w-[11.5rem] overflow-hidden rounded-[1.35rem] border border-[#d5dcd8] bg-white shadow-[0_14px_32px_rgba(20,53,58,0.14)] sm:max-w-[14rem] sm:rounded-[1.75rem]">
                  <Image
                    src="/art/website-mock-school.png"
                    alt=""
                    width={472}
                    height={1024}
                    className="h-auto w-full"
                    sizes="(max-width: 640px) 42vw, 224px"
                    priority
                  />
                </div>
                <div className="relative w-[48%] max-w-[11.5rem] overflow-hidden rounded-[1.35rem] border border-[#d5dcd8] bg-white shadow-[0_14px_32px_rgba(20,53,58,0.14)] sm:max-w-[14rem] sm:rounded-[1.75rem]">
                  <Image
                    src="/art/website-mock-wonder.png"
                    alt=""
                    width={472}
                    height={1024}
                    className="h-auto w-full"
                    sizes="(max-width: 640px) 42vw, 224px"
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 rounded-[1.25rem] bg-[#1d2a28] px-4 py-4 text-[#fff8ee] sm:mt-10 sm:flex-row sm:items-center sm:gap-6 sm:rounded-[1.35rem] sm:px-6 sm:py-5">
              <p className="shrink-0 font-display text-lg font-semibold sm:text-xl">
                {tr("website.doorParent")}
              </p>
              <p className="flex-1 text-sm leading-relaxed text-[#c5ddd6] sm:text-[0.95rem]">
                {tr("website.doorParentBody")}
              </p>
              <span className="inline-flex min-h-10 w-full shrink-0 items-center justify-center rounded-full bg-[#e8913a] px-4 py-2 text-sm font-bold text-[#14353a] sm:w-auto">
                {tr("website.noScaryScores")}
              </span>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-12 text-center sm:px-8 sm:py-20">
            <h2 className="font-display text-[1.65rem] font-semibold leading-snug tracking-tight sm:text-3xl">
              {tr("website.whyTitle")}
            </h2>
            <ul className="mt-6 flex w-full max-w-lg flex-col gap-3 text-left text-[0.95rem] text-[#c5ddd6] sm:mt-8 sm:text-lg">
              {(
                ["website.whyHome", "website.whyAges", "website.whySafe"] as const
              ).map((key) => (
                <li key={key} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8913a]" aria-hidden />
                  {tr(key)}
                </li>
              ))}
            </ul>
            <Link
              href="/"
              className="mt-8 inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full bg-[#fff8ee] px-8 text-base font-bold text-[#0a3d3a] transition hover:bg-[#e8f4f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8913a] sm:mt-10 sm:w-auto"
            >
              {tr("website.tryNow")}
            </Link>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#f3efe6] text-[#1d2a28]">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
            <div className="max-w-2xl">
              <h2 className="font-display text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-4xl">
                {tr("website.roadmapTitle")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3d524c] sm:text-base">
                {tr("website.roadmapIntro")}
              </p>
            </div>

            <ol className="mt-10 flex flex-col gap-4 sm:mt-20 sm:flex-row sm:items-end sm:gap-4 sm:pt-8 lg:gap-5">
              {(
                [
                  {
                    title: "website.roadmap1Title",
                    body: "website.roadmap1Body",
                    tone: "bg-[#0f6b63] text-[#fff8ee]",
                    lift: "sm:mb-0",
                  },
                  {
                    title: "website.roadmap2Title",
                    body: "website.roadmap2Body",
                    tone: "bg-[#e8913a] text-[#14353a]",
                    lift: "sm:mb-16",
                  },
                  {
                    title: "website.roadmap3Title",
                    body: "website.roadmap3Body",
                    tone: "bg-[#1d2a28] text-[#fff8ee]",
                    lift: "sm:mb-44",
                  },
                ] as const
              ).map((step, i) => (
                <li key={step.title} className={`relative flex-1 ${step.lift}`}>
                  {i === 2 ? (
                    <Image
                      src="/art/mascot-icon.jpg"
                      alt=""
                      width={56}
                      height={56}
                      className="absolute -top-5 right-4 z-10 h-12 w-12 rounded-full shadow-md ring-2 ring-[#f3efe6] sm:-top-6 sm:right-5 sm:h-14 sm:w-14"
                    />
                  ) : null}
                  <div
                    className={`flex min-h-[11.5rem] flex-col justify-end rounded-[1.5rem] px-5 py-5 sm:min-h-[13rem] sm:px-6 sm:py-6 ${step.tone}`}
                  >
                    <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
                      {tr(step.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-95 sm:text-[0.95rem]">
                      {tr(step.body)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#062826] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 py-8 sm:gap-6 sm:px-8 sm:py-10">
          <div className="flex w-full max-w-sm flex-col items-stretch gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <a
              href="https://www.dubaichamberdigital.com/en/create-ai-agents"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tr("website.championship")}
              className="flex h-14 w-full items-center justify-center overflow-hidden rounded-2xl bg-white p-1 shadow-sm transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8913a] sm:h-[4.25rem] sm:w-[15rem]"
            >
              <Image
                src="/partners/dubai-create.png"
                alt={tr("website.championship")}
                width={600}
                height={184}
                className="h-[118%] w-auto max-w-none object-cover"
                priority
              />
            </a>
            <a
              href="https://www.dubaichamberdigital.com/en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tr("website.organizer")}
              className="flex h-14 w-full items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8913a] sm:h-[4.25rem] sm:w-[15rem]"
            >
              <Image
                src="/partners/dubai-chamber.svg"
                alt={tr("website.organizer")}
                width={200}
                height={85}
                className="h-full w-full object-contain object-center"
              />
            </a>
          </div>
          <div className="max-w-xl space-y-1 px-1 text-center text-xs text-[#8eb0a8] sm:text-sm">
            <p>{tr("website.powered")}</p>
            <p className="font-semibold text-[#9fd9c8]">{tr("website.category")}</p>
          </div>
          <nav
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-[#8eb0a8]"
            aria-label={tr("legal.nav")}
          >
            <Link href="/terms" className="font-bold text-[#9fd9c8] underline-offset-2 hover:underline">
              {tr("parent.terms")}
            </Link>
            <span aria-hidden>·</span>
            <Link href="/privacy" className="font-bold text-[#9fd9c8] underline-offset-2 hover:underline">
              {tr("parent.privacy")}
            </Link>
            <span aria-hidden>·</span>
            <Link href="/" className="font-bold text-[#9fd9c8] underline-offset-2 hover:underline">
              {tr("website.backApp")}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

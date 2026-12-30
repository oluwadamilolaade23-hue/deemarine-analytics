import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Database, GraduationCap, Pause, Play, Ship } from "lucide-react";
import { Button } from "@/components/ui/button";

const scenes = [
  { label: "PORT OPERATIONS", location: "Halifax, Nova Scotia", insight: "Berth activity • Cargo flows • Port efficiency", start: 0 },
  { label: "VESSEL OPERATIONS", location: "Oulu, Finland", insight: "Voyage performance • Fuel use • Emissions", start: 5 },
  { label: "ENGINE-ROOM INTELLIGENCE", location: "Marine machinery", insight: "Equipment trends • Maintenance • Reliability", start: 12 },
];
const poster = "/hero-media/halifax-port.webp";
const film = "/hero-media/sea-to-screen.mp4";

export default function MaritimeFilmHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(0);
  const [hasFailed, setHasFailed] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection;
    el.muted = true;
    if (!media.matches && !connection?.saveData) void el.play().catch(() => {});
    const reduceMotion = () => { if (media.matches) el.pause(); };
    media.addEventListener("change", reduceMotion);
    return () => media.removeEventListener("change", reduceMotion);
  }, []);

  function togglePlayback() {
    const el = video.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  }
  function chooseScene(index: number) {
    const el = video.current;
    if (!el) return;
    if (el.readyState === 0) {
      const seek = () => { el.currentTime = scenes[index].start; };
      el.addEventListener("loadedmetadata", seek, { once: true });
      el.load();
    } else el.currentTime = scenes[index].start;
    setActive(index);
  }

  const scene = scenes[active];
  return (
    <section className="relative isolate overflow-hidden bg-[#07182e] text-white" aria-labelledby="hero-heading">
      <div className="absolute inset-0 -z-20 bg-cover bg-[position:60%_50%]" style={{backgroundImage: `url(${poster})`}} aria-hidden="true" />
      {!hasFailed && <video
        ref={video}
        muted playsInline loop preload="none"
        poster={poster}
        src={film}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]"
        aria-hidden="true"
        onTimeUpdate={event => {
          const t = event.currentTarget.currentTime;
          setActive(t >= 12 ? 2 : t >= 5 ? 1 : 0);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setHasFailed(true); setPlaying(false); setActive(0); }}
      />}
      <div className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-r from-[#06162c]/95 via-[#06162c]/85 to-[#06162c]/15" />
      <div className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-t from-[#06162c]/95 via-transparent to-[#06162c]/20" />
      <div className="pointer-events-none absolute inset-0 -z-[5] bg-[#06162c]/25 lg:bg-transparent" />
      {!hasFailed && <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause homepage film on mobile" : "Play homepage film on mobile"} className="absolute right-5 top-4 z-20 inline-flex min-h-10 items-center gap-2 rounded-md border border-white/40 bg-[#06162c]/75 px-3 text-xs font-semibold text-white hover:bg-white/20 lg:hidden">
        {playing ? <><Pause className="h-4 w-4" />Pause film</> : <><Play className="h-4 w-4" />Play film</>}
      </button>}
      <div className="container-max relative px-5 pt-16 pb-10 sm:px-8 md:pt-24 lg:px-8 lg:pt-32 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.17fr_0.83fr] lg:items-end lg:min-h-[430px]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-200/40 bg-[#0b233d]/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.19em] text-cyan-100">
              <span className="h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
              Sea to Screen
            </div>
            <h1 id="hero-heading" className="mt-7 text-[2.7rem] font-bold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl xl:text-[4.65rem]">
              Maritime Decisions<br className="hidden sm:block" /> <span className="text-cyan-200">Powered by Data.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-100 sm:text-xl sm:leading-8">
              From vessel logs and port operations to clearer decisions. DeeMarine helps maritime teams understand performance, identify improvements and build practical data skills.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-md bg-cyan-300 px-5 font-bold text-[#06162c] hover:bg-cyan-200">
                <Link to="/#for-port-and-fleet-teams">For Port &amp; Fleet Teams <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-md border-white/60 bg-[#06162c]/40 px-5 text-white hover:bg-white hover:text-[#06162c]">
                <Link to="/#for-maritime-professionals">For Maritime Professionals</Link>
              </Button>
            </div>
          </div>
          <div className="lg:ml-auto lg:w-full lg:max-w-[340px]">
            <div className="rounded-2xl border border-white/20 bg-[#071a32]/90 p-5 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">From sea to screen</span>
                <Ship className="h-5 w-5 text-cyan-200" aria-hidden="true" />
              </div>
              <p className="mt-3 text-xl font-semibold leading-snug text-white">Practical intelligence, not just dashboards.</p>
              <div className="mt-5 space-y-4">
                <div className="flex gap-3"><Database className="h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" /><div><p className="text-sm font-semibold text-white">Collect operational data</p><p className="mt-0.5 text-xs leading-5 text-slate-300">Vessel, port, fuel and machinery records</p></div></div>
                <div className="flex gap-3"><BarChart3 className="h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" /><div><p className="text-sm font-semibold text-white">Analyse and understand</p><p className="mt-0.5 text-xs leading-5 text-slate-300">Performance, emissions and reliability trends</p></div></div>
                <div className="flex gap-3"><GraduationCap className="h-5 w-5 shrink-0 text-cyan-200" aria-hidden="true" /><div><p className="text-sm font-semibold text-white">Develop skills and act</p><p className="mt-0.5 text-xs leading-5 text-slate-300">Training, applied projects and advisory</p></div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-5 border-t border-white/20 pt-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">Real maritime scenes · Illustrative footage</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <p className="font-semibold text-white">{scene.location}</p>
              <p className="text-sm text-slate-200">{scene.insight}</p>
            </div>
          </div>
          {!hasFailed && <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-2" aria-label="Film chapters">
              {scenes.map((item, index) => <button key={item.label} type="button" aria-label={`Show ${item.label.toLowerCase()}`} aria-pressed={active === index} onClick={() => chooseScene(index)} className={`h-10 w-10 rounded-md border text-xs font-bold transition-colors ${active === index ? "border-cyan-200 bg-cyan-200 text-[#06162c]" : "border-white/40 bg-[#06162c]/60 text-white hover:bg-white/20"}`}>0{index+1}</button>)}
            </div>
            <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause homepage film" : "Play homepage film"} className="hidden h-10 items-center gap-2 rounded-md border border-white/40 bg-[#06162c]/65 px-3 text-xs font-semibold text-white hover:bg-white/20 lg:inline-flex">
              {playing ? <><Pause className="h-4 w-4" />Pause</> : <><Play className="h-4 w-4" />Play</>}
            </button>
          </div>}
        </div>
        <div className="mt-4 text-[11px] leading-5 text-slate-300">
          <button type="button" onClick={() => setCreditsOpen(!creditsOpen)} aria-expanded={creditsOpen} aria-controls="hero-media-credits" className="underline underline-offset-2 hover:text-white">View photo and film credits</button>
          {creditsOpen && <p id="hero-media-credits" className="mt-1 max-w-3xl">
            Port photo: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Port_of_Halifax_PSA_Atlantic_Hub.jpg" target="_blank" rel="noreferrer">Quintin Soloviev</a>, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> (cropped and animated).
            Vessel film: <a className="ml-1 underline" href="https://commons.wikimedia.org/wiki/File:Angela_Oulu_20210724.webm" target="_blank" rel="noreferrer">Estormiz</a>, <a className="underline" href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0</a> (edited excerpt).
            Machinery photo: <a className="ml-1 underline" href="https://unsplash.com/photos/a-couple-of-green-machines-sitting-inside-of-a-building-JKTTnxWhNeg" target="_blank" rel="noreferrer">Bernd Dittrich / Unsplash</a> (cropped and animated). These scenes illustrate maritime operations and do not imply client relationships.
          </p>}
        </div>
      </div>
    </section>
  );
}

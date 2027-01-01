import { useEffect, useState } from "react";
import { LayoutTabs } from "@/registry/strata/motion/layout-tabs";

const cities = [
  { id: "Asia/Tokyo", zh: "东京", en: "Tokyo", sky: "#ffebcc", sun: "#ff7046", water: "#244b69" },
  { id: "Europe/London", zh: "伦敦", en: "London", sky: "#fed4c6", sun: "#fff3c2", water: "#59374a" },
  { id: "Australia/Sydney", zh: "悉尼", en: "Sydney", sky: "#bce6f2", sun: "#ffb13c", water: "#154f70" },
];

function Skyline({ city, time }: { city: typeof cities[number]; time: string }) {
  const [hours, minutes] = time.split(":").map(Number);
  return (
    <svg aria-hidden="true" viewBox="0 0 400 250" preserveAspectRatio="none">
      <path fill={city.sky} d="M0 0h400v250H0z" />
      <circle fill={city.sun} cx="281" cy="93" r="58" />
      <path fill="#fffbee" d="M176 81h46v-5h35v5h21v5H176zM343 54h25v-5h32v12h-57z" />
      <path stroke={city.water} fill="none" strokeWidth="1.7" d="M187 48q6 -1 10 4q1 -6 8 -8m1 -8q4 -1 8 3q1 -5 6 -6" />
      {city.en === "Tokyo" && <>
        <path fill="#608cac" d="M0 164Q115 156 208 104h25q57 40 167 53v90H0z" />
        <path fill="#fffbec" d="M208 104h25l36 22 -22 -5 -3 5 -13 -8 -11 10 -3 -7 -22 10 4 -8 -27 4z" />
        <path fill="#386687" d="M0 150q60 -21 110 4t101 -3q72 -28 189 -16v79H0z" />
        <g fill="#ce392b">
          <path d="M315 23h3l2 53h-7zM312 75h9q3 56 37 102h-19q-23 -52 -45 0h-19q32 -41 37 -102" />
          <path fill="#ffdcc0" d="m316 85 7 38h-13zm-3 -46h7v7h-7zm-1 16h9v7h-9zM306 107h21l2 7h-25z" />
          <path d="M310 69h13v8h-13zM297 121h39v9h-39z" />
          <path fill="#99332b" d="M297 128h39v5h-39zM310 75h13v3h-13z" />
        </g>
      </>}
      {city.en === "London" && <>
        <path fill="#c88375" d="M0 157h55v-14h9v14h57v-17h14v17h25v-24l8 -11 8 11v14h51v-13h40v19h133v65H0z" />
        <path fill="#915154" d="M192 176v-53h5l4 -15 4 15h6v14h60v-14h6v-5h10v5h6v45h49v-23h58v65H192z" />
        <path fill="#944535" d="M290 163V81h32v82zM286 80h40v6h-40z" />
        <path fill="#483846" d="M288 80l10 -24h16l10 24zm10 -24 8 -31 8 31zM286 112h40v4h-40z" />
        <circle fill="#ffefbf" cx="306" cy="99" r="11" />
        <g transform="translate(306 99)" stroke="#483846" strokeWidth="2" strokeLinecap="round">
          <path transform={"rotate(" + (hours * 30 + minutes / 2) + ")"} d="M0 0v-5" />
          <path transform={"rotate(" + minutes * 6 + ")"} d="M0 0v-8" />
        </g>
        <path stroke="#fece92" strokeWidth="3" d="M298 120v32m8 -32v32m8 -32v32m-96 -9v14m10 -14v14m10 -14v14m10 -14v14m10 -14v14" />
      </>}
      {city.en === "Sydney" && <>
        <path fill="#6aacbd" d="M0 150h36v-10h20v10h87v-7h22v9h235v57H0z" />
        <path fill="#fcfcdf" d="M216 161q-5 -28 -31 -39 38 -4 56 19 -10 -34 -41 -47 46 -9 76 26 -9 -29 -28 -47 49 0 66 59 17 -22 54 -19 -23 19 -26 48z" />
        <path fill="#91c3c7" d="M212 159q6 -22 29 -18l9 18zm34 0q3 -29 30 -39l18 39zm40 0q6 -47 25 -63 -1 30 3 36l8 27zm30 0q8 -25 28 -27l-3 27z" />
        <path fill="#356c7f" d="M208 154h143v6h10v7H193v-5h15z" />
      </>}
      <path fill={city.water} d="M0 162q54 -10 126 1t156 0q67 -7 118 -4v91H0z" />
      <path stroke={city.sky} opacity=".45" strokeWidth="2" d="M0 189h59m-42 -10h66m214 -7h58m-28 6h53m-40 34h60M0 225h45m157 10h85" />
    </svg>
  );
}

export default function CityClock({ lang = "zh" }: { lang?: string }) {
  const [city, setCity] = useState(cities[0]);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setTimeout(() => setNow(new Date()), 60_000 - now.getTime() % 60_000);
    return () => window.clearTimeout(timer);
  }, [now]);
  const zh = lang === "zh";
  const timeZone = city.id;
  const date = now.toLocaleDateString(zh ? "zh-CN" : "en-GB", { timeZone, month: "short", day: "numeric", weekday: "short" });
  const time = now.toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
  return (
    <div className="city-clock">
      <style>{`
        .city-clock { width: 100%; height: 100%; position: relative; container-type: size; color: #202e3b; }
        .city-clock > svg { position: absolute; width: 100%; height: 100%; inset: 0; }
        .city-clock time { position: absolute; top: 18%; left: 9%; font: 660 min(12cqw,20cqh)/1 "Geist Variable",sans-serif; letter-spacing: -.056em; }
        .city-clock time small { display: block; margin-top: .6em; font: 550 clamp(12px, 3.8cqw, 24px)/1.3 system-ui,sans-serif; letter-spacing: 0; }
        .city-clock .city-tabs {
          display: flex; width: max-content; position: absolute; left: 50%; translate: -50% 0; bottom: 9%; gap: 0;
          border-radius: 9em; padding: .24em; border: 0; background: #fefcf5; box-shadow: 0 .24em .42em #0c203122;
          font: 550 clamp(13px, min(4cqw, 6.6cqh), 23px)/1.2 "Geist Variable",system-ui,sans-serif;
        }
        .city-clock .city-tabs button { font: inherit; padding: 0; width: 5.1em; height: 2.22em; color: #485366; border-radius: 9em; }
        .city-clock .city-tabs button:hover { color: #111b2f; background: #263e5210; }
        .city-clock .city-tabs button[aria-selected=true] { color: white; }
        .city-clock .city-tabs button > span:first-child:not(:last-child) { border: 0; border-radius: 9em; background: #203850; box-shadow: none; }
        .city-clock .city-tabs button:focus-visible { outline: 2px solid #ff7346; }
      `}</style>
      <Skyline city={city} time={time} />
      <time dateTime={now.toISOString()}>{time}<small>{date}</small></time>
      <LayoutTabs className="city-tabs" value={timeZone} onChange={id => setCity(cities.find(c => c.id === id)!)}
        items={cities.map(c => ({ id: c.id, label: zh ? c.zh : c.en }))} />
    </div>
  );
}

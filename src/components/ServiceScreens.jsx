import { ArrowRight, Heart, Star, Trees } from "lucide-react";
import { Mock, Browser, PhoneFrame } from "./Mockups";
import { SERVICE_VISUALS } from "../data/serviceVisuals";

/* Sample screens for the standard service pages. The text comes from src/data/serviceVisuals.js. */

const Rows = ({ rows }) => rows.map(([a, note, status, tone]) => <var key={a}><b>{a}</b><span>{note}</span><i className={tone}>{status}</i></var>);
const Top = ({ s }) => <div className="ss-top"><b>{s.title}</b>{s.action && <em>{s.action}</em>}</div>;

const BODY = {
  rows: (s) => <div className="ss"><Top s={s} /><Rows rows={s.rows} /></div>,
  board: (s) => (
    <div className="ss"><Top s={s} />
      <div className="ss-board">{s.cols.map(([name, cards]) => <div key={name}><b>{name}</b>{cards.map((c) => <span key={c}>{c}<u /></span>)}</div>)}</div>
    </div>
  ),
  flow: (s) => (
    <div className="ss"><Top s={s} />
      <div className="ss-flow">{s.steps.map(([I, t], i) => <div key={t}>{i > 0 && <ArrowRight />}<span><I />{t}</span></div>)}</div>
      <Rows rows={s.rows} />
    </div>
  ),
  chart: (s) => (
    <div className="ss"><Top s={s} />
      <div className="ss-bars">{s.bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      <Rows rows={s.rows} />
    </div>
  ),
  tiles: (s) => (
    <div className="ss"><Top s={s} />
      <div className="ss-tiles">{s.tiles.map(([I, t, n]) => <div key={t}><I /><b>{t}</b><span>{n}</span></div>)}</div>
    </div>
  ),
  code: (s) => <div className="ss-code">{s.lines.map((l, i) => <div key={i}><u>{i + 1}</u>{l}</div>)}</div>,
  palette: () => (
    <div className="ss ss-brand">
      <div className="logo"><Trees /><b>Your Brand</b></div>
      <div className="cols"><i style={{ background: "#14532d" }} /><i style={{ background: "#65a30d" }} /><i style={{ background: "#fde68a" }} /><i style={{ background: "#fff7ed" }} /></div>
      <div className="type"><h6>Aa</h6><div><b>Heading</b><span>Text for menus, packs and posts</span></div><em>Button</em></div>
    </div>
  ),
};

function GameScreen({ s }) {
  return (
    <Mock label={s.label} tone={s.tone}>
      <PhoneFrame className="p1"><div className="ss-game"><div><span><Star /> Level 3</span><span><Heart /> 2</span></div><s /><u /><i className="a" /><i className="b" /><i className="c" /></div></PhoneFrame>
      <PhoneFrame className="p2"><div className="ss-game menu"><h6>Hill Jump</h6><em>Play</em><b>Levels</b><b>Prizes</b></div></PhoneFrame>
    </Mock>
  );
}

export default function ServiceScreen({ serviceKey }) {
  const s = SERVICE_VISUALS[serviceKey]?.screen;
  if (!s) return null;
  if (s.type === "game") return <GameScreen s={s} />;
  return (
    <Mock label={s.label} tone={s.tone}>
      <Browser title={s.title}><div className="ss-wrap" style={{ "--c": s.color }}>{BODY[s.type](s)}</div></Browser>
    </Mock>
  );
}

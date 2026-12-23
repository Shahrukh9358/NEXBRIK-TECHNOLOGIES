import {
  Bell, Calendar, Check, CheckCheck, Clock, Coffee, CupSoda, Heart, Home, IceCream, IndianRupee, MapPin, MessageCircle,
  Package, Phone, Pizza, Search, Shirt, ShoppingBag, ShoppingCart, Soup, Stethoscope, Store, Truck, User, Watch, Footprints,
} from "lucide-react";
import "../styles/mockups.css";

/*
 * Sample screens drawn in code, used instead of stock photos. Every one is an example design:
 * keep the "Your clinic / Your café" names, and never put a real client's name or real results here.
 * Everything is sized in em and 1em follows the width of the box, so they scale to any card.
 */

export function Mock({ label, tone = "", children }) {
  return <div className={`mk ${tone}`} role="img" aria-label={`Sample design: ${label}`}><div className="mk-in" aria-hidden="true">{children}</div></div>;
}
export const Browser = ({ title, children, className = "" }) => (
  <div className={`mk-br ${className}`}><div className="mk-bar"><i /><i /><i /><span>{title}</span></div><div className="mk-pg">{children}</div></div>
);
export const PhoneFrame = ({ children, className = "" }) => <div className={`mk-ph ${className}`}><div className="mk-scr">{children}</div></div>;

const ClinicPage = () => (
  <>
    <div className="cl-nav"><b><Stethoscope /> Your Clinic</b><span>Doctors</span><span>Treatments</span><span>Timings</span><em>Book visit</em></div>
    <div className="cl-hero">
      <div><h6>Gentle care for your whole family</h6><var>See timings, meet the doctor and request a visit online.</var><em><Calendar /> Request a visit</em><u><Phone /> Call</u></div>
      <div className="cl-slot"><b>Choose a time</b><div><i>10:00</i><i>10:30</i><i className="on">11:00</i><i>11:30</i><i>12:00</i><i>12:30</i></div><em>Confirm request</em></div>
    </div>
    <div className="cl-row"><span><Clock /> Open today</span><span><MapPin /> Directions</span><span><MessageCircle /> WhatsApp</span></div>
  </>
);

const MENU = [[Coffee, "Filter coffee", "Hot"], [Pizza, "Paneer pizza", "Popular"], [Soup, "Tomato soup", "Fresh"], [IceCream, "Kulfi", "Cold"]];
const MenuPhone = ({ className }) => (
  <PhoneFrame className={`cafe ${className || ""}`}>
    <div className="cf-top"><b>Your Café</b><span>Table 4</span></div>
    <div className="cf-tabs"><i className="on">All</i><i>Drinks</i><i>Snacks</i></div>
    {MENU.map(([I, n, t]) => <div className="cf-item" key={n}><s><I /></s><div><b>{n}</b><span>{t}</span></div><em>Add</em></div>)}
    <div className="cf-cta"><MessageCircle /> Order on WhatsApp</div>
  </PhoneFrame>
);

export const HeroMock = () => (
  <Mock label="a clinic website on a laptop and a café menu on a phone" tone="t-none">
    <Browser title="Clinic website" className="wide"><ClinicPage /></Browser><MenuPhone className="front" />
  </Mock>
);
export const ClinicMock = () => <Mock label="a clinic website with appointment requests" tone="t-teal"><Browser title="Clinic website"><ClinicPage /></Browser></Mock>;

export const MenuMock = () => (
  <Mock label="a café menu with WhatsApp ordering" tone="t-warm">
    <MenuPhone className="p1" />
    <PhoneFrame className="cafe p2">
      <div className="cf-photo"><Pizza /></div>
      <div className="cf-det"><b>Paneer pizza</b><span>Paneer, capsicum, onion and cheese on a thin base.</span><div><i className="on">Regular</i><i>Large</i></div></div>
      <div className="cf-cta">Add to order</div>
    </PhoneFrame>
  </Mock>
);

const ROWS = [["Rice 25 kg", "In stock", "ok"], ["Cooking oil 1 L", "Low stock", "low"], ["Sugar 50 kg", "In stock", "ok"], ["Tea 500 g", "Reorder", "out"]];
export const BillingMock = () => (
  <Mock label="billing and stock software" tone="t-blue">
    <Browser title="Billing and stock">
      <div className="bl">
        <aside><b>Your Shop</b><span className="on"><Home /> Today</span><span><IndianRupee /> Bills</span><span><Package /> Stock</span><span><User /> Customers</span></aside>
        <div>
          <div className="bl-top"><b>Stock today</b><em>+ New bill</em></div>
          <div className="bl-bars">{[42, 60, 38, 74, 55, 88, 66].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
          {ROWS.map(([n, s, c]) => <var key={n}><span>{n}</span><i className={c}>{s}</i></var>)}
        </div>
      </div>
    </Browser>
  </Mock>
);

const SeoMock = () => (
  <Mock label="a business shown on Google Search and Maps" tone="t-green">
    <div className="mp">
      <svg viewBox="0 0 500 310" preserveAspectRatio="xMidYMid slice"><rect width="500" height="310" fill="#e6efe3" /><path d="M0 215 C120 190 190 270 500 205 V310 H0Z" fill="#bfdcf2" /><g stroke="#fff" strokeWidth="13" fill="none"><path d="M-10 90 L510 45M180 -10 L235 235M385 -10 L345 230" /></g><g stroke="#fff" strokeWidth="6"><path d="M0 160 L500 130M75 0 L100 210M290 0 L300 220" /></g></svg>
      <MapPin className="pin a" /><MapPin className="pin b" /><MapPin className="pin me" />
      <div className="mp-search"><Search /> dentist near me</div>
      <div className="mp-list"><div className="me"><b>Your business</b><span>Open now · 0.6 km</span><var><i><Phone /> Call</i><i><MapPin /> Route</i></var></div><div><b>Another clinic</b><span>2.1 km</span></div><div><b>Another clinic</b><span>3.4 km</span></div></div>
    </div>
  </Mock>
);

const POSTS = [["#0f766e", Coffee, "New today"], ["#f36b1c", Heart, "Thank you"], ["#0b1f3f", Clock, "Open late"], ["#be185d", CupSoda, "Try this"], ["#b45309", Pizza, "Weekend"], ["#4d7c0f", Soup, "Healthy"]];
const SocialMock = () => (
  <Mock label="a planned set of social media posts" tone="t-pink">
    <div className="so"><div className="so-head"><s><Store /></s><div><b>Your Business</b><span>Posts planned for this month</span></div><em>Follow</em></div>
      <div className="so-grid">{POSTS.map(([c, I, t]) => <div key={t} style={{ background: c }}><I /><b>{t}</b></div>)}</div></div>
  </Mock>
);

const AdsMock = () => (
  <Mock label="a Google search ad and an Instagram ad" tone="t-yellow">
    <div className="ad-g"><div className="ad-q"><Search /> ac repair in my city</div><small>Sponsored</small><h6>AC Repair Near You | Call Now</h6><var>Same-day visits. Clear charges. Book by phone or WhatsApp.</var><div><i><Phone /> Call</i><i>Book a visit</i></div></div>
    <div className="ad-m"><div className="ad-mh"><s><Store /></s><b>Your Business<span>Sponsored</span></b></div><div className="ad-pic"><b>Summer<br />service offer</b></div><div className="ad-cta">Send message</div></div>
  </Mock>
);

const ITEMS = [[Shirt, "Cotton shirt", "#dbeafe"], [Watch, "Classic watch", "#fde68a"], [Footprints, "Daily shoes", "#dcfce7"], [ShoppingBag, "Tote bag", "#fce7f3"], [CupSoda, "Steel bottle", "#ede9fe"], [Heart, "Gift box", "#ffe4e6"]];
const StoreMock = () => (
  <Mock label="an online store" tone="t-purple">
    <Browser title="Online store"><div className="st"><div className="st-nav"><b>Your Store</b><span>New</span><span>Men</span><span>Women</span><em><ShoppingCart /> 2</em></div>
      <div className="st-grid">{ITEMS.map(([I, n, c]) => <div key={n}><s style={{ background: c }}><I /></s><b>{n}</b><em>Add to cart</em></div>)}</div></div></Browser>
  </Mock>
);

const ORDERS = [["Amazon", "Cotton shirt", "Packed", "ok"], ["Flipkart", "Steel bottle", "New", "low"], ["Meesho", "Tote bag", "Shipped", "blue"], ["Etsy", "Gift box", "New", "low"], ["Amazon", "Daily shoes", "Shipped", "blue"]];
const MarketMock = () => (
  <Mock label="orders from several marketplaces in one list" tone="t-warm">
    <Browser title="All marketplace orders"><div className="mr"><div className="mr-tabs"><i className="on">All orders</i><i>Listings</i><i>Returns</i></div>
      {ORDERS.map(([m, p, s, c]) => <var key={m + p}><b>{m}</b><span>{p}</span><i className={c}>{s}</i></var>)}</div></Browser>
  </Mock>
);

const AppMock = () => (
  <Mock label="a delivery app on two phones" tone="t-blue">
    <PhoneFrame className="app p1"><div className="ap-top"><div><span>Hello</span><b>What do you need?</b></div><Bell /></div><div className="ap-search"><Search /> Search</div>
      <div className="ap-cats">{[[ShoppingBag, "Grocery"], [Pizza, "Food"], [Package, "Parcel"], [Shirt, "Laundry"]].map(([I, t]) => <div key={t}><I /><b>{t}</b></div>)}</div><div className="ap-nav"><Home /><Search /><ShoppingCart /><User /></div></PhoneFrame>
    <PhoneFrame className="app p2"><div className="ap-map"><MapPin /><Truck /></div><div className="ap-track"><b>On the way</b>{["Order placed", "Packed", "Out for delivery"].map((t) => <span key={t}><Check /> {t}</span>)}<em>Call rider</em></div></PhoneFrame>
  </Mock>
);

const ChatMock = () => (
  <Mock label="a WhatsApp assistant answering a customer" tone="t-green">
    <PhoneFrame className="chat mid"><div className="ch-top"><s><Store /></s><b>Your Business<span>Assistant</span></b></div>
      <div className="ch"><var className="u">Are you open on Sunday?</var><var>Yes, 10 AM to 2 PM. Would you like to book?</var><var className="u">Yes, 11 AM</var><var>Done. Your request is sent to the team. <CheckCheck /></var></div></PhoneFrame>
    <div className="ch-side"><b>What happens next</b><span><Check /> Reply sent</span><span><Check /> Added to calendar</span><span><Check /> Team notified</span></div>
  </Mock>
);

const LEADS = [["New", ["Clinic website", "Shop on Maps", "School ERP"]], ["Contacted", ["Café menu", "Gym app"]], ["Meeting", ["Online store"]], ["Won", ["Salon website"]]];
const LeadsMock = () => (
  <Mock label="enquiries moving through a follow-up board" tone="t-purple">
    <Browser title="Enquiry board"><div className="ld">{LEADS.map(([t, l], i) => <div key={t} className={`c${i}`}><b>{t}</b>{l.map((x) => <var key={x}>{x}<span><Phone /> <MessageCircle /></span></var>)}</div>)}</div></Browser>
  </Mock>
);

/** service key → its sample screen (cards and page headers). Services not listed here use a photo. */
export const SERVICE_MOCKS = {
  web: ClinicMock, seo: SeoMock, smm: SocialMock, ads: AdsMock, ecom: StoreMock,
  market: MarketMock, app: AppMock, saas: BillingMock, ai: ChatMock, leads: LeadsMock,
};

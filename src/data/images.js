// Free photos from Unsplash (https://unsplash.com/license) — free for commercial use, no attribution required.
// Kisi photo ko badalna ho: unsplash.com par photo kholein, uska "photo-XXXX" id yahan replace karein.
// Apni khud ki photo lagani ho: public/images/ me rakhein aur "/images/file.jpg" likhein.

export const img = (id, w = 1200, h) =>
  id.startsWith("/") ? id
    : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

export const IMG = {
  // Home
  heroTeam: "1522071820081-009f0129c71c",
  statement: "1519389950473-47ba0277781c",
  aboutMain: "1521737852567-6949f3f9f2b5",
  aboutSide: "1629904853893-c2c8981a1dc5",
  localOwner: "1531058240690-006c446962d8",
  careers: "1606857521015-7f9fcf423740",

  // About page, "What we do" cards. Service pages use sample screens, not photos.
  svc: {
    web: "1498050108023-c5249f4df085",
    smm: "1724862936518-ae7fcfc052c1",
    ai: "1677442135703-1787eea5ce01",
  },

  ai: ["1697577418970-95d99b5a55cf", "1674027444485-cec3da58eef4", "1526628953301-3e589a6a8b74"],

  // Training
  trainHero: "1778489769184-45868633c527",
  trainSide: "1723987135977-ae935608939e",
  programs: ["1536148935331-408321065b18", "1723987135977-ae935608939e", "1560264280-88b68371db39"],
  internship: "1504384308090-c894fdcc538d",
  school: "1709290749293-c6152a187b14",
  certificate: "1773212902287-94f6df597e6d",
  workshop: "1524178232363-1fb2b075b655",
};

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

  // Services (key → photo)
  svc: {
    web: "1498050108023-c5249f4df085",
    app: "1551650975-87deedd944c3",
    saas: "1551288049-bebda4e38f71",
    ecom: "1563013544-824ae1b704d3",
    market: "1770013413878-2530e2c3d82b",
    design: "1558655146-d09347e92766",
    smm: "1724862936518-ae7fcfc052c1",
    ads: "1460925895917-afdab827c52f",
    seo: "1556740758-90de374c12ad",
    inf: "1630797160666-38e8c5ba44c1",
    video: "1763970586854-62e14f07ae35",
    ai: "1677442135703-1787eea5ce01",
    crm: "1542744173-8e7e53415bb0",
    cloud: "1558494949-ef010cbdcc31",
  },

  ai: ["1697577418970-95d99b5a55cf", "1674027444485-cec3da58eef4", "1526628953301-3e589a6a8b74"],

  // Industries (same order as INDUSTRIES in home.js)
  industries: [
    "1441986300917-64674bd600d8", "1688561808434-886a6dd97b8c", "1758691462878-6edc3d3da1be",
    "1509062522246-3755977927d7", "1600596542815-ffad4c1539a9", "1633944241961-e511ab23455f",
    "1621293954908-907159247fc8", "1647427060118-4911c9821b82", "1580618672591-eb180b1a973f",
    "1534438327276-14e5300c3a48", "1617038220319-276d3cfab638", "1541746972996-4e0b0f43e02a",
  ],

  // Training
  trainHero: "1778489769184-45868633c527",
  trainSide: "1723987135977-ae935608939e",
  programs: ["1536148935331-408321065b18", "1723987135977-ae935608939e", "1560264280-88b68371db39"],
  internship: "1504384308090-c894fdcc538d",
  school: "1709290749293-c6152a187b14",
  certificate: "1773212902287-94f6df597e6d",
  workshop: "1524178232363-1fb2b075b655",
};

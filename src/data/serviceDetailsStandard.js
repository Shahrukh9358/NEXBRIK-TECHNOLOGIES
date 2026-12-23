/*
 * Text of the standard (shorter) service pages. Format:
 *   seo, h1, lead, card      → page title, heading, intro, one line for cards
 *   overviewTitle, overview  → heading and two short paragraphs
 *   who, steps               → [title, text] lists
 *   tools, faqs, related     → names, [question, answer], three service keys
 * "What's included" comes from `feats` in services.js.
 */
export const STANDARD = {
  // ---------- Design & Development ----------
  game: {
    seo: "Game Development for Mobile & Web",
    h1: "Games that people enjoy and remember",
    lead: "We create 2D and 3D games for mobile and web, from simple brand games to learning games, with design, code and store publishing in one place.",
    card: "2D and 3D games for mobile, web, learning and brand campaigns.",
    overviewTitle: "From a simple idea to a playable game",
    overview: [
      "A good game starts with one fun action. We build that first, let you play it, and only then add levels, art, sound and rewards.",
      "This keeps the budget under control, because you see early whether the idea works.",
    ],
    who: [
      ["Brands & events", "A quick game with scores and prizes to attract people to a campaign or stall."],
      ["Schools & educators", "Learning games that make practice more interesting for children."],
      ["Startups & creators", "A first playable version to test an idea with real players."],
    ],
    steps: [
      ["Concept", "We define the player, the goal and the main action."],
      ["Prototype", "A rough playable version shows whether it is fun."],
      ["Production", "Art, levels, sound and rewards are added in stages."],
      ["Test & release", "Checked on real devices, then published."],
    ],
    tools: ["Unity", "Unreal Engine", "Blender", "Phaser", "WebGL"],
    faqs: [
      ["How much does a game cost?", "It depends mostly on art, levels and multiplayer features. A small web game costs far less than a 3D mobile game. We quote after agreeing on the concept."],
      ["Can a game earn money?", "Yes, through ads, in-app purchases or paid downloads, but income is never certain. We help you plan the options."],
      ["Do you build real-money games?", "No. We make casual, educational and promotional games."],
    ],
    related: ["app", "design", "video"],
  },

  bespoke: {
    seo: "Bespoke Software Development",
    h1: "One-of-a-kind software for one-of-a-kind work",
    lead: "When no ready product matches your process, we study how you work and build software for exactly that, with full ownership of the code.",
    card: "Software made for a process that no ready product can handle.",
    overviewTitle: "Made for your process, not for everyone",
    overview: [
      "Some businesses run on steps that no standard software understands: special approvals, unusual pricing or unique reports.",
      "We map those steps with the people who do the work, then build a system that supports them without forcing a new way of working.",
    ],
    who: [
      ["Unusual workflows", "Your team keeps adding side registers because the current tool cannot handle your steps."],
      ["Old in-house tools", "An Excel macro or ageing program runs the business, and only one person understands it."],
      ["A competitive edge", "Your process is your strength, and you want software that protects it."],
    ],
    steps: [
      ["Workshops", "We sit with each team and write down the real process."],
      ["Blueprint", "Screens, roles, rules and reports are agreed in writing."],
      ["Build in stages", "You review working software at regular intervals."],
      ["Move over", "Data transfer, training and support while your team switches."],
    ],
    tools: ["React", "Node.js", ".NET", "Laravel", "PostgreSQL", "Docker"],
    faqs: [
      ["How is this different from your Software & SaaS service?", "Software & SaaS covers common systems such as billing, stock and CRM. Bespoke work begins with a blank page, for processes that do not fit those patterns."],
      ["What if my needs change midway?", "That is normal. Small changes are adjusted within a stage. Larger ones are estimated and approved by you first."],
      ["Will I own the software?", "Yes. After full payment, the source code and documentation are yours."],
    ],
    related: ["saas", "integration", "devsupport"],
  },

  api: {
    seo: "API Development Services",
    h1: "APIs that connect your apps, partners and payments",
    lead: "We design and build secure, documented APIs, so your website, mobile app, partners and payment systems can exchange data reliably.",
    card: "Secure, documented APIs for apps, partners and payments.",
    overviewTitle: "The hidden link between your systems",
    overview: [
      "An API is a safe door through which one program talks to another. Your app uses it to show orders, and a partner uses it to check stock.",
      "We build that door with proper locks, clear instructions and records of who came in.",
    ],
    who: [
      ["App owners", "Your mobile app and website need to share the same users, orders and content."],
      ["Growing platforms", "Partners or dealers want to connect their systems to yours."],
      ["Online sellers", "You need payments, courier or SMS services working inside your own software."],
    ],
    steps: [
      ["Define", "We list who will use the API and what data they need."],
      ["Design", "Endpoints, access rules and error messages are documented first."],
      ["Build & secure", "Login, limits, validation and logging are added from the start."],
      ["Test & hand over", "You receive tested code, documentation and sample requests."],
    ],
    tools: ["Node.js", "Python", "Laravel", "GraphQL", "Postman", "OpenAPI"],
    faqs: [
      ["Can you work with our existing developers?", "Yes. We can build only the API and give your team documentation, a test environment and support during connection."],
      ["Can you integrate a payment gateway?", "Yes, with gateways such as Razorpay or Cashfree. The merchant account stays in your name."],
      ["How do you keep an API secure?", "With login tokens, role checks, input validation, request limits and activity logs. The exact measures depend on how sensitive the data is."],
    ],
    related: ["integration", "app", "saas"],
  },

  integration: {
    seo: "Custom Software Integration",
    h1: "Make your business tools work together",
    lead: "We connect your website, CRM, accounting, online store and WhatsApp, so information moves on its own and nobody has to type it twice.",
    card: "Connect website, CRM, accounts, store and WhatsApp.",
    overviewTitle: "Enter it once, use it everywhere",
    overview: [
      "Many businesses already have good tools. The trouble is that they do not talk, so staff copy names, orders and payments from one screen to another.",
      "We join them with ready connectors where possible, and write custom ones where needed.",
    ],
    who: [
      ["Multi-channel sellers", "Orders and stock from your store and marketplaces need to match."],
      ["Sales teams", "Website and ad leads should appear in the CRM without manual entry."],
      ["Accounts teams", "Invoices and payments should reach your accounting system correctly."],
    ],
    steps: [
      ["Map", "We list your tools and what should move between them."],
      ["Check", "Each tool's access options, limits and costs are confirmed."],
      ["Connect", "The integration is built and tried with sample data."],
      ["Watch", "Alerts tell us if a sync fails, so it can be fixed quickly."],
    ],
    tools: ["REST APIs", "Webhooks", "n8n", "Zapier", "Zoho Flow", "WhatsApp Business Platform"],
    faqs: [
      ["Can you connect any two tools?", "Most modern tools, yes. Some older programs offer no access, so we check first and suggest an alternative if a direct link is not possible."],
      ["Will my current data be affected?", "We test on sample data and take a backup before the first real sync."],
      ["Is there a monthly cost?", "Sometimes. Tools such as Zapier have their own plans. We share these costs before you decide."],
    ],
    related: ["api", "crm", "ai"],
  },

  design: {
    seo: "UI/UX Design & Branding",
    h1: "Look like the quality you deliver",
    lead: "Logo, brand identity, packaging and easy-to-use website and app screens, designed to help customers recognise and trust your business.",
    card: "Logo, brand identity, packaging and easy-to-use screens.",
    overviewTitle: "A clear look, from signboard to app",
    overview: [
      "Customers judge quietly. A neat logo, readable menu and tidy packaging tell them you care about details.",
      "We design these as one family, so your shop, social media and website all feel like the same business.",
    ],
    who: [
      ["New businesses", "Start with a proper name style, logo, colours and stationery."],
      ["Growing brands", "Refresh an old look without losing the customers who know you."],
      ["Digital products", "Make an app or website simpler, so people finish what they came to do."],
    ],
    steps: [
      ["Brief", "We learn about your customers, competitors and taste."],
      ["Directions", "You see a few different ideas and choose one."],
      ["Refine", "The chosen idea is improved with your feedback."],
      ["Deliver", "You receive print and digital files with simple usage rules."],
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Canva"],
    faqs: [
      ["Which files will I get?", "Print-ready and web-ready formats, including editable source files, after full payment."],
      ["How many changes can I ask for?", "The number of revision rounds is written in your quotation, so there is no confusion later."],
      ["Do you also print?", "We prepare print-ready files and can guide your printer. Printing cost is separate."],
    ],
    related: ["web", "smm", "video"],
  },

  // ---------- Enterprise Services ----------
  crm: {
    seo: "CRM Setup & Customisation",
    h1: "Never lose track of a customer again",
    lead: "We set up a CRM around your sales process, so every enquiry has an owner, a next step and a full history your team can see.",
    card: "Every enquiry with an owner, a next step and full history.",
    overviewTitle: "Your sales process on one screen",
    overview: [
      "When leads sit in personal phones, the business depends on memory. If a salesperson leaves, the customers leave too.",
      "A CRM keeps every call, quote and reminder in one place. We choose and shape it to your team's habits, so people really use it.",
    ],
    who: [
      ["Sales teams", "Two or more people handle enquiries, and follow-ups get missed."],
      ["Long decisions", "Customers take weeks to decide, as in property, interiors or B2B supply."],
      ["Owners who want clarity", "You want to know what is in the pipeline without calling everyone."],
    ],
    steps: [
      ["Understand", "We note your lead sources, stages and reports."],
      ["Choose", "Ready CRM or custom, selected by need and budget."],
      ["Set up", "Stages, fields, users, alerts and lead sources are connected."],
      ["Train", "Your team practises with real leads, and we adjust."],
    ],
    tools: ["Zoho CRM", "HubSpot", "Salesforce", "Custom CRM", "WhatsApp"],
    faqs: [
      ["Which CRM is best for a small business?", "It depends on team size, budget and tools you already use. We compare suitable options and explain the trade-offs before you pay for one."],
      ["Can old data be imported?", "Yes. We clean your Excel or phone contacts, remove duplicates and import them."],
      ["What if my team does not use it?", "That is the most common reason a CRM fails. We keep the forms short, train the team and remove what nobody needs."],
    ],
    related: ["leads", "zoho", "integration"],
  },

  cloud: {
    seo: "Cloud Setup & Migration Services",
    h1: "Move to the cloud without surprises",
    lead: "We plan, set up and move your website, software and files to AWS, Azure or Google Cloud, with security, backups and cost control in place.",
    card: "Setup, migration and cost control on AWS, Azure or Google Cloud.",
    overviewTitle: "Room to grow, without buying servers",
    overview: [
      "Cloud lets you use more capacity in a busy season and less when it is quiet. Set up carelessly, it can also become expensive or unsafe.",
      "We design for what you need now, set spending alerts and document everything, so you stay in control.",
    ],
    who: [
      ["Slow or crowded hosting", "Your site or software struggles whenever many people use it."],
      ["Office servers", "You depend on one machine that nobody wants to touch."],
      ["Rising cloud bills", "You already use the cloud but cannot explain the monthly cost."],
    ],
    steps: [
      ["Assess", "We list your applications, data, risks and current costs."],
      ["Design", "You get a simple plan with an estimated monthly bill."],
      ["Migrate", "We move in stages and keep the old system until checks pass."],
      ["Manage", "Backups, alerts, access and costs are reviewed regularly."],
    ],
    tools: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Cloudflare"],
    faqs: [
      ["Will there be downtime?", "We plan the final switch for quiet hours and keep a way back. Some moves need a short pause, which we agree with you first."],
      ["Which cloud should I choose?", "All three are capable. The choice depends on your software, team skills and existing licences."],
      ["Who pays the cloud bill?", "You pay the provider directly, from an account in your name. We help you keep it reasonable."],
    ],
    related: ["devops", "server", "hosting"],
  },

  iot: {
    seo: "IoT Solutions & Dashboards",
    h1: "See and control your equipment from your phone",
    lead: "We connect sensors and machines to live dashboards and alerts, so you know about temperature, power, water or machine problems early.",
    card: "Sensors, live dashboards and alerts for machines and sites.",
    overviewTitle: "Know what is happening, even when you are away",
    overview: [
      "A cold room that warms up at night or a pump left running costs money. A small sensor and a timely alert can help you act sooner.",
      "We begin with a pilot at one location, prove that the readings are useful, and then extend it.",
    ],
    who: [
      ["Cold storage & food", "Track temperature and receive an alert when it crosses a limit."],
      ["Factories & workshops", "Watch machine running time, energy use and faults."],
      ["Farms & buildings", "Monitor water, soil, lighting or pumps from one screen."],
    ],
    steps: [
      ["Pick one problem", "We choose the reading that will help most."],
      ["Pilot", "Sensors, connection and a basic dashboard at one site."],
      ["Verify", "Readings are compared with manual checks."],
      ["Extend", "More devices, alerts and reports are added."],
    ],
    tools: ["ESP32", "Raspberry Pi", "MQTT", "AWS IoT", "Grafana"],
    faqs: [
      ["Do you supply the hardware?", "We recommend suitable devices and help you buy them. Hardware cost is listed separately in the quotation."],
      ["What if the internet stops?", "Many devices can store readings and send them later. We plan for this where your site needs it."],
      ["Can it replace safety systems?", "No. It gives extra visibility. Certified safety equipment and inspections must stay in place."],
    ],
    related: ["cloud", "app", "data"],
  },

  data: {
    seo: "Data Engineering Services",
    h1: "One reliable version of your business numbers",
    lead: "We bring data from sales, accounts, website and Excel into one clean place, refreshed on schedule, so your reports finally agree.",
    card: "Clean, connected data and reports that agree with each other.",
    overviewTitle: "When two reports show two different totals",
    overview: [
      "It usually means data is copied by hand, defined differently or updated at different times.",
      "We build pipelines that collect, clean and combine it automatically, and agree with you on what each number means.",
    ],
    who: [
      ["Multi-branch businesses", "Each branch sends its own file, and combining them takes days."],
      ["Online sellers", "Store, marketplace, ads and courier data sit in separate panels."],
      ["Teams planning AI", "You need organised data before any forecasting can work."],
    ],
    steps: [
      ["List sources", "We find where each important number comes from."],
      ["Model", "Definitions and structure are agreed with your team."],
      ["Build pipelines", "Data is collected, cleaned and checked on schedule."],
      ["Report", "Dashboards are connected, and your team learns to use them."],
    ],
    tools: ["Python", "SQL", "PostgreSQL", "BigQuery", "Databricks", "Power BI"],
    faqs: [
      ["Is my business too small for this?", "Perhaps. If two or three sheets answer your questions, a well-designed spreadsheet or dashboard may be enough, and we will say so."],
      ["Is our data kept private?", "Yes. Work is done in your accounts with limited access, and we sign an NDA on request."],
      ["How often is data refreshed?", "Daily is enough for most businesses. More frequent updates are possible where they are really useful."],
    ],
    related: ["fabric", "cloud", "ai"],
  },

  salesforce: {
    seo: "Salesforce Setup & Customisation",
    h1: "Salesforce arranged the way your team sells",
    lead: "We configure, customise and connect Salesforce, so your sales and service teams see the right information and spend less time on data entry.",
    card: "Salesforce configured, automated and connected to your tools.",
    overviewTitle: "Powerful, once it is set up well",
    overview: [
      "Salesforce can do a great deal, and that is why many teams find it heavy. Too many fields and unused screens slow everyone down.",
      "We simplify what your team sees, automate routine steps and connect the systems around it.",
    ],
    who: [
      ["New users", "You have chosen Salesforce and want a clean start."],
      ["Existing users", "Your setup has become messy, and reports are not trusted."],
      ["Connected operations", "Website, ERP or support tools need to share data with Salesforce."],
    ],
    steps: [
      ["Review", "We study your process and current setup."],
      ["Configure", "Objects, fields, layouts and access are arranged."],
      ["Automate & connect", "Flows, code and integrations are built in a sandbox first."],
      ["Launch", "Data is moved, users are trained and feedback is applied."],
    ],
    tools: ["Sales Cloud", "Service Cloud", "Flow Builder", "Apex", "Lightning Web Components"],
    faqs: [
      ["Are Salesforce licences included?", "No. You buy licences directly from Salesforce. We help you work out which edition and how many users you need."],
      ["Is Salesforce right for a small team?", "Sometimes a lighter CRM is easier and more economical. We compare options before you commit."],
      ["Can you move data from another CRM?", "Yes. We clean and map the data, run a trial import and check it with you before the final move."],
    ],
    related: ["crm", "integration", "data"],
  },

  hubspot: {
    seo: "HubSpot CRM & Marketing Setup",
    h1: "Marketing and sales in one HubSpot account",
    lead: "We set up HubSpot pipelines, forms, email workflows and reports, so marketing knows which campaigns help and sales knows whom to call.",
    card: "HubSpot pipelines, forms, email workflows and reports.",
    overviewTitle: "From first click to closed deal",
    overview: [
      "HubSpot is friendly to begin with, but without planning it fills up with duplicate contacts and half-finished workflows.",
      "We set up a clean structure, connect your website and give each team only the views it needs.",
    ],
    who: [
      ["B2B companies", "Buyers read, compare and return several times before talking to sales."],
      ["Service firms", "You need forms, meeting links and follow-up emails in one tool."],
      ["Marketing teams", "You want to see which channel brings real deals, not only clicks."],
    ],
    steps: [
      ["Plan", "Lifecycle stages, pipelines and lead rules are agreed."],
      ["Set up", "Properties, forms, tracking and email domain are configured."],
      ["Automate", "Follow-up emails, tasks and lead assignment are added."],
      ["Report", "Dashboards and team training complete the setup."],
    ],
    tools: ["HubSpot CRM", "Marketing Hub", "Sales Hub", "Google Analytics 4", "Meta Lead Ads"],
    faqs: [
      ["Can we start with the free version?", "Yes, many small teams can. We explain which features need a paid plan, so you upgrade only when it is useful."],
      ["Will you write the emails too?", "Yes. We can write and design them with your inputs. Emails go only to contacts who have agreed to receive them."],
      ["Can HubSpot connect to our website?", "Yes. Forms, chat and tracking can be added to most websites, including WordPress and custom sites."],
    ],
    related: ["crm", "leads", "web"],
  },

  zoho: {
    seo: "Zoho CRM, Books & Creator Setup",
    h1: "Run your business on connected Zoho apps",
    lead: "We set up Zoho CRM, Books, Inventory and Creator for your business and connect them, so sales, billing and stock stay in step.",
    card: "Zoho CRM, Books, Inventory and Creator working as one.",
    overviewTitle: "Many apps, one system",
    overview: [
      "Zoho offers an app for almost every need. The value comes when they share data: a won deal becomes an invoice, and the stock is updated.",
      "We begin with the one or two apps you need most, and add others when your team is comfortable.",
    ],
    who: [
      ["Small and mid-size businesses", "You want CRM and accounts together at a sensible cost."],
      ["Traders & distributors", "Quotations, orders, stock and invoices should be linked."],
      ["Teams with special forms", "Zoho Creator can replace paper forms and approval messages."],
    ],
    steps: [
      ["Select", "We choose the apps and plan that match your needs."],
      ["Configure", "Fields, taxes, templates, users and approvals are set."],
      ["Connect", "Website, WhatsApp and other apps are linked."],
      ["Support", "Data is imported, staff are trained and questions are answered."],
    ],
    tools: ["Zoho CRM", "Zoho Books", "Zoho Inventory", "Zoho Creator", "Zoho Flow", "Deluge"],
    faqs: [
      ["Should I buy Zoho One or separate apps?", "If you need only one or two apps, separate plans may be enough. Zoho One suits companies that will use many. We compare the cost with you."],
      ["Can you customise Zoho?", "Yes, with custom fields, layouts, Deluge scripts and Creator apps. We use standard features first, because they are easier to maintain."],
      ["Can you move data from Excel or Tally?", "Excel data can be imported after cleaning. For Tally, we check your version and which records need to move."],
    ],
    related: ["crm", "integration", "saas"],
  },

  dynamics: {
    seo: "Microsoft Dynamics 365 Services",
    h1: "Dynamics 365 that fits your sales and service teams",
    lead: "We configure and extend Microsoft Dynamics 365 for sales, customer service and operations, connected with Outlook, Teams and Power BI.",
    card: "Dynamics 365 configured and connected with your Microsoft tools.",
    overviewTitle: "A natural step for Microsoft-based offices",
    overview: [
      "If your company already works in Outlook, Excel and Teams, Dynamics 365 brings customer records and processes into the same environment.",
      "We keep customisation light, using Power Platform tools that your own team can understand later.",
    ],
    who: [
      ["Microsoft 365 users", "Your team wants customer data inside the tools it already uses."],
      ["Service departments", "Cases, response times and customer history need better control."],
      ["Companies with approvals", "Quotes, discounts or purchases need clear approval steps."],
    ],
    steps: [
      ["Discover", "We match your process with the right Dynamics apps."],
      ["Configure", "Tables, forms, views and security roles are prepared."],
      ["Extend", "Power Automate and Power Apps fill the gaps."],
      ["Go live", "Users test, learn and move over in planned groups."],
    ],
    tools: ["Dynamics 365 Sales", "Customer Service", "Power Automate", "Power Apps", "Dataverse", "Power BI"],
    faqs: [
      ["Do you sell Dynamics licences?", "No. Licences are bought from Microsoft or a reseller. We help you list the users and apps you need."],
      ["Can we start with one module?", "Yes, and we recommend it. One team succeeds first, then others follow."],
      ["Can it work with our existing ERP?", "Often, yes, through APIs or Power Platform connectors. We confirm this after checking your ERP."],
    ],
    related: ["fabric", "crm", "integration"],
  },

  servicenow: {
    seo: "ServiceNow Workflow Services",
    h1: "Requests and approvals that do not get lost",
    lead: "We configure ServiceNow for IT and internal services, so tickets, requests and approvals follow clear steps and everyone can see the status.",
    card: "IT tickets, requests and approvals in clear workflows.",
    overviewTitle: "One front door for internal requests",
    overview: [
      "In larger organisations, requests arrive by email, phone and corridor chats. Nobody knows what is pending or who is responsible.",
      "ServiceNow brings them into one portal. We design short forms, sensible routing and reports that managers can act on.",
    ],
    who: [
      ["IT departments", "Incidents, changes and assets need a consistent process."],
      ["Shared service teams", "HR, admin and facilities handle many repeat requests."],
      ["Existing customers", "Your ServiceNow setup needs new workflows or a clean-up."],
    ],
    steps: [
      ["Assess", "We review request types, volumes and approval paths."],
      ["Design", "Forms, routing, notifications and targets are agreed."],
      ["Configure", "Built and tested in a non-production instance."],
      ["Roll out", "Teams move in phases, with guides and training."],
    ],
    tools: ["ServiceNow ITSM", "Service Portal", "Flow Designer", "IntegrationHub"],
    faqs: [
      ["Is ServiceNow suitable for a small business?", "Usually not. It is built for larger organisations. For smaller teams we suggest a simpler helpdesk tool."],
      ["Do we need our own licence?", "Yes. The ServiceNow subscription is taken directly by your organisation."],
      ["Can you integrate it with other systems?", "Yes, through IntegrationHub or APIs, depending on what your subscription includes."],
    ],
    related: ["itsupport", "integration", "dynamics"],
  },

  fabric: {
    seo: "Microsoft Fabric & Power BI Services",
    h1: "Data and Power BI reports on one platform",
    lead: "We set up Microsoft Fabric to bring your data pipelines, storage and Power BI reports together, with clear access rules and definitions.",
    card: "Data pipelines, storage and Power BI together in Fabric.",
    overviewTitle: "For teams that have outgrown single reports",
    overview: [
      "Power BI often begins with a few files. Over time there are many reports, slow refreshes and different definitions of the same number.",
      "Fabric provides a shared base called OneLake. We organise your data there once, and let every report use it.",
    ],
    who: [
      ["Power BI users", "Reports are slow, repeated or hard to maintain."],
      ["Data teams", "You want pipelines, warehouse and reports in one place."],
      ["Microsoft-based companies", "You prefer to stay within the Microsoft environment."],
    ],
    steps: [
      ["Review", "We check your current reports, sources and capacity needs."],
      ["Foundation", "Workspaces, OneLake structure and permissions are set."],
      ["Build", "Pipelines and semantic models are created for priority reports."],
      ["Move", "Reports are switched one by one and compared with the old ones."],
    ],
    tools: ["Microsoft Fabric", "OneLake", "Data Factory", "Power BI", "SQL", "PySpark"],
    faqs: [
      ["Do we need Fabric if we use Power BI?", "Not always. For a few small reports, Power BI alone may be enough. Fabric helps when data volume and the number of reports grow."],
      ["How is Fabric charged?", "Microsoft charges mainly by capacity. We estimate the size you need and suggest a small start."],
      ["Can existing reports be reused?", "In many cases, yes. We review each one and rebuild only those that need it."],
    ],
    related: ["data", "dynamics", "cloud"],
  },

  // ---------- Support Services ----------
  hosting: {
    seo: "Domain, Hosting & Business Email Setup",
    h1: "Hosting, domain and email, set up properly",
    lead: "We arrange your domain, hosting, SSL and business email in your own name, then look after backups and updates so your site stays healthy.",
    card: "Domain, hosting, SSL and business email in your own name.",
    overviewTitle: "Small things that stop a business when they fail",
    overview: [
      "An expired domain or a full mailbox can cut you off from customers without warning.",
      "We keep these basics organised: accounts in your name, renewal dates noted, backups running and one person to call.",
    ],
    who: [
      ["New businesses", "You need a domain, website space and an email like name@yourcompany.com."],
      ["Slow or hacked sites", "Your present hosting is unreliable, or the site needs cleaning and moving."],
      ["Unclear ownership", "Someone else holds your domain or passwords, and you want control."],
    ],
    steps: [
      ["Check", "We see who owns what and when it expires."],
      ["Recommend", "A plan that suits your traffic and budget."],
      ["Set up or move", "Site, email and SSL are moved carefully and tested."],
      ["Look after", "Backups, updates and renewal reminders."],
    ],
    tools: ["cPanel", "Cloudflare", "Google Workspace", "Microsoft 365", "WordPress", "Let's Encrypt"],
    faqs: [
      ["Will my emails be lost when moving?", "We copy the existing mailboxes before switching and check them with you. Keep your old service active until this is confirmed."],
      ["In whose name is the domain?", "Yours. We never register a customer's domain in our own name."],
      ["What happens at renewal?", "We remind you before the date. Domain and hosting charges are paid by you as per the provider's price."],
    ],
    related: ["web", "server", "itsupport"],
  },

  server: {
    seo: "Server Setup & Monitoring Support",
    h1: "Servers that are watched, updated and backed up",
    lead: "We set up, secure and monitor Linux and Windows servers, fix problems and test backups, so your team can keep working.",
    card: "Setup, security, monitoring and backups for your servers.",
    overviewTitle: "Most failures give a warning first",
    overview: [
      "Disks fill up slowly, updates get skipped and backups stop without anyone noticing. Then one day the server is down.",
      "Regular checks catch these signs early. We also write down the setup, so you do not depend on one person's memory.",
    ],
    who: [
      ["Software companies", "You run applications but do not have a full-time server admin."],
      ["Offices with local servers", "File, accounting or attendance servers need care."],
      ["After an incident", "A crash or attack showed that the basics need fixing."],
    ],
    steps: [
      ["Health check", "Security, storage, updates and backups are reviewed."],
      ["Fix", "Urgent risks are handled first."],
      ["Monitor", "Alerts are set for space, load and downtime."],
      ["Maintain", "Planned updates and backup restore tests."],
    ],
    tools: ["Ubuntu", "Windows Server", "Nginx", "Apache", "Zabbix", "Grafana"],
    faqs: [
      ["What are your support hours?", "Our working hours are Monday to Saturday, 10 AM to 7 PM. If you need cover outside these hours, tell us and we will discuss what is possible."],
      ["Do you need full access?", "We ask only for the access required, through named accounts that you can remove."],
      ["Can you guarantee no downtime?", "No one can. We reduce the risk and prepare a recovery plan for when something does fail."],
    ],
    related: ["cloud", "devops", "hosting"],
  },

  devsupport: {
    seo: "Website & App Maintenance Support",
    h1: "Help for the website or app you already have",
    lead: "Bugs, updates, small changes and new features for existing projects, even if the original developer is no longer available.",
    card: "Fixes, updates and new features for existing sites and apps.",
    overviewTitle: "Your developer left. Your business did not.",
    overview: [
      "Many owners are stuck with a working but ageing website that nobody wants to touch. A full rebuild is not always needed.",
      "We read the existing code, tell you its condition honestly and take care of it from there.",
    ],
    who: [
      ["No developer available", "Your freelancer or agency has stopped responding."],
      ["Small regular changes", "You need monthly updates but not a full-time developer."],
      ["Outdated projects", "Old plugins or libraries are causing errors and security risk."],
    ],
    steps: [
      ["Access & backup", "We take a safe copy before touching anything."],
      ["Review", "You get a simple list: urgent, important and optional."],
      ["Fix", "Changes are tested on a copy, then moved to the live site."],
      ["Continue", "Choose one-time work or a monthly maintenance plan."],
    ],
    tools: ["WordPress", "PHP / Laravel", "React", "Node.js", "Flutter", "Git"],
    faqs: [
      ["Can you work on code written by others?", "Yes, in most cases. We review it first and tell you if repair would cost more than rebuilding."],
      ["I don't have the passwords. What can I do?", "We guide you through recovering access from the hosting or domain provider, using your ownership documents."],
      ["How is the work charged?", "Small jobs are quoted one by one. Regular work can be covered by a monthly plan with an agreed number of hours."],
    ],
    related: ["qa", "perf", "web"],
  },

  staff: {
    seo: "Hire Dedicated Developers & Designers",
    h1: "Add skilled people to your team, month by month",
    lead: "Hire a developer, designer or marketer who works as part of your team, with your tools and priorities, without a long hiring process.",
    card: "A developer, designer or marketer for your team, monthly.",
    overviewTitle: "Extra hands, without permanent hiring",
    overview: [
      "Sometimes there is too much work for your team but not enough for a permanent employee. Or you need a skill only for a few months.",
      "You meet the person first, decide the working hours and tools, and direct the daily work. We take care of the rest.",
    ],
    who: [
      ["Software companies", "A deadline is near and your team is full."],
      ["Startups", "You need a developer before you are ready to hire one permanently."],
      ["Marketing teams", "Regular design or content work needs steady hands."],
    ],
    steps: [
      ["Share the role", "Skills, hours, tools and expected duration."],
      ["Meet", "You talk to the suggested person and decide."],
      ["Start", "Access, tasks and reporting are set up."],
      ["Review", "Regular feedback, with changes to the team when needed."],
    ],
    tools: ["Jira", "Trello", "GitHub", "Slack", "Google Meet", "Figma"],
    faqs: [
      ["What is the minimum period?", "Engagements are normally monthly. The notice period and terms are written in the agreement."],
      ["What if the person is not the right fit?", "Tell us early. We discuss the problem and arrange a replacement where needed, as per the agreement."],
      ["Who owns the work?", "You do, as per the agreement. We also sign an NDA on request."],
    ],
    related: ["devsupport", "fulfil", "bespoke"],
  },

  fulfil: {
    seo: "White-Label Digital Services for Agencies",
    h1: "You keep the client. We do the work.",
    lead: "White-label websites, apps, SEO, ads and social media for agencies that want to offer more services without hiring a bigger team.",
    card: "White-label websites, SEO, ads and content for agencies.",
    overviewTitle: "A quiet team behind your agency",
    overview: [
      "Clients ask for everything: website, ads, reels and an app. Saying no sends them to another agency, and hiring for every skill is costly.",
      "We work in the background under your name. You set the price and own the relationship.",
    ],
    who: [
      ["Marketing agencies", "You sell marketing but need development, or the other way round."],
      ["Freelancers", "You have more projects than time."],
      ["Consultants & printers", "Your customers ask for digital services you do not offer yet."],
    ],
    steps: [
      ["Agree the rules", "NDA, communication, rates and turnaround."],
      ["Send a brief", "We confirm scope, cost and date before starting."],
      ["We deliver", "You check the work and ask for corrections."],
      ["You present", "Files and reports carry your branding."],
    ],
    tools: ["WordPress", "Shopify", "Google Ads", "Meta Ads", "Canva", "Trello"],
    faqs: [
      ["Will you contact my client?", "No. We never contact your clients directly unless you ask us to join a call as part of your team."],
      ["Can I try one project first?", "Yes. A small first project is the best way to see how we work."],
      ["Do you offer partner pricing?", "Rates depend on the type and volume of work. Tell us what you usually need, and we will share a rate list."],
    ],
    related: ["staff", "web", "smm"],
  },

  itsupport: {
    seo: "IT Support for Offices",
    h1: "Everyday IT help for your office",
    lead: "Computers, email, printers, Wi-Fi and software problems handled by people who explain things in simple words and fix the cause.",
    card: "Help with computers, email, Wi-Fi and office software.",
    overviewTitle: "Because one stuck computer stops the whole counter",
    overview: [
      "Small offices rarely need a full-time IT person, but they do need someone to call. Until then, staff lose hours trying to fix things themselves.",
      "We solve daily problems remotely, keep a list of your devices and accounts, and help prevent repeat issues.",
    ],
    who: [
      ["Small offices", "You have a few computers and nobody responsible for them."],
      ["Clinics, schools & shops", "Billing, internet and printers must work during open hours."],
      ["Growing teams", "New staff need laptops, email and proper access on the first day."],
    ],
    steps: [
      ["List", "We note your devices, software and accounts."],
      ["Secure the basics", "Updates, antivirus, passwords and backups."],
      ["Support", "Staff contact us, and we connect remotely to help."],
      ["Review", "Repeated problems are studied and removed."],
    ],
    tools: ["Microsoft 365", "Google Workspace", "AnyDesk", "Windows", "Microsoft Defender"],
    faqs: [
      ["Do you visit the office?", "Most problems are solved remotely. If you need on-site visits, mention your city in the enquiry and we will tell you what is possible."],
      ["Do you provide software licences?", "We help you buy genuine licences in your company's name. We do not install pirated software."],
      ["Is remote access safe?", "You approve each session and can watch the screen. It ends when the work is done."],
    ],
    related: ["hosting", "server", "servicenow"],
  },

  devops: {
    seo: "DevOps & CI/CD Services",
    h1: "Release updates often, without holding your breath",
    lead: "We automate building, testing and deployment, so your team can release changes safely and return to the previous version if something goes wrong.",
    card: "Automated builds, tests and safer releases for software teams.",
    overviewTitle: "Release day should be boring",
    overview: [
      "If updates are copied by hand at midnight, every release is a risk. One missed file can stop the application.",
      "We turn those steps into a repeatable pipeline, with a separate place for testing and a quick way back.",
    ],
    who: [
      ["Product teams", "You release regularly and want fewer mistakes."],
      ["Growing startups", "The first setup worked for one developer, but not for five."],
      ["Older applications", "Nobody is sure how to set up the server again."],
    ],
    steps: [
      ["Study", "We look at your code, servers and release process."],
      ["Automate", "Build, test and deploy steps are put into a pipeline."],
      ["Separate", "Staging and production environments are created."],
      ["Observe", "Logs and alerts show problems soon after a release."],
    ],
    tools: ["GitHub Actions", "GitLab CI", "Docker", "Kubernetes", "Terraform", "Grafana"],
    faqs: [
      ["Do we need Kubernetes?", "Most small products do not. We prefer simple setups that your team can manage, and add complexity only when needed."],
      ["Will our current site stop during the change?", "We build the new pipeline alongside the old process and switch after testing."],
      ["Can your team teach ours?", "Yes. We document the setup and walk your developers through it."],
    ],
    related: ["cloud", "server", "qa"],
  },

  qa: {
    seo: "Software Testing & QA Services",
    h1: "Find the problems before your customers do",
    lead: "We test websites, apps and software on real devices and browsers, and send clear bug reports your developers can act on.",
    card: "Manual and automated testing with clear bug reports.",
    overviewTitle: "A fresh pair of eyes on your product",
    overview: [
      "Developers know how the software should be used. Customers do everything else: wrong inputs, slow internet, old phones.",
      "We test like those customers, and check the important paths, such as payment and login, before every release.",
    ],
    who: [
      ["Before a launch", "You want an independent check of a new site or app."],
      ["Frequent updates", "Every change seems to break something that worked earlier."],
      ["Busy events", "A sale or admission season will bring more users than usual."],
    ],
    steps: [
      ["Plan", "We list what matters most and which devices to cover."],
      ["Test", "Functions, screens, speed and unusual cases are checked."],
      ["Report", "Each bug comes with steps, screenshots and priority."],
      ["Retest", "Fixes are verified, and repeated checks can be automated."],
    ],
    tools: ["Playwright", "Selenium", "Appium", "Postman", "JMeter", "BrowserStack"],
    faqs: [
      ["Can you test software you did not build?", "Yes. An outside view is often more useful. We need access to a test version and a short walkthrough."],
      ["Will testing remove every bug?", "No testing can promise that. It lowers the risk by finding the important problems first."],
      ["Do we need automated testing?", "It helps when the same checks are repeated often. For a small one-time project, manual testing is usually enough."],
    ],
    related: ["devsupport", "devops", "app"],
  },

  // ---------- Digital Marketing ----------
  orm: {
    seo: "Online Reputation Management",
    h1: "Let your good work show in your reviews",
    lead: "We help you collect genuine reviews, reply well to every customer and handle criticism calmly on Google and social media.",
    card: "Genuine reviews, polite replies and calm handling of criticism.",
    overviewTitle: "Happy customers rarely write unless you ask",
    overview: [
      "Unhappy people post quickly, while satisfied ones simply leave. So a good business can look average online.",
      "We build a simple, honest habit of asking real customers and replying to everyone. We never post fake reviews or hide genuine ones.",
    ],
    who: [
      ["Clinics & hospitals", "Patients read reviews carefully before choosing a doctor."],
      ["Hotels & restaurants", "Ratings strongly influence where people book or eat."],
      ["Any local business", "You have good customers but very few reviews."],
    ],
    steps: [
      ["Check", "We review your present ratings, comments and mentions."],
      ["Set the habit", "A review link, QR code and polite message for your staff."],
      ["Respond", "Replies are prepared in your tone, usually with your approval."],
      ["Learn", "Repeated complaints are reported to you, so they can be fixed."],
    ],
    tools: ["Google Business Profile", "Facebook", "Instagram", "Google Alerts"],
    faqs: [
      ["Can you delete negative reviews?", "No. Only the platform can remove a review, and only if it breaks the rules. We report such cases and help you answer the rest."],
      ["Can we give a discount for a good review?", "Google does not allow reviews in exchange for rewards. Ask every customer politely instead."],
      ["What should I do about a fake review?", "Do not argue. Reply briefly, report it with facts and keep collecting genuine reviews. We can guide you through each step."],
    ],
    related: ["seo", "smm", "web"],
  },

  perf: {
    seo: "Website Speed & Conversion Optimization",
    h1: "A faster website that gets more from every visitor",
    lead: "We find what slows your website and what stops people from contacting you, then fix it step by step and compare before and after.",
    card: "Faster pages and smoother journeys for more enquiries.",
    overviewTitle: "Before buying more traffic, fix the leak",
    overview: [
      "If visitors leave because pages load slowly or the form is confusing, spending more on ads only brings more people who leave.",
      "We measure real speed and behaviour, correct the biggest problems first and show you the difference.",
    ],
    who: [
      ["Slow websites", "Pages take too long to open on a normal mobile connection."],
      ["Advertisers", "You pay for clicks, but few people fill the form."],
      ["Online stores", "Many visitors add products and leave before paying."],
    ],
    steps: [
      ["Measure", "Speed, Core Web Vitals and visitor steps are recorded."],
      ["Prioritise", "You get a list ordered by effect and effort."],
      ["Fix & test", "Images, code, forms and pages are improved."],
      ["Compare", "New figures are checked against the first ones."],
    ],
    tools: ["PageSpeed Insights", "Lighthouse", "Google Analytics 4", "Microsoft Clarity", "Cloudflare"],
    faqs: [
      ["Will my site score 100?", "Not necessarily, and it is not the real goal. We aim for pages that feel quick to your customers."],
      ["Do I need a new website?", "Often not. Many sites improve with better images, caching and fewer plugins. We tell you if a rebuild makes more sense."],
      ["Does speed help SEO?", "Page experience is one of many things Google considers. Useful content and relevance still matter more."],
    ],
    related: ["web", "seo", "ads"],
  },

  inf: {
    seo: "Influencer Marketing for Local Brands",
    h1: "Be recommended by people your customers follow",
    lead: "We find suitable local creators, agree the terms, manage the content and report the results, so collaborations stay simple and transparent.",
    card: "Local creators selected, managed and measured for you.",
    overviewTitle: "The right creator matters more than the biggest one",
    overview: [
      "A food page followed by people in your city can help a café more than a national celebrity. What counts is who follows, not only how many.",
      "We check the audience, comments and past work before suggesting anyone, and put the terms in writing.",
    ],
    who: [
      ["Cafés & restaurants", "Visits and honest food reels from city creators."],
      ["Fashion & beauty", "Try-ons, tutorials and festive looks with your products."],
      ["New launches", "A store opening, event or product needs quick local attention."],
    ],
    steps: [
      ["Goal & budget", "Visits, orders, content or awareness."],
      ["Shortlist", "You choose from creators whose audience fits."],
      ["Create", "Brief, dates, approvals and usage rights are managed."],
      ["Report", "Reach, clicks, codes used and lessons for next time."],
    ],
    tools: ["Instagram", "YouTube", "Meta Business Suite", "Google Sheets"],
    faqs: [
      ["What do influencers charge?", "It varies widely with audience, content type and usage rights. Some local creators accept a product or meal in exchange. We share options within your budget."],
      ["How do you spot fake followers?", "We look at comments, engagement pattern and audience location. No check is perfect, but it filters out most poor choices."],
      ["Must paid posts be labelled?", "Yes. Advertising guidelines in India require paid or gifted promotions to be disclosed, and we include this in every brief."],
    ],
    related: ["smm", "video", "ads"],
  },

  video: {
    seo: "Product Photography & Video Production",
    h1: "Photos and videos that make people stop and look",
    lead: "Product photos, reels, brand films and AI videos, planned, shot and edited for your website, marketplaces, ads and social media.",
    card: "Product photos, reels and brand videos, shot and edited.",
    overviewTitle: "Customers cannot touch it, so show it well",
    overview: [
      "Online, your photo is your product. Dark or blurred pictures make even good quality look cheap.",
      "We plan each shoot around where the images will be used, so one day of work gives you content for many places.",
    ],
    who: [
      ["Online sellers", "White-background and lifestyle photos for listings."],
      ["Food & hospitality", "Dishes, interiors and short reels that create appetite."],
      ["Manufacturers & services", "Factory, process and explainer videos for buyers."],
    ],
    steps: [
      ["Plan", "Products, angles, style and final uses are listed."],
      ["Shoot", "At your place or a studio, as the work needs."],
      ["Edit", "Colour, retouching, captions and music."],
      ["Deliver", "Files in the right sizes for each platform."],
    ],
    tools: ["Adobe Premiere Pro", "Adobe Lightroom", "Photoshop", "After Effects", "CapCut", "AI video tools"],
    faqs: [
      ["Do you travel for shoots?", "Tell us your city in the enquiry form. We will confirm availability and any travel cost before booking."],
      ["Can I use the photos everywhere?", "Yes, for your business, as written in the agreement. Rights for models and music are checked separately."],
      ["Are AI videos as good as a real shoot?", "They are useful for concepts, backgrounds and quick ads. For showing the actual product, a real shoot is more honest and usually better."],
    ],
    related: ["ecom", "market", "smm"],
  },
};

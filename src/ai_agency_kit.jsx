import { useState, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const MOCKUPS = [
  { id:1,  name:"SaaS Analytics Dashboard",    industry:"Software",      icon:"📊", accent:"#6366f1", tags:["B2B","Data"],       desc:"Real-time metrics, charts, user management panels" },
  { id:2,  name:"E-Commerce Storefront",       industry:"Retail",        icon:"🛍️", accent:"#ec4899", tags:["B2C","Sales"],      desc:"Product catalog, cart, checkout & review system" },
  { id:3,  name:"Healthcare Patient Portal",   industry:"Healthcare",    icon:"🏥", accent:"#10b981", tags:["HIPAA","Patients"], desc:"Appointments, medical records, telemedicine booking" },
  { id:4,  name:"FinTech Mobile App",          industry:"Finance",       icon:"💳", accent:"#f59e0b", tags:["Banking","Mobile"], desc:"Transfers, budgeting, investment tracking screens" },
  { id:5,  name:"Real Estate Listings",        industry:"Real Estate",   icon:"🏠", accent:"#ef4444", tags:["MLS","Leads"],      desc:"Property search, virtual tours, lead capture forms" },
  { id:6,  name:"EdTech Learning Platform",    industry:"Education",     icon:"🎓", accent:"#8b5cf6", tags:["LMS","Courses"],    desc:"Video lessons, quizzes, progress dashboard" },
  { id:7,  name:"Restaurant Ordering System",  industry:"Food & Bev",    icon:"🍽️", accent:"#f97316", tags:["POS","Delivery"],  desc:"Menu builder, online ordering, reservations" },
  { id:8,  name:"Travel Booking Portal",       industry:"Travel",        icon:"✈️", accent:"#0ea5e9", tags:["Booking","Maps"],  desc:"Flights, hotels, package builder, reviews" },
  { id:9,  name:"Fitness Coaching App",        industry:"Wellness",      icon:"💪", accent:"#84cc16", tags:["Health","Track"],  desc:"Workout plans, nutrition logging, progress photos" },
  { id:10, name:"Legal Services Hub",          industry:"Legal",         icon:"⚖️", accent:"#94a3b8", tags:["Docs","Cases"],    desc:"Case management, document generation, billing" },
  { id:11, name:"Marketing Agency Site",       industry:"Marketing",     icon:"📣", accent:"#e879f9", tags:["Agency","Work"],   desc:"Portfolio, case studies, service packages" },
  { id:12, name:"Construction Management",     industry:"Construction",  icon:"🏗️", accent:"#d97706", tags:["Jobs","Crew"],    desc:"Job tracking, estimates, crew scheduling" },
  { id:13, name:"Non-Profit Donation Portal",  industry:"Non-Profit",    icon:"❤️", accent:"#dc2626", tags:["Donors","Impact"], desc:"Campaigns, donor CRM, impact story pages" },
  { id:14, name:"Automotive Dealership",       industry:"Automotive",    icon:"🚗", accent:"#64748b", tags:["Inventory","Fin"], desc:"Vehicle listings, financing calc, service center" },
  { id:15, name:"Fashion E-Commerce",          industry:"Fashion",       icon:"👗", accent:"#f43f5e", tags:["Look","Style"],    desc:"Collections, lookbook, virtual try-on flow" },
  { id:16, name:"Logistics Dashboard",         industry:"Logistics",     icon:"📦", accent:"#0d9488", tags:["Fleet","Track"],   desc:"Shipment tracking, route optimization, invoicing" },
  { id:17, name:"HR & Recruitment Platform",   industry:"HR / Talent",   icon:"👥", accent:"#7c3aed", tags:["ATS","HR"],        desc:"Job postings, applicant tracking, onboarding flow" },
  { id:18, name:"Event Management Suite",      industry:"Events",        icon:"🎪", accent:"#eab308", tags:["Tickets","Agenda"],"desc":"Ticketing, speaker portal, agenda builder" },
  { id:19, name:"Photography Portfolio",       industry:"Creative",      icon:"📸", accent:"#3b82f6", tags:["Gallery","Book"],  desc:"Gallery, client proofing, session booking" },
  { id:20, name:"Insurance Quote Portal",      industry:"Insurance",     icon:"🛡️", accent:"#059669", tags:["Quotes","Claims"], desc:"Quote calculator, policy management, claims" },
];

const LANDING_PAGES = [
  { id:1,  name:"AI Agency Hero",           purpose:"Brand awareness & top-of-funnel lead gen",     cta:"Capture email / book call",    sections:["Headline + video bg","3 value props","Client logo wall","Bold CTA strip"] },
  { id:2,  name:"Services & Pricing",       purpose:"Convert warm leads browsing options",           cta:"Book a strategy call",         sections:["Pain-point opener","3-tier pricing table","Feature matrix","FAQ accordion"] },
  { id:3,  name:"Case Study Page",          purpose:"Build trust through proof",                     cta:"Request a similar result",     sections:["Results dashboard","Client story narrative","Before/after metrics","Video testimonial"] },
  { id:4,  name:"Lead Magnet Download",     purpose:"Top-of-funnel email capture",                   cta:"Download free guide",          sections:["Compelling headline","What's inside preview","Minimal email form","Social proof strip"] },
  { id:5,  name:"Webinar Registration",     purpose:"Fill live or evergreen event seats",            cta:"Reserve my seat",              sections:["Event details + timer","Speaker bio","Agenda bullets","What you'll learn"] },
  { id:6,  name:"Free Trial Sign-Up",       purpose:"SaaS or tool activation",                       cta:"Start free — no card needed",  sections:["Hero benefit statement","Feature highlights grid","Risk reversal","Signup form"] },
  { id:7,  name:"Product Demo Request",     purpose:"Generate sales-qualified leads",                cta:"Schedule my demo",             sections:["Demo preview screenshot","5 key benefits","Short form","Privacy assurance"] },
  { id:8,  name:"Newsletter Landing",       purpose:"Grow owned audience long-term",                 cta:"Subscribe free",               sections:["Value proposition","Sample issue preview","Subscribe form","Subscriber count proof"] },
  { id:9,  name:"Partner / Affiliate",      purpose:"Recruit channel and referral partners",         cta:"Apply to partner program",     sections:["Commission structure","What we provide","Current partner logos","Application form"] },
  { id:10, name:"Thank You / Upsell",       purpose:"Post-conversion retention and upsell",          cta:"Add to my order / upgrade",    sections:["Confirmation notice","Next steps checklist","Upsell offer card","Social share CTA"] },
  { id:11, name:"Consultation Booking",     purpose:"Close high-intent inbound prospects",           cta:"Book my free consultation",    sections:["Outcome statement","Advisor bio + credentials","Embedded calendar","Prep instructions"] },
];

const BLOG_POSTS = [
  { id:1,  title:"10 Ways AI Agents Are Replacing Manual Sales Tasks in 2025",        cat:"Sales AI",   words:1800, kw:["AI sales agents","SDR automation"],        outline:["Old manual process","10 tasks AI now handles","Implementation path","ROI calc"] },
  { id:2,  title:"How to Build an AI Outbound Call Agent (No-Code Guide)",            cat:"Tutorials",  words:2200, kw:["AI call agent","voice automation"],         outline:["What is a call agent","Platform comparison","Step-by-step setup","Scripts"] },
  { id:3,  title:"The Complete AI Agency Business Model Breakdown",                   cat:"Business",   words:2500, kw:["AI agency model","pricing","scaling"],      outline:["Service tiers","Pricing strategy","Client onboarding","Team scaling"] },
  { id:4,  title:"Why Every SMB Needs an AI Employee by 2026",                       cat:"Trends",     words:1600, kw:["AI employees","SMB automation"],            outline:["Market forces","Cost comparison","Top use cases","Getting started"] },
  { id:5,  title:"AI vs Human Customer Service: What the Data Actually Shows",        cat:"Research",   words:2000, kw:["AI customer service","CSAT data"],          outline:["Study overview","Key findings","Best hybrid models","Implementation"] },
  { id:6,  title:"5 AI Agency Niches Exploding Right Now",                           cat:"Strategy",   words:1400, kw:["AI niche","agency opportunity"],            outline:["Healthcare","Legal","Real estate","E-commerce","Construction"] },
  { id:7,  title:"How to Price Your AI Services (With Real Numbers)",                 cat:"Business",   words:1900, kw:["AI pricing","consulting rates"],            outline:["Pricing models","Market rates","Packaging","Sample proposals"] },
  { id:8,  title:"The 30-Day AI Agency Launch Checklist",                            cat:"Tutorials",  words:2100, kw:["launch checklist","AI agency start"],       outline:["Week 1 setup","Week 2 systems","Week 3 outreach","Week 4 close"] },
  { id:9,  title:"Cold Email + AI: The Sequence That Books 3× More Demos",           cat:"Sales AI",   words:1700, kw:["cold email AI","personalization"],          outline:["The problem","AI personalization tactics","5-touch sequence","Templates"] },
  { id:10, title:"Building Recurring Revenue With AI Retainers",                     cat:"Business",   words:1800, kw:["retainer model","recurring revenue"],       outline:["Why retainers beat projects","Retainer types","Contract","Churn prevention"] },
  { id:11, title:"ChatGPT vs Claude vs Gemini: Which Powers Better Agency Work?",    cat:"Reviews",    words:2300, kw:["AI model comparison","agency tools"],       outline:["Test methodology","Writing tasks","Code tasks","Client work","Verdict"] },
  { id:12, title:"How to Automate Your Entire Client Onboarding With AI",            cat:"Tutorials",  words:1900, kw:["onboarding automation","client AI"],        outline:["Current state","AI touchpoints","Workflow diagram","Tools list"] },
  { id:13, title:"The AI Agency Tech Stack for Under $500/Month",                    cat:"Tools",      words:1500, kw:["AI tools budget","tech stack"],             outline:["Core tools","Automation layer","Client tools","Total cost"] },
  { id:14, title:"Real Talk: What AI Agencies Make in Year One",                     cat:"Business",   words:2000, kw:["AI agency income","first year revenue"],    outline:["Survey data","Revenue ranges","Top earner traits","Projections"] },
  { id:15, title:"How to Land Your First 5 AI Clients Without Paid Ads",            cat:"Sales AI",   words:1700, kw:["first clients","organic outreach"],          outline:["LinkedIn strategy","Cold outreach","Referral system","Content play"] },
  { id:16, title:"AI Proposal Template That Closed $240K in 90 Days",               cat:"Templates",  words:1600, kw:["proposal template","AI agency sales"],      outline:["Proposal structure","Section walkthrough","Pricing presentation","PDF"] },
  { id:17, title:"5 AI Automations Every E-Commerce Brand Should Run Today",         cat:"Industry",   words:1800, kw:["e-commerce AI","Shopify automation"],       outline:["Cart recovery","Product descriptions","Support bot","Reviews","Ad copy"] },
  { id:18, title:"The Legal Side of Running an AI Agency",                           cat:"Business",   words:1400, kw:["AI contracts","agency liability"],          outline:["IP ownership","Data privacy","Contract clauses","Insurance types"] },
  { id:19, title:"How We Cut Client Reporting Time by 80% Using AI",                cat:"Case Study", words:1600, kw:["reporting automation","AI dashboard"],      outline:["The problem","Solution built","Time saved","Client reaction"] },
  { id:20, title:"AI Voice Agents: The 2025 Buyer's Guide",                         cat:"Reviews",    words:2400, kw:["voice AI platforms","call agent compare"],  outline:["Market overview","Top platforms","Feature matrix","Pricing","Pick"] },
  { id:21, title:"Why Your Competitors Are Already Using AI (And You're Not)",       cat:"Trends",     words:1500, kw:["competitive AI adoption","FOMO"],           outline:["Adoption stats","Competitive gaps","Quick wins","90-day plan"] },
  { id:22, title:"AI Content Factory: Produce 30 Assets Per Day",                   cat:"Tutorials",  words:2000, kw:["AI content scale","content factory"],       outline:["System overview","Prompt library","Workflow","QA process"] },
  { id:23, title:"The Psychology of Selling AI: What Actually Works",               cat:"Sales AI",   words:1700, kw:["selling AI services","objection handling"], outline:["Common fears","Objection scripts","Demo best practices","Closing"] },
  { id:24, title:"Building a White-Label AI Agency (The Quiet Money Model)",         cat:"Business",   words:1900, kw:["white label AI","agency partnership"],      outline:["What is white-label","Partner structures","Finding agencies","Revenue share"] },
  { id:25, title:"From $0 to $50K MRR: A Real AI Agency Timeline",                  cat:"Case Study", words:2500, kw:["AI agency growth","MRR milestone"],         outline:["Month 1-3","Month 4-6","Month 7-9","Month 10-12","Key lessons"] },
];

const EMAIL_SEQS = [
  { id:1, name:"Welcome & Onboarding", goal:"Activate new leads into booked calls", color:"#f97316",
    emails:[
      { n:1, delay:"Immediate", subject:"You just made a smart move, [Name]",        goal:"Warm welcome + set expectations",      hook:"Welcome to the AI revolution. Here's what happens next..." },
      { n:2, delay:"Day 2",     subject:"The #1 AI mistake businesses make (avoid this)", goal:"Education + authority building",      hook:"Most companies implement AI completely backward. Here's why..." },
      { n:3, delay:"Day 4",     subject:"Case study: $80K added in 60 days",          goal:"Social proof + desire",                hook:"I want to share what happened with a client in your industry..." },
      { n:4, delay:"Day 6",     subject:"What's included in your free AI audit",      goal:"Offer reveal + CTA",                   hook:"Here's exactly what we cover in your 45-minute session..." },
      { n:5, delay:"Day 9",     subject:"Last chance to claim your audit this month", goal:"Urgency + final CTA",                  hook:"I only have 3 spots left before the end of the month..." },
    ]
  },
  { id:2, name:"Sales Nurture Sequence", goal:"Move prospects from curious to committed", color:"#a855f7",
    emails:[
      { n:1, delay:"Day 1",  subject:"Are you still manually doing [Task]?",           goal:"Pain agitation opener",        hook:"Quick question — how many hours does your team lose each week to..." },
      { n:2, delay:"Day 3",  subject:"We automated this in 48 hours (here's how)",    goal:"Speed + proof demonstration",  hook:"A client came to us with exactly your problem. Within 48 hours..." },
      { n:3, delay:"Day 5",  subject:"The real cost of waiting on AI",                goal:"FOMO + urgency builder",       hook:"Every week you delay AI adoption costs approximately..." },
      { n:4, delay:"Day 8",  subject:"Behind the scenes: our full AI stack",          goal:"Transparency + trust",         hook:"People always ask what tools we actually use internally..." },
      { n:5, delay:"Day 11", subject:"[Name], is this still relevant for you?",       goal:"Re-engagement check-in",       hook:"I want to make sure I'm only sending you things that matter..." },
      { n:6, delay:"Day 14", subject:"3 things you can automate this week (free)",    goal:"Pure value delivery",          hook:"No strings attached. Here are three automations you can run today..." },
      { n:7, delay:"Day 18", subject:"Ready to talk? Here's my calendar",             goal:"Direct booking CTA",           hook:"I'll keep this short. If you're ready to explore what AI can do for..." },
    ]
  },
  { id:3, name:"Re-Engagement Campaign", goal:"Win back cold or inactive prospects", color:"#14b8a6",
    emails:[
      { n:1, delay:"Day 1",  subject:"Did we lose you, [Name]?",                      goal:"Soft, non-pushy re-open",      hook:"It's been a while. I'm not sure if timing just wasn't right or..." },
      { n:2, delay:"Day 4",  subject:"A lot has changed since we last talked",        goal:"Update + deliver fresh value", hook:"Since we connected, our clients have hit some new milestones worth sharing..." },
      { n:3, delay:"Day 8",  subject:"One last thing before I let you go",            goal:"Break-up email — drives reply",hook:"I don't want to keep sending emails you don't want. So I'll make this..." },
      { n:4, delay:"Day 12", subject:"Okay, I lied — one more thing 😄",              goal:"Humor + surprise final offer", hook:"I said that was my last email. I lied. But only because I just..." },
    ]
  },
];

const NAV = [
  { id:"overview", label:"Overview" },
  { id:"mockups",  label:"20 Mockups" },
  { id:"pages",    label:"11 Landing Pages" },
  { id:"blog",     label:"25 Blog Posts" },
  { id:"email",    label:"3 Email Sequences" },
  { id:"agent",    label:"⚡ AI Call Agent" },
];

const CAT_COLORS = {
  "Sales AI":"#f97316","Tutorials":"#6366f1","Business":"#14b8a6","Trends":"#ec4899",
  "Research":"#f59e0b","Strategy":"#a855f7","Reviews":"#3b82f6","Tools":"#84cc16",
  "Templates":"#e879f9","Industry":"#0ea5e9","Case Study":"#22c55e",
};

// ─── STYLES ──────────────────────────────────────────────────────────────────

const BG   = '#0b0b0b';
const SURF = '#111111';
const CARD = '#161616';
const BDR  = '#222222';
const ACC  = '#f97316';
const TXT  = '#f0f0e8';
const MUT  = '#555555';
const DIM  = '#2a2a2a';

const card = { background:CARD, border:`1px solid ${BDR}`, borderRadius:12, padding:'20px 24px' };
const btn  = (active, color=ACC) => ({
  padding:'7px 16px', borderRadius:7, border:'none', cursor:'pointer', fontSize:13, fontWeight:600,
  background: active ? color : 'transparent',
  color: active ? '#fff' : MUT,
  transition:'all .15s',
});

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Tag({ children, color }) {
  return <span style={{ background:color+'1a', color, border:`1px solid ${color}33`, borderRadius:4, padding:'2px 7px', fontSize:11, fontWeight:700, letterSpacing:'.05em', textTransform:'uppercase' }}>{children}</span>;
}

function Pill({ children, color="#555" }) {
  return <span style={{ background:color+'22', color, borderRadius:20, padding:'2px 10px', fontSize:11, fontWeight:600 }}>{children}</span>;
}

function StatCard({ value, label, color=ACC, sub }) {
  return (
    <div style={{...card, textAlign:'center'}}>
      <div style={{ fontSize:42, fontWeight:800, color, letterSpacing:'-0.03em', lineHeight:1 }}>{value}</div>
      <div style={{ color:TXT, fontSize:13, fontWeight:600, marginTop:6 }}>{label}</div>
      {sub && <div style={{ color:MUT, fontSize:11, marginTop:3 }}>{sub}</div>}
    </div>
  );
}

// ─── OVERVIEW ────────────────────────────────────────────────────────────────

function Overview({ setTab }) {
  const stats = [
    { value:"20", label:"Client Mockups", color:ACC,       sub:"20 industries covered", tab:"mockups" },
    { value:"11", label:"Landing Pages",  color:"#6366f1", sub:"Full conversion flows",  tab:"pages"   },
    { value:"25", label:"Blog Posts",     color:"#14b8a6", sub:"SEO-ready outlines",     tab:"blog"    },
    { value:"3",  label:"Email Sequences",color:"#a855f7", sub:"16 emails total",        tab:"email"   },
    { value:"AI", label:"Call Agent",     color:"#ec4899", sub:"Live script generator",  tab:"agent"   },
  ];
  const checkItems = [
    "20 client mockup templates across every major industry",
    "11 high-converting landing page blueprints",
    "25 blog posts with full SEO outlines & keyword targets",
    "3 email sequences (Welcome, Nurture, Re-engagement)",
    "AI-powered outbound call script generator",
    "Everything you need to sign, serve, and scale clients",
  ];
  return (
    <div>
      <div style={{ marginBottom:40 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
          <div style={{ background:ACC, borderRadius:8, padding:'6px 14px', fontSize:11, fontWeight:700, color:'#000', letterSpacing:'.08em' }}>LAUNCH KIT</div>
          <div style={{ color:MUT, fontSize:13 }}>Everything you need to start closing AI clients today</div>
        </div>
        <h1 style={{ fontSize:52, fontWeight:900, color:TXT, margin:0, letterSpacing:'-0.04em', lineHeight:1.05 }}>
          Your AI Agency.<br/><span style={{ color:ACC }}>Fully Loaded.</span>
        </h1>
        <p style={{ color:MUT, fontSize:16, marginTop:16, maxWidth:560, lineHeight:1.7 }}>
          Five fully built revenue systems in one dashboard — mockups, pages, content, email flows, and a live AI call agent. Skip the setup. Start closing.
        </p>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:12, marginBottom:40 }}>
        {stats.map(s => (
          <div key={s.label} onClick={() => setTab(s.tab)} style={{ cursor:'pointer' }}>
            <StatCard {...s} />
          </div>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>
        <div style={{...card}}>
          <div style={{ color:ACC, fontSize:12, fontWeight:700, letterSpacing:'.08em', marginBottom:14 }}>WHAT'S INSIDE</div>
          {checkItems.map((item,i) => (
            <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, marginBottom:10 }}>
              <div style={{ color:ACC, fontSize:16, marginTop:1, flexShrink:0 }}>✓</div>
              <div style={{ color:TXT, fontSize:14, lineHeight:1.5 }}>{item}</div>
            </div>
          ))}
        </div>
        <div style={{...card}}>
          <div style={{ color:ACC, fontSize:12, fontWeight:700, letterSpacing:'.08em', marginBottom:14 }}>QUICK START GUIDE</div>
          {[
            ["01","Browse mockups","Pick the template that fits your next prospect's industry."],
            ["02","Choose a landing page","Match the conversion goal to your current funnel stage."],
            ["03","Grab blog content","Use outlines to brief writers or generate with AI."],
            ["04","Load email sequences","Import into your ESP and customize the variables."],
            ["05","Fire up the Call Agent","Enter prospect info and get a script in seconds."],
          ].map(([n,t,d]) => (
            <div key={n} style={{ display:'flex', gap:14, marginBottom:14 }}>
              <div style={{ fontSize:11, fontWeight:800, color:BDR, background:DIM, borderRadius:6, padding:'4px 8px', minWidth:28, textAlign:'center', height:'fit-content' }}>{n}</div>
              <div>
                <div style={{ color:TXT, fontWeight:600, fontSize:14 }}>{t}</div>
                <div style={{ color:MUT, fontSize:13, marginTop:2 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MOCKUPS ─────────────────────────────────────────────────────────────────

function MockupsSection() {
  const industries = ["All", ...new Set(MOCKUPS.map(m => m.industry))];
  const [filter, setFilter] = useState("All");
  const [hov, setHov] = useState(null);
  const shown = filter === "All" ? MOCKUPS : MOCKUPS.filter(m => m.industry === filter);

  return (
    <div>
      <SectionHeader title="Client Mockup Templates" sub="20 production-ready mockups — one for every major industry" count={20} />
      <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:28 }}>
        {industries.map(ind => (
          <button key={ind} onClick={() => setFilter(ind)} style={btn(filter===ind)}>{ind}</button>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
        {shown.map(m => (
          <div key={m.id} onMouseEnter={() => setHov(m.id)} onMouseLeave={() => setHov(null)}
            style={{ background:hov===m.id ? '#1c1c1c' : CARD, border:`1px solid ${hov===m.id ? m.accent+'55' : BDR}`, borderRadius:12, overflow:'hidden', cursor:'pointer', transition:'all .2s' }}>
            <div style={{ height:5, background:m.accent }} />
            <div style={{ padding:'16px 18px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                <div style={{ fontSize:28 }}>{m.icon}</div>
                <span style={{ background:DIM, color:MUT, borderRadius:4, padding:'2px 7px', fontSize:10, fontWeight:700 }}>#{String(m.id).padStart(2,'0')}</span>
              </div>
              <div style={{ color:TXT, fontWeight:700, fontSize:14, marginBottom:5, lineHeight:1.3 }}>{m.name}</div>
              <div style={{ color:MUT, fontSize:12, lineHeight:1.5, marginBottom:10 }}>{m.desc}</div>
              <div style={{ display:'flex', gap:5, flexWrap:'wrap' }}>
                {m.tags.map(t => <Tag key={t} color={m.accent}>{t}</Tag>)}
                <Tag color="#555">{m.industry}</Tag>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LANDING PAGES ───────────────────────────────────────────────────────────

function LandingPagesSection() {
  const [open, setOpen] = useState(1);
  return (
    <div>
      <SectionHeader title="Landing Page Blueprints" sub="11 conversion-optimized landing pages for every stage of your funnel" count={11} />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        {LANDING_PAGES.map((lp, i) => {
          const colors = [ACC,"#6366f1","#14b8a6","#a855f7","#ec4899","#f59e0b","#3b82f6","#84cc16","#e879f9","#ef4444","#0ea5e9"];
          const col = colors[i % colors.length];
          const isOpen = open === lp.id;
          return (
            <div key={lp.id} onClick={() => setOpen(isOpen ? null : lp.id)}
              style={{ background:CARD, border:`1px solid ${isOpen ? col+'55' : BDR}`, borderRadius:12, overflow:'hidden', cursor:'pointer', transition:'border .2s' }}>
              <div style={{ height:3, background:col }} />
              <div style={{ padding:'16px 20px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ background:col+'22', color:col, fontWeight:800, fontSize:13, borderRadius:6, padding:'4px 10px' }}>LP{String(lp.id).padStart(2,'0')}</div>
                    <div style={{ color:TXT, fontWeight:700, fontSize:15 }}>{lp.name}</div>
                  </div>
                  <div style={{ color:MUT, fontSize:18 }}>{isOpen ? '−' : '+'}</div>
                </div>
                <div style={{ color:MUT, fontSize:13, marginTop:8 }}>{lp.purpose}</div>
                {isOpen && (
                  <div style={{ marginTop:14, paddingTop:14, borderTop:`1px solid ${BDR}` }}>
                    <div style={{ marginBottom:10 }}>
                      <div style={{ color:col, fontSize:11, fontWeight:700, letterSpacing:'.07em', marginBottom:6 }}>SECTIONS</div>
                      {lp.sections.map((s,j) => (
                        <div key={j} style={{ display:'flex', gap:8, alignItems:'center', marginBottom:5 }}>
                          <div style={{ width:4, height:4, borderRadius:2, background:col, flexShrink:0 }} />
                          <div style={{ color:TXT, fontSize:13 }}>{s}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:12 }}>
                      <div style={{ color:MUT, fontSize:12, fontWeight:600 }}>PRIMARY CTA:</div>
                      <Tag color={col}>{lp.cta}</Tag>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────

function BlogSection() {
  const cats = ["All", ...Object.keys(CAT_COLORS)];
  const [cat, setCat] = useState("All");
  const [exp, setExp] = useState(null);
  const shown = cat === "All" ? BLOG_POSTS : BLOG_POSTS.filter(p => p.cat === cat);
  return (
    <div>
      <SectionHeader title="Blog Post Library" sub="25 SEO-optimized posts with full outlines and keyword targets" count={25} />
      <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginBottom:24 }}>
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)} style={btn(cat===c, CAT_COLORS[c] || ACC)}>{c}</button>
        ))}
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        {shown.map(p => {
          const col = CAT_COLORS[p.cat] || ACC;
          const isExp = exp === p.id;
          return (
            <div key={p.id} onClick={() => setExp(isExp ? null : p.id)}
              style={{ background:CARD, border:`1px solid ${isExp ? col+'44' : BDR}`, borderRadius:10, cursor:'pointer', transition:'border .2s', overflow:'hidden' }}>
              <div style={{ display:'flex', alignItems:'center', padding:'14px 20px', gap:14 }}>
                <div style={{ color:MUT, fontSize:11, fontWeight:800, fontFamily:'monospace', minWidth:24 }}>#{String(p.id).padStart(2,'0')}</div>
                <div style={{ flex:1 }}>
                  <div style={{ color:TXT, fontWeight:600, fontSize:14, lineHeight:1.4 }}>{p.title}</div>
                  {isExp && (
                    <div style={{ marginTop:12 }}>
                      <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:10 }}>
                        <div style={{ color:MUT, fontSize:12 }}>📝 {p.words.toLocaleString()} words</div>
                        <div style={{ color:MUT, fontSize:12 }}>🔑 Keywords: {p.kw.join(', ')}</div>
                      </div>
                      <div style={{ color:col, fontSize:11, fontWeight:700, letterSpacing:'.07em', marginBottom:6 }}>OUTLINE</div>
                      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                        {p.outline.map((o,i) => (
                          <div key={i} style={{ background:DIM, color:TXT, borderRadius:6, padding:'4px 10px', fontSize:12 }}>
                            <span style={{ color:col, fontWeight:700 }}>{i+1}. </span>{o}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ display:'flex', gap:8, alignItems:'center', flexShrink:0 }}>
                  <Pill color={col}>{p.cat}</Pill>
                  <div style={{ color:MUT, fontSize:12 }}>{p.words.toLocaleString()}w</div>
                  <div style={{ color:MUT, fontSize:16 }}>{isExp ? '−' : '+'}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── EMAIL ─────────────────────────────────────────────────────────────────

function EmailSection() {
  const [sel, setSel] = useState(1);
  const seq = EMAIL_SEQS.find(s => s.id === sel);
  return (
    <div>
      <SectionHeader title="Email Sequences" sub="3 battle-tested sequences — 16 emails ready to load into any ESP" count={3} />
      <div style={{ display:'flex', gap:10, marginBottom:28 }}>
        {EMAIL_SEQS.map(s => (
          <button key={s.id} onClick={() => setSel(s.id)} style={{ ...btn(sel===s.id, s.color), padding:'10px 20px', fontSize:14 }}>
            {s.name}
          </button>
        ))}
      </div>
      {seq && (
        <div>
          <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:24 }}>
            <div style={{ background:seq.color+'22', border:`1px solid ${seq.color}44`, borderRadius:8, padding:'8px 16px', color:seq.color, fontWeight:700, fontSize:14 }}>
              {seq.emails.length} Emails
            </div>
            <div style={{ color:MUT, fontSize:14 }}>{seq.goal}</div>
          </div>
          <div style={{ position:'relative' }}>
            <div style={{ position:'absolute', left:23, top:0, bottom:0, width:2, background:seq.color+'22', borderRadius:2 }} />
            {seq.emails.map((em, i) => (
              <div key={em.n} style={{ display:'flex', gap:20, marginBottom:18 }}>
                <div style={{ flexShrink:0, display:'flex', flexDirection:'column', alignItems:'center', gap:0 }}>
                  <div style={{ width:48, height:48, borderRadius:'50%', background:seq.color+'22', border:`2px solid ${seq.color}55`, display:'flex', alignItems:'center', justifyContent:'center', color:seq.color, fontWeight:800, fontSize:15, zIndex:1, position:'relative' }}>
                    {em.n}
                  </div>
                </div>
                <div style={{ flex:1, background:CARD, border:`1px solid ${BDR}`, borderRadius:10, padding:'16px 20px', marginTop:4 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                    <div style={{ color:TXT, fontWeight:700, fontSize:15 }}>"{em.subject}"</div>
                    <Tag color={seq.color}>{em.delay}</Tag>
                  </div>
                  <div style={{ color:MUT, fontSize:12, fontWeight:600, marginBottom:6 }}>GOAL: {em.goal}</div>
                  <div style={{ color:'#888', fontSize:13, fontStyle:'italic', borderLeft:`3px solid ${seq.color}55`, paddingLeft:10 }}>
                    "{em.hook}"
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CALL AGENT ──────────────────────────────────────────────────────────────

function CallAgentSection() {
  const [form, setForm] = useState({ prospect:'', company:'', industry:'', pain:'', your_name:'', your_company:'AI Agency' });
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [script, setScript] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const generate = async () => {
    if (!apiKey.startsWith('sk-')) {
      setErr('Please enter a valid OpenAI API key (starts with sk-).'); return;
    }
    if (!form.prospect || !form.company || !form.industry || !form.pain) {
      setErr('Please fill in all required prospect fields.'); return;
    }
    setErr(''); setLoading(true); setScript('');
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "Authorization":`Bearer ${apiKey}` },
        body: JSON.stringify({
          model:"gpt-4o-mini",
          max_tokens:1000,
          messages:[{ role:"user", content:
`You are an expert B2B sales script writer for AI agencies. Write a professional, natural-sounding outbound cold call script for:

CALLER: ${form.your_name || 'Agent'} from ${form.your_company}
PROSPECT: ${form.prospect} at ${form.company}
INDUSTRY: ${form.industry}
MAIN PAIN POINT TO ADDRESS: ${form.pain}
CALL GOAL: Book a 20-minute discovery call

Write the script with these exact sections:
**OPENING (0:00-0:30)** - Hook and introduction
**BRIDGE (0:30-1:00)** - Reason for calling, industry relevance
**VALUE PROP (1:00-1:45)** - Specific AI solution tied to their pain
**SOCIAL PROOF (1:45-2:15)** - One brief relevant example
**THE ASK (2:15-2:45)** - Clear CTA to book 20-min call
**OBJECTION: "Not interested"** - Short response
**OBJECTION: "Send me an email"** - Short response
**OBJECTION: "We already have something"** - Short response

Keep it conversational, confident, and under 3 minutes when read aloud. Use [brackets] for variable parts. No robotic language.`
          }]
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const txt = data.choices?.[0]?.message?.content || '';
      if (!txt) throw new Error('Empty response');
      setScript(txt);
    } catch(e) {
      setErr(`Error: ${e.message || 'Failed to generate. Check your API key and try again.'}`);
    }
    setLoading(false);
  };

  const fields = [
    { key:'prospect',     label:'Prospect Name *',   ph:'e.g. Sarah Johnson',        half:true  },
    { key:'company',      label:'Their Company *',   ph:'e.g. Acme Logistics Inc.',  half:true  },
    { key:'industry',     label:'Industry *',        ph:'e.g. Healthcare, SaaS, Law',half:true  },
    { key:'your_name',    label:'Your Name',         ph:'e.g. Alex',                  half:true  },
    { key:'pain',         label:'Main Pain Point *', ph:'e.g. Their team wastes 20hrs/week manually qualifying leads', half:false },
  ];

  return (
    <div>
      <SectionHeader title="AI Outbound Call Agent" sub="Enter prospect info — get a personalized call script in seconds" count="⚡" />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:28, alignItems:'flex-start' }}>
        <div style={{...card}}>
          <div style={{ color:ACC, fontSize:12, fontWeight:700, letterSpacing:'.08em', marginBottom:10 }}>OPENAI API KEY</div>
          <div style={{ marginBottom:20 }}>
            <div style={{ display:'flex', gap:8, marginBottom:6 }}>
              <input value={apiKey} onChange={e => setApiKey(e.target.value.trim())}
                type={showKey ? 'text' : 'password'} placeholder="sk-..."
                style={{ flex:1, background:SURF, border:`1px solid ${apiKey.startsWith('sk-') ? '#22c55e66' : BDR}`, borderRadius:8, padding:'10px 14px', color:TXT, fontSize:13, outline:'none', fontFamily:'monospace' }} />
              <button onClick={() => setShowKey(!showKey)}
                style={{ background:DIM, border:`1px solid ${BDR}`, color:MUT, borderRadius:8, padding:'10px 14px', cursor:'pointer', fontSize:12 }}>
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>
            <div style={{ display:'flex', gap:6, alignItems:'center' }}>
              <div style={{ width:6, height:6, borderRadius:3, background: apiKey.startsWith('sk-') ? '#22c55e' : '#333' }} />
              <span style={{ color:MUT, fontSize:12 }}>
                {apiKey.startsWith('sk-') ? 'Key detected — ready to generate' : 'Get yours at platform.openai.com → API Keys (~$0.01/script with gpt-4o-mini)'}
              </span>
            </div>
          </div>
          <div style={{ color:ACC, fontSize:12, fontWeight:700, letterSpacing:'.08em', marginBottom:16 }}>PROSPECT DETAILS</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
            {fields.map(f => (
              <div key={f.key} style={{ gridColumn: f.half ? 'span 1' : 'span 2' }}>
                <label style={{ color:MUT, fontSize:12, fontWeight:600, letterSpacing:'.04em', display:'block', marginBottom:6 }}>{f.label}</label>
                {f.half ? (
                  <input value={form[f.key]} onChange={e => setForm({...form,[f.key]:e.target.value})}
                    placeholder={f.ph}
                    style={{ width:'100%', background:SURF, border:`1px solid ${BDR}`, borderRadius:8, padding:'10px 14px', color:TXT, fontSize:14, boxSizing:'border-box', outline:'none' }} />
                ) : (
                  <textarea value={form[f.key]} onChange={e => setForm({...form,[f.key]:e.target.value})}
                    placeholder={f.ph} rows={3}
                    style={{ width:'100%', background:SURF, border:`1px solid ${BDR}`, borderRadius:8, padding:'10px 14px', color:TXT, fontSize:14, boxSizing:'border-box', resize:'vertical', outline:'none', fontFamily:'inherit' }} />
                )}
              </div>
            ))}
          </div>
          {err && <div style={{ color:'#f87171', fontSize:13, marginTop:12 }}>{err}</div>}
          <button onClick={generate} disabled={loading}
            style={{ marginTop:20, width:'100%', padding:'14px', background: loading ? DIM : ACC, color: loading ? MUT : '#000', border:'none', borderRadius:10, fontSize:15, fontWeight:800, cursor: loading ? 'not-allowed' : 'pointer', letterSpacing:'-0.01em', transition:'all .2s' }}>
            {loading ? '⚡ Generating your script...' : '⚡ Generate Call Script'}
          </button>
          <div style={{ marginTop:16, padding:'12px 16px', background:DIM, borderRadius:8 }}>
            <div style={{ color:MUT, fontSize:12, fontWeight:700, marginBottom:6 }}>WHAT YOU GET</div>
            {['Full 3-min call script','Opening hook + value prop','3 objection handlers','Personalized to prospect industry'].map((t,i) => (
              <div key={i} style={{ color:'#888', fontSize:12, display:'flex', gap:8, marginBottom:4 }}>
                <span style={{ color:ACC }}>✓</span> {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ minHeight:400 }}>
          {!script && !loading && (
            <div style={{ height:400, background:CARD, border:`2px dashed ${BDR}`, borderRadius:12, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12 }}>
              <div style={{ fontSize:48 }}>📞</div>
              <div style={{ color:MUT, fontSize:15, fontWeight:600 }}>Your call script will appear here</div>
              <div style={{ color:DIM, fontSize:13 }}>Fill in the form and click Generate</div>
            </div>
          )}
          {loading && (
            <div style={{ height:400, background:CARD, border:`1px solid ${ACC}33`, borderRadius:12, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12 }}>
              <div style={{ fontSize:40, animation:'spin 1s linear infinite' }}>⚡</div>
              <div style={{ color:ACC, fontSize:15, fontWeight:700 }}>AI is writing your script...</div>
              <div style={{ color:MUT, fontSize:13 }}>Personalizing for {form.company || 'your prospect'}</div>
            </div>
          )}
          {script && !loading && (
            <div style={{ background:CARD, border:`1px solid ${ACC}33`, borderRadius:12, padding:'24px', maxHeight:600, overflowY:'auto' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
                <div>
                  <div style={{ color:ACC, fontSize:12, fontWeight:700, letterSpacing:'.08em' }}>GENERATED SCRIPT</div>
                  <div style={{ color:TXT, fontWeight:700, fontSize:16, marginTop:2 }}>{form.company}</div>
                </div>
                <button onClick={() => setScript('')} style={{ background:DIM, border:'none', color:MUT, borderRadius:6, padding:'6px 12px', cursor:'pointer', fontSize:12 }}>Clear</button>
              </div>
              <div style={{ color:TXT, fontSize:14, lineHeight:1.8, whiteSpace:'pre-wrap', fontFamily:'inherit' }}>
                {script.split('\n').map((line, i) => {
                  if (line.startsWith('**')) {
                    const clean = line.replace(/\*\*/g,'');
                    return <div key={i} style={{ color:ACC, fontWeight:700, fontSize:13, letterSpacing:'.04em', marginTop:18, marginBottom:6 }}>{clean}</div>;
                  }
                  return <div key={i} style={{ marginBottom:4 }}>{line}</div>;
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function SectionHeader({ title, sub, count }) {
  return (
    <div style={{ marginBottom:28 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <h2 style={{ color:TXT, fontSize:30, fontWeight:900, margin:0, letterSpacing:'-0.03em' }}>{title}</h2>
        <div style={{ background:ACC+'22', color:ACC, fontWeight:800, fontSize:14, borderRadius:20, padding:'3px 12px' }}>{count}</div>
      </div>
      <div style={{ color:MUT, fontSize:14, marginTop:6 }}>{sub}</div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [tab, setTab] = useState('overview');

  return (
    <div style={{ background:BG, minHeight:'100vh', color:TXT, fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' }}>
      <style>{`
        * { box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: #3a3a3a; }
        input:focus, textarea:focus { border-color: #f97316 !important; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* ── Header ── */}
      <div style={{ borderBottom:`1px solid ${BDR}`, padding:'14px 32px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, background:BG+'ee', backdropFilter:'blur(10px)', zIndex:100 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ width:34, height:34, background:ACC, borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, fontWeight:900, color:'#000' }}>N</div>
          <div>
            <div style={{ fontWeight:800, fontSize:15, letterSpacing:'-0.03em', color:TXT }}>NeuralAgency OS</div>
            <div style={{ fontSize:10, color:MUT, letterSpacing:'.1em', fontWeight:700 }}>AI AGENCY LAUNCH KIT</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:2 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setTab(n.id)}
              style={{ padding:'7px 15px', borderRadius:7, border:'none', cursor:'pointer', fontSize:12, fontWeight:700, transition:'all .15s',
                background: tab===n.id ? (n.id==='agent' ? ACC : '#1e1e1e') : 'transparent',
                color: tab===n.id ? (n.id==='agent' ? '#000' : TXT) : MUT,
                letterSpacing: n.id==='agent' ? '-.01em' : 'normal',
              }}>
              {n.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ padding:'36px 40px', maxWidth:1280, margin:'0 auto' }}>
        {tab === 'overview' && <Overview setTab={setTab} />}
        {tab === 'mockups'  && <MockupsSection />}
        {tab === 'pages'    && <LandingPagesSection />}
        {tab === 'blog'     && <BlogSection />}
        {tab === 'email'    && <EmailSection />}
        {tab === 'agent'    && <CallAgentSection />}
      </div>
    </div>
  );
}

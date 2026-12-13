/* BIRDSEYE CONFIG — Toolbelt OS · written by machines/birdseye/convert.py from
   the adapter skeleton (family A, toolbelt.js) + industry/profiles/toolbelt.json.
   Re-run `convert.py apply` to rewrite it. Every figure names the seeded collection it reads (source). */
(function(){
  function T(f){ try { return f(); } catch (e) { return undefined; } }
  window.BIRDSEYE = {
    id: "toolbelt", engine: "Toolbelt", routing: "multipage", home: "dashboard.html",
    iconKeep: ["claims", "dashboard", "drying", "equipment", "measure", "moldradon", "oncall", "packout", "reviews", "table", "timeclock", "trades"],
    trade: "Trades service contractor (HVAC, plumbing, electrical, drain) — dispatch, field crews, trucks",
    brand: {"name": "Toolbelt OS", "short": "Toolbelt", "iconFile": "Toolbelt_OS.png", "version": "V. Birdseye 1.0", "line": "Mothership", "icon": "birdseye/os-icon.png", "aos": "birdseye/marks/aos-business.png", "aeMark": "birdseye/marks/ae-mark.png", "birdseyeIcon": "birdseye/marks/birdseye.png", "store": "https://aexpos.com/store.html"},
    houseNoun: "shop",
    houseName: function(E,D,H,S){ return (D.shop.dba || D.shop.name); },
    today: function(E,D,H,S){ return (E.TODAY); },
    defaultSkin: "house",
    skins: {"house": {"name": "Toolbelt", "note": "this system's own colors", "twin": "house-night", "v": {"paper": "#eef2f6", "card": "#ffffff", "ink": "#141c24", "ink2": "#3f4750", "mut": "#6c757f", "rule": "#d9e0e7", "rule2": "#e6ebf0", "char": "#172430", "red": "#c17115", "red2": "#9c5b11", "gold": "#b08a3c", "gold2": "#caa457"}}, "house-night": {"name": "Toolbelt at Night", "note": "its own colors, dark", "twin": "house", "dark": 1, "v": {"paper": "#0d1216", "card": "#161c22", "ink": "#eaedf0", "ink2": "#b6bdc3", "mut": "#838c95", "rule": "#2b333b", "rule2": "#1f262d", "char": "#0a0d10", "red": "#cc9c66", "red2": "#bf8440", "gold": "#c9a24a", "gold2": "#e2b45c"}}},
    legacyBelow: "The full Command Center",
    nav: {"phone": 4, "wide": true, "wideCount": 10, "moreOpen": true, "roomy": true},
    wings: [{"k": "command", "name": "Command"}, {"k": "front-desk", "name": "Front Desk"}, {"k": "the-day", "name": "The Day"}, {"k": "the-trucks", "name": "The Trucks"}, {"k": "growth", "name": "Growth"}, {"k": "paper", "name": "Paper"}, {"k": "the-house", "name": "The House"}, {"k": "money", "name": "Money"}, {"k": "the-org", "name": "The Org"}],
    rooms: [{"k": "dashboard", "label": "Command Center", "wing": "command", "href": "dashboard.html", "icon": "icons/command-center.svg", "glyph": "◎", "blurb": "", "hidden": true}, {"k": "calendar", "label": "Calendar", "wing": "command", "href": "calendar.html", "icon": "icons/calendar.svg", "glyph": "▤", "blurb": ""}, {"k": "contacts", "label": "Contacts", "wing": "command", "href": "contacts.html", "icon": "icons/families.svg", "glyph": "☎", "blurb": ""}, {"k": "connect", "label": "Connect · Video", "wing": "command", "href": "connect.html", "icon": "icons/connect.svg", "glyph": "◉", "blurb": "Video and the morning huddle."}, {"k": "masterlist", "label": "Master List", "wing": "command", "href": "masterlist.html", "icon": "icons/master-list.svg", "glyph": "▤", "blurb": "Everything the shop has to do."}, {"k": "records", "label": "Records · Filing", "wing": "command", "href": "records.html", "icon": "icons/records.svg", "glyph": "▤", "blurb": "Every file the shop keeps."}, {"k": "approvals", "label": "Approval Desk", "wing": "command", "href": "approvals.html", "icon": "icons/approvals.svg", "glyph": "✓", "blurb": ""}, {"k": "switchboard", "label": "Switchboard", "wing": "front-desk", "href": "switchboard.html", "icon": "icons/desk.svg", "glyph": "☏", "blurb": "The inbound call becomes a booked job while the caller is still on the line — logged, summarized, on the board. Your number is wired at purchase.", "short": "Phones"}, {"k": "book", "label": "Web Booking", "wing": "front-desk", "href": "book.html", "icon": "icons/enroll.svg", "glyph": "◷", "blurb": "Your booking page, only real slots."}, {"k": "mail", "label": "Mail", "wing": "front-desk", "href": "mail.html", "icon": "icons/mail.svg", "glyph": "✉", "blurb": "The shop's inbox, filed onto the job."}, {"k": "dispatch", "label": "Dispatch Board", "wing": "the-day", "href": "dispatch.html", "icon": "icons/schedule.svg", "glyph": "▦", "blurb": "The job spine — the day board, the match engine, and one-tap assignment. Everything hangs off it.", "short": "Board"}, {"k": "field", "label": "Field & Proof", "wing": "the-day", "href": "field.html", "icon": "icons/checkin.svg", "glyph": "◉", "blurb": "Arrive/depart with time and place, photos, customer signature, offline capture in a crawlspace.", "short": "Field"}, {"k": "worksheets", "label": "Worksheets & Permits", "wing": "the-day", "href": "worksheets.html", "icon": "icons/worksheets.svg", "glyph": "✎", "blurb": "What was actually done — plus the permit gate that stops permitted work closing undocumented.", "short": "Worksheets"}, {"k": "checkpoints", "label": "Checkpoints", "wing": "the-day", "href": "checkpoints.html", "icon": "icons/comply.svg", "glyph": "☑", "blurb": "What was actually done — plus the permit gate that stops permitted work closing undocumented."}, {"k": "drying", "label": "Drying Log", "wing": "the-day", "href": "drying.html", "icon": "icons/measure.svg", "glyph": "≈", "blurb": "Daily moisture readings until every wet wall and floor is dry."}, {"k": "claims", "label": "Claim Packet", "wing": "the-day", "href": "claims.html", "icon": "icons/documents.svg", "glyph": "▤", "blurb": "Everything the adjuster needs to pay the job, and what is still missing."}, {"k": "equipment", "label": "Drying Equipment", "wing": "the-day", "href": "equipment.html", "icon": "icons/truck-stock.svg", "glyph": "▣", "blurb": "Every air mover and dehumidifier — which job, how many days."}, {"k": "moldradon", "label": "Mold & Radon", "wing": "the-day", "href": "moldradon.html", "icon": "icons/comply.svg", "glyph": "◬", "blurb": "Mold sized by EPA guidance; radon read against 4.0 pCi/L."}, {"k": "packout", "label": "Contents Pack-out", "wing": "the-day", "href": "packout.html", "icon": "icons/records.svg", "glyph": "▦", "blurb": "Every box by room, what can be restored, where it is stored."}, {"k": "oncall", "label": "24-Hour Line", "wing": "the-day", "href": "oncall.html", "icon": "icons/desk.svg", "glyph": "☏", "blurb": "Who is on call tonight, what to ask, and how fast we got there."}, {"k": "timeclock", "label": "Time Clock", "wing": "the-day", "href": "timeclock.html", "icon": "icons/timeclock.svg", "glyph": "◷", "blurb": "Clock in, break, clock out. The whole paid day for every person, and the pay math the office needs.", "short": "Clock"}, {"k": "licences", "label": "Licenses & Tickets", "wing": "the-trucks", "href": "licences.html", "icon": "icons/law.svg", "glyph": "⛨", "blurb": "Journeyman cards, EPA 608, OSHA, MVR — expiry-dated, and a lapse pulls the tech off dispatch.", "short": "Licenses"}, {"k": "truck", "label": "Truck Stock", "wing": "the-trucks", "href": "truck.html", "icon": "icons/truck-stock.svg", "glyph": "▣", "blurb": "What is on each truck, what a job will consume, and which jobs are about to become second trips.", "short": "Truck"}, {"k": "aimos", "label": "Shop Stockroom", "wing": "the-trucks", "href": "aimos.html", "icon": "birdseye/icons/aimos-supplies.svg", "glyph": "▦", "blurb": "The shop shelves behind the trucks, on every phone."}, {"k": "fleetview", "label": "FleetView", "wing": "the-trucks", "href": "fleetview.html", "icon": "icons/fleetview.svg", "glyph": "◍", "blurb": "Where every truck is right now, off the technician app's phone GPS — no hardware to install. Customer on-my-way links, and arrive/leave stamps that become the timesheet."}, {"k": "estimates", "label": "Estimates", "wing": "growth", "href": "estimates.html", "icon": "icons/funnel.svg", "glyph": "✦", "blurb": "Requested → quoted → won, with the margin on the quote before you send it.", "short": "Estimates"}, {"k": "measure", "label": "Measure", "wing": "growth", "href": "measure.html", "icon": "icons/measure.svg", "glyph": "▱", "blurb": "Tap the corners on the aerial photo: square feet, roof surface and linear feet, saved to the customer.", "short": "Measure"}, {"k": "reviews", "label": "Reviews", "wing": "growth", "href": "reviews.html", "icon": "icons/reviews.svg", "glyph": "★", "blurb": "After every job, ask for a review in one tap. Nobody gets asked twice.", "short": "Reviews"}, {"k": "plans", "label": "Service Plans", "wing": "growth", "href": "plans.html", "icon": "icons/tuition.svg", "glyph": "❉", "blurb": "Maintenance agreements that schedule their own visits, bill themselves, price the member's repairs, and get chased for renewal by the department instead of by you."}, {"k": "referrals", "label": "Referral CRM", "wing": "growth", "href": "referrals.html", "icon": "icons/referral-crm.svg", "glyph": "◈", "blurb": "GCs, property managers, realtors, home-warranty desks. Cadence, touches, conversion — and which ones actually pay."}, {"k": "table", "label": "The Table", "wing": "growth", "href": "table.html", "icon": "icons/connect.svg", "glyph": "◈", "blurb": "The weekly referral group — who passed what, and whose turn is next."}, {"k": "portal", "label": "Customer Portal", "wing": "growth", "href": "portal.html", "icon": "icons/customer-portal.svg", "glyph": "☗", "blurb": "Where the tech is, what was done, the photos."}, {"k": "recruiting", "label": "Recruiting", "wing": "growth", "href": "recruiting.html", "icon": "icons/hr.svg", "glyph": "★", "blurb": "Your own careers page and a pipeline scored against the trades you are actually short."}, {"k": "sign", "label": "e-Sign", "wing": "paper", "href": "sign.html", "icon": "icons/docs.svg", "glyph": "✍", "blurb": "Work authorisations, change orders and estimate approvals signed in any browser, with an audit trail."}, {"k": "documents", "label": "Documents", "wing": "paper", "href": "documents.html", "icon": "icons/documents.svg", "glyph": "▤", "blurb": "Proposals, change orders, SOPs, safety meetings and price sheets — written here, saved as real Word and Excel files, and filed into Records without anybody retyping them."}, {"k": "law", "label": "Law · Contracts", "wing": "paper", "href": "law.html", "icon": "birdseye/icons/law-contracts.svg", "glyph": "⚖", "blurb": "Liens, disputed invoices, contracts and renewals. Advisory only."}, {"k": "trades", "label": "Trade Switch", "wing": "the-house", "href": "trades.html", "icon": "icons/command-center.svg", "glyph": "✚", "blurb": "One Toolbelt for HVAC, plumbing, electrical and restoration — flip the trade."}, {"k": "hr", "label": "HR · People Ops", "wing": "the-house", "href": "hr.html", "icon": "birdseye/icons/hr.svg", "glyph": "☷", "blurb": "Roster, onboarding, time off, policies and reviews."}, {"k": "it", "label": "IT · System Health", "wing": "the-house", "href": "it.html", "icon": "birdseye/icons/it.svg", "glyph": "♥", "blurb": "CLEAR, WATCH or INTERVENE on every system and device."}, {"k": "manual", "label": "Owner's Manual", "wing": "the-house", "href": "manual.html", "icon": "birdseye/icons/manual.svg", "glyph": "?", "blurb": "Ask it anything. Every room, explained in plain English."}, {"k": "skins", "label": "Skins", "wing": "the-house", "href": "skins.html", "icon": "birdseye/icons/skins.svg", "glyph": "◐", "blurb": "Change the look in one tap."}, {"k": "money", "label": "Invoicing & Payroll", "wing": "money", "href": "money.html", "icon": "icons/payroll.svg", "glyph": "◧", "blurb": "Labor, parts and trip fee kept separate. Overtime, drive time, burden — and the callback line nobody else shows you.", "short": "Money"}, {"k": "books", "label": "Books & Metrics", "wing": "money", "href": "books.html", "icon": "icons/books.svg", "glyph": "◭", "blurb": "Margin by trade and by how the job gets paid, callback rate by tech, first-time fix — computed, never reconstructed."}, {"k": "org", "label": "Agent Org · Bus", "wing": "the-org", "href": "org.html", "icon": "icons/org.svg", "glyph": "❖", "blurb": "The agent seats and the bus."}],
    defaultSeat: "owner",
    seats: {"owner": {"label": "Owner", "sees": "*", "plan": ["switchboard", "dispatch", "field", "licences", "estimates", "plans", "money", "books"], "small": ["approvals", "masterlist", "law", "hr"], "dock": ["dispatch", "estimates", "fleetview", "money"], "dockWide": ["switchboard", "dispatch", "fleetview", "timeclock", "estimates", "measure", "plans", "reviews", "money", "books"], "prime": {"label": "Run today's board", "href": "dispatch.html", "room": "dispatch"}, "money": true}, "office": {"label": "Office (dispatch)", "sees": ["calendar", "contacts", "connect", "masterlist", "records", "approvals", "switchboard", "book", "mail", "dispatch", "field", "timeclock", "worksheets", "checkpoints", "licences", "fleetview", "estimates", "reviews", "measure", "plans", "referrals", "portal", "sign", "documents", "money", "aimos", "hr", "law", "it", "manual", "skins", "trades", "drying", "table", "claims", "equipment", "moldradon", "packout", "oncall"], "plan": ["switchboard", "book", "mail", "dispatch", "fleetview", "estimates", "plans", "money"], "small": ["field", "sign", "hr", "it"], "dock": ["switchboard", "dispatch", "estimates", "timeclock"], "dockWide": ["switchboard", "book", "mail", "dispatch", "fleetview", "timeclock", "estimates", "measure", "reviews", "money"], "prime": {"label": "Book a call onto the board", "href": "switchboard.html", "room": "switchboard"}, "money": true}, "crewlead": {"label": "Crew lead", "sees": ["calendar", "contacts", "connect", "masterlist", "records", "approvals", "dispatch", "field", "timeclock", "worksheets", "checkpoints", "licences", "truck", "fleetview", "reviews", "measure", "documents", "sign", "aimos", "hr", "manual", "skins", "drying", "table", "equipment", "moldradon", "packout", "oncall"], "plan": ["dispatch", "timeclock", "field", "worksheets", "checkpoints", "truck", "licences", "fleetview", "calendar"], "small": ["approvals", "sign", "documents", "masterlist"], "dock": ["dispatch", "timeclock", "field", "worksheets"], "dockWide": ["dispatch", "timeclock", "field", "worksheets", "checkpoints", "truck", "fleetview", "measure", "reviews", "calendar"], "prime": {"label": "Close out a worksheet", "href": "worksheets.html", "room": "worksheets"}, "money": false}, "tech": {"label": "Technician", "sees": ["calendar", "contacts", "connect", "masterlist", "records", "approvals", "dispatch", "field", "timeclock", "worksheets", "checkpoints", "truck", "sign", "documents", "aimos", "manual", "skins", "measure", "drying", "equipment", "packout", "oncall"], "plan": ["field", "timeclock", "dispatch", "worksheets", "checkpoints", "truck", "sign", "calendar", "contacts"], "small": ["approvals", "documents", "masterlist", "connect"], "dock": ["field", "timeclock", "worksheets", "truck"], "dockWide": ["field", "timeclock", "dispatch", "worksheets", "checkpoints", "truck", "measure", "sign", "calendar", "contacts"], "prime": {"label": "Arrive at the next job", "href": "field.html", "room": "field"}, "money": false}},
    figures: {
    "dispatch": { money: false, source: "jobs[date=today], status=OPEN", fn: function(E,D,H,S){ return ([H.cnt(E.modeJobs(), j => j.date === H.day(E)), 'on the board today · ' + H.cnt(E.modeJobs(), j => j.date === H.day(E) && j.status === 'OPEN') + ' unassigned']); } },
    "field": { money: false, source: "jobs[date=today, status=On site]", fn: function(E,D,H,S){ return ([H.cnt(E.modeJobs(), j => j.date === H.day(E) && j.status === 'On site'), (H.cnt(E.modeJobs(), j => j.date === H.day(E) && j.status === 'On site') === 1 ? 'tech' : 'techs') + ' on site now']); } },
    "worksheets": { money: false, source: "permitGaps() ← jobs needing permitNo", fn: function(E,D,H,S){ return ([E.permitGaps().length, 'permit gap{s} on closed work']); } },
    "checkpoints": { money: false, source: "checkExceptions() ← jobs[].checkpoints", fn: function(E,D,H,S){ return ([E.checkExceptions().length, 'checkpoint exception{s}']); } },
    "licences": { money: false, source: "cannotDispatch() ← techs[].lic expiry", fn: function(E,D,H,S){ return ([E.cannotDispatch().length, (E.cannotDispatch().length === 1 ? 'tech' : 'techs') + ' blocked by a license']); } },
    "truck": { money: false, source: "secondTripRisk() ← parts[].stock vs jobs[].parts", fn: function(E,D,H,S){ return ([E.secondTripRisk(E.thisWeek()).length, 'second-trip risk{s} this week']); } },
    "fleetview": { money: false, source: "trucks[].ping.mph", fn: function(E,D,H,S){ return ([H.cnt(D.trucks, t => t.ping && t.ping.mph > 0), (H.cnt(D.trucks, t => t.ping && t.ping.mph > 0) === 1 ? 'truck' : 'trucks') + ' rolling · ' + D.trucks.length + ' in the fleet']); } },
    "estimates": { money: true, source: "estimates[stage≠Won/Lost].amount", fn: function(E,D,H,S){ return ([H.money(E.estimateValue()), 'quoted, not yet won']); } },
    "plans": { money: false, source: "memberships[status=Active]", fn: function(E,D,H,S){ return ([D.memberships.length, 'member{s} on a service plan']); } },
    "referrals": { money: false, source: "referrers[] where referralOverdue(r)", fn: function(E,D,H,S){ return ([H.cnt(D.referrers, r => E.referralOverdue(r)), 'referrer{s} overdue a touch']); } },
    "recruiting": { money: false, source: "applicants[stage=Applied]", fn: function(E,D,H,S){ return ([H.cnt(D.applicants, a => a.stage === 'Applied'), H.cnt(D.applicants, a => a.stage === 'Applied') === 1 ? 'new applicant' : 'new applicants']); } },
    "sign": { money: false, source: "documents[status=Sent/Viewed]", fn: function(E,D,H,S){ return ([E.docsAwaiting().length, 'out for signature']); } },
    "documents": { money: false, source: "documents", fn: function(E,D,H,S){ return ([D.documents.length, 'document{s} on file']); } },
    "money": { money: true, source: "weekRevenue(closed) ← jobs[status=Closed]", fn: function(E,D,H,S){ return ([H.money(E.weekRevenue(E.thisWeek(), 'closed')), 'closed this week']); } },
    "books": { money: true, source: "weekMarginPct ← jobs, techs.payRate, parts.cost", fn: function(E,D,H,S){ return ([H.pct(E.weekMarginPct(E.thisWeek(), 'assigned'), 1), 'gross margin this week']); } },
    "switchboard": { money: false, source: "calls[].status", fn: function(E,D,H,S){ return ([H.cnt(D.calls, c => c.status === 'ringing'), 'ringing now · ' + H.cnt(D.calls, c => c.status === 'booked') + ' booked today']); } },
    "approvals": { money: false, source: "approvals[stage=Awaiting]", fn: function(E,D,H,S){ return ([H.cnt(D.approvals, a => /Awaiting/.test(a.stage || '')), 'waiting on you']); } },
    "calendar": { money: false, source: "jobs[date=today]", fn: function(E,D,H,S){ return ([H.cnt(D.jobs, j => j.date === H.day(E)), 'job{s} today']); } },
    "contacts": { money: false, source: "customers", fn: function(E,D,H,S){ return ([D.customers.length, 'customer{s}']); } },
    "aimos": { money: false, source: "aimos-room:toolbelt (AIMOS shelf, this browser) items[qty<=min]", fn: function(E,D,H,S){ return ((function(){ var d=null; try{ d=JSON.parse(localStorage.getItem('aimos-room:toolbelt')); }catch(e){} if(!d||!d.items) return undefined; var lo=d.items.filter(function(i){return i.min>0&&i.qty<=i.min;}).length; return [lo, lo===1?'supply running low':'supplies running low']; })()); } },
    "manual": { money: false, source: "ae-room:toolbelt:manual (this browser) read[]", fn: function(E,D,H,S){ return ((function(){ var d=null; try{ d=JSON.parse(localStorage.getItem('ae-room:toolbelt:manual')); }catch(e){} if(!d) return undefined; var n=(d.read||[]).length; return [n, 'articles read']; })()); } },
    "it": { money: false, source: "ae-room:toolbelt:it (this browser) services[WATCH|INTERVENE]", fn: function(E,D,H,S){ return ((function(){ var d=null; try{ d=JSON.parse(localStorage.getItem('ae-room:toolbelt:it')); }catch(e){} if(!d) return undefined; var n=(d.services||[]).filter(function(s){return s.state==='WATCH'||s.state==='INTERVENE';}).length; return n?[n,'on watch']:['Clear','every system healthy']; })()); } },
    "hr": { money: false, source: "ae-room:toolbelt:hr (this browser) timeoff[Requested]", fn: function(E,D,H,S){ return ((function(){ var d=null; try{ d=JSON.parse(localStorage.getItem('ae-room:toolbelt:hr')); }catch(e){} if(!d) return undefined; var n=(d.timeoff||[]).filter(function(t){return t.state==='Requested';}).length; return [n, n===1?'time-off ask waiting':'time-off asks waiting']; })()); } },
    "law": { money: false, source: "ae-room:toolbelt:law (this browser) matters[Open,High]", fn: function(E,D,H,S){ return ((function(){ var d=null; try{ d=JSON.parse(localStorage.getItem('ae-room:toolbelt:law')); }catch(e){} if(!d) return undefined; var n=(d.matters||[]).filter(function(m){return m.state==='Open'&&m.risk==='High';}).length; return [n, n===1?'high-risk matter':'high-risk matters']; })()); } },
    "timeclock": { money: false, source: "punches[out=null] ← Time Clock", fn: function(E,D,H,S){ return ([H.cnt(D.techs, t => E.clockState(t.id) !== 'off'), 'on the clock now']); } },
    "measure": { money: false, source: "measures ← Measure", fn: function(E,D,H,S){ return ([H.cnt(E.measures()), 'saved measurements']); } },
    "reviews": { money: false, source: "jobs[Closed, last 30 days, not asked] ← Reviews", fn: function(E,D,H,S){ return ([H.cnt(E.reviewQueue(30)), 'waiting to be asked']); } }
    },
    center: function(E,D,H,S){ return (({ big: H.cnt(E.modeJobs(), j => j.date === H.day(E) && j.status === 'On site') + ' ON SITE', line: H.n(H.cnt(E.modeJobs(), j => j.date === H.day(E)), 'job') + ' today · ' + H.cnt(E.modeJobs(), j => j.date === H.day(E) && j.status === 'OPEN') + ' unassigned', tone: H.cnt(E.modeJobs(), j => j.date === H.day(E) && j.status === 'OPEN') ? 'warn' : 'ok' })); },
    needs: function(E,D,H,S){ return (E.kpis().filter(k => k.band === 'bad' || k.band === 'watch').filter(k => S.money || !/margin|cost|booked|closed|estimate|callback/i.test(k.k)).map(k => [k.band === 'bad' ? 'bad' : 'warn', (k.k + ': ' + k.v + ' · ' + k.n + (k.k === 'Unassigned' ? ' this week' : '')).replace(/(\d+) ([a-z]+)\(s\)/gi, (m, c, w) => c + ' ' + w + (c === '1' ? '' : 's')), ({ 'Dispatched unlicensed': 'licences', 'Permit gaps': 'worksheets', 'Callback cost': 'books', 'Callback rate': 'books', 'Unassigned': 'dispatch', 'Proof clean': 'field', 'Second-trip risk': 'truck', 'Overtime': 'money', 'Techs on the road': 'licences', 'Gross margin': 'books' })[k.k] || 'dispatch'])); },
    bus: function(E,D,H,S){ return (D.calls.filter(c => c.status !== 'ringing' || true).map(c => [String(c.when || '').replace(/^T\s*/, ''), (c.name || c.from) + ' called · ' + c.status + (c.reason ? ' · ' + c.reason : '')]).concat(D.jobs.filter(j => j.date === H.day(E) && (j.status === 'On site' || j.status === 'Closed')).map(j => [H.hm(j.start), (E.techName(j.techId) || 'A tech') + ' · ' + j.status.toLowerCase() + ' · ' + ((E.customerById(j.customerId) || {}).name || 'customer') + ' · ' + j.task]))); },
    glance: function(E,D,H,S){ return {
      lede: T(function(){ return ((function(){ var t = D.jobs.filter(j => j.date === H.day(E)); return H.n(t.length, 'job') + ' on the board today: ' + H.cnt(t, j => j.status === 'On site') + ' on site, ' + H.cnt(t, j => j.status === 'Scheduled') + ' scheduled, ' + H.cnt(t, j => j.status === 'OPEN') + ' with nobody on them. ' + H.n(H.cnt(D.calls, c => c.status === 'ringing'), 'call') + ' ringing.' + (S.money ? ' ' + H.money(E.weekRevenue(E.thisWeek(), 'assigned')) + ' booked this week, ' + H.money(E.weekRevenue(E.thisWeek(), 'closed')) + ' closed so far.' : ''); })()); }),
      numbers: [
        T(function(){ return ([H.cnt(D.jobs, j => j.date === H.day(E)), 'jobs today', 'dispatch']); }),
        T(function(){ return ([H.cnt(D.jobs, j => j.date === H.day(E) && j.status === 'On site'), 'on site now', 'field']); }),
        T(function(){ return ([H.cnt(D.jobs, j => j.date === H.day(E) && j.status === 'OPEN'), 'unassigned', 'dispatch']); }),
        T(function(){ return (S.money ? [H.money(E.weekRevenue(E.thisWeek(), 'closed')), 'closed this week', 'money'] : [H.cnt(D.calls, c => c.status === 'ringing'), 'calls ringing', 'switchboard']); })
      ],
      sections: [
        { title: "Who is working", empty: "Nobody is dispatched today.", right: "", rows: T(function(){ return (D.techs.filter(t => H.cnt(D.jobs, j => j.date === H.day(E) && j.techId === t.id)).map(t => { var mine = D.jobs.filter(j => j.date === H.day(E) && j.techId === t.id), on = mine.filter(j => j.status === 'On site')[0]; return ['field', t.name, t.trade + ' · ' + t.truck + ' · ' + H.n(mine.length, 'job') + ' today' + (on ? ' · on site at ' + ((E.customerById(on.customerId) || {}).name || 'a job') : '')]; })); }) || [] },
        { title: "The board, job by job", empty: "Nothing on the board today.", right: "", rows: T(function(){ return (E.modeJobs().filter(j => j.date === H.day(E)).sort((a, b) => a.start < b.start ? -1 : 1).map(j => ['dispatch', H.hm(j.start), ((E.customerById(j.customerId) || {}).name || 'Customer') + ' · ' + j.trade + ' · ' + j.status + (j.techId ? ' · ' + E.techName(j.techId) : '')])); }) || [] },
        { title: "Everything going on", empty: "", right: "", rows: T(function(){ return ([['switchboard', 'Phones', H.cnt(D.calls, c => c.status === 'ringing') + ' ringing · ' + H.cnt(D.calls, c => c.status === 'callback') + ' to call back'], ['licences', 'Licenses', E.cannotDispatch().length + ' techs blocked from dispatch'], ['worksheets', 'Permits', E.permitGaps().length + ' closed jobs missing a permit number'], ['truck', 'Truck stock', E.secondTripRisk(E.thisWeek()).length + ' jobs where the truck is missing a part'], ['plans', 'Service plans', D.memberships.length + ' members on a plan'], ['recruiting', 'Hiring', H.cnt(D.applicants, a => a.stage === 'Applied') + ' new applicants']]); }) || [] }
      ]
    }; },
    helper: { name: "Brian", role: "Your right hand · say it, he lines it up, you tap Do it", hello: "Tell Brian what you need: clock someone in, put a tech on a job, draft an estimate, ask for reviews.", ask: function(E,D,H,q){ return (E.askManual(q)); }, panel: function(el,E,H){ return (E.brian(el)); } }
  };
})();

/* THE FOUR MODULES ON THE HOME (Dec 2 2026, Anthony: "update the toolbelt showroom to have all 4 modules.
   Have it default to Restoration."). HVAC, Plumbing, Electrical and Restoration sit as a switch on the
   Birdseye home. The engine's Trade Switch does the work (Toolbelt.setTradeMode); this only puts the switch
   where the owner lands, gives the restoration rooms their live figures, and lays the floor plan and the dock
   out for the restoration shop when Restoration is on. Hand-added after convert.py — keep it on a re-run. */
(function(){
  var B = window.BIRDSEYE; if (!B) return;
  function TB(){ return window.Toolbelt; }
  function mode(){ try { return TB().tradeMode(); } catch (e) { return "restoration"; } }
  var short = { drying:"Drying", claims:"Claims", equipment:"Gear", moldradon:"Mold", packout:"Pack-out", oncall:"24-Hour" };
  (B.rooms || []).forEach(function(r){ if (short[r.k] && !r.short) r.short = short[r.k]; });

  function wet(D){ var n=0; (D.drylogs||[]).forEach(function(w){ (w.rooms||[]).forEach(function(r){ var l=r.readings||[]; if (l.length && l[l.length-1] > r.goal) n++; }); }); return n; }
  var F = B.figures = B.figures || {};
  F.drying = { money:false, source:"drylogs[].rooms[].readings vs goal", fn:function(E,D,H){ var w=wet(D); return [(D.drylogs||[]).length, 'job{s} drying · ' + w + (w===1?' room':' rooms') + ' still wet']; } };
  F.claims = { money:false, source:"claims[].docs", fn:function(E,D,H){ return [H.cnt(D.claims||[], function(c){ return Object.keys(c.docs||{}).some(function(k){ return !c.docs[k]; }); }), 'claim{s} missing paperwork']; } };
  F.equipment = { money:false, source:"equipment[].job", fn:function(E,D,H){ var e=D.equipment||[], out=H.cnt(e, function(u){ return !!u.job; }); return [out, (out===1?'unit':'units') + ' out on jobs · ' + (e.length-out) + ' on the shelf']; } };
  F.moldradon = { money:false, source:"mold[], radon[].level", fn:function(E,D,H){ var r=H.cnt(D.radon||[], function(x){ return x.level >= 4; }); return [(D.mold||[]).length, 'mold job{s} · ' + r + ' radon over 4.0']; } };
  F.packout = { money:false, source:"packout[].boxes[].n", fn:function(E,D,H){ var n=0; (D.packout||[]).forEach(function(p){ (p.boxes||[]).forEach(function(b){ n += b.n||0; }); }); return [n, '{box|boxes} in storage']; } };
  F.oncall = { money:false, source:"oncall.rota", fn:function(E,D,H){ var t=H.day(E), o=D.oncall||{}, r=(o.rota||[]).filter(function(x){ return x.from<=t && t<=x.to; })[0];
    return r ? [String(E.techName(r.who)||"").split(" ")[0], 'on call tonight'] : ['', 'nobody on the rota tonight']; } };

  var REST = {
    owner:    { plan:["oncall","dispatch","drying","claims","equipment","moldradon","packout","money"], small:["field","estimates","licences","approvals"],
                dock:["dispatch","drying","claims","money"], dockWide:["oncall","dispatch","fleetview","timeclock","drying","claims","equipment","moldradon","money","books"],
                prime:{ label:"Read today's drying log", href:"drying.html", room:"drying" } },
    office:   { plan:["oncall","switchboard","dispatch","drying","claims","estimates","packout","money"], small:["field","sign","hr","it"],
                dock:["oncall","dispatch","claims","timeclock"], dockWide:["oncall","switchboard","book","mail","dispatch","fleetview","timeclock","claims","estimates","money"],
                prime:{ label:"Take a 24-hour call", href:"oncall.html", room:"oncall" } },
    crewlead: { plan:["dispatch","timeclock","field","drying","equipment","moldradon","packout","oncall"], small:["approvals","sign","documents","masterlist"],
                dock:["dispatch","timeclock","field","drying"], dockWide:["dispatch","timeclock","field","drying","equipment","moldradon","packout","oncall","fleetview","calendar"],
                prime:{ label:"Read today's drying log", href:"drying.html", room:"drying" } },
    tech:     { plan:["field","timeclock","drying","equipment","dispatch","packout","sign","oncall"], small:["approvals","documents","masterlist","connect"],
                dock:["field","timeclock","drying","equipment"], dockWide:["field","timeclock","drying","equipment","dispatch","packout","sign","oncall","calendar","contacts"],
                prime:{ label:"Take today's readings", href:"drying.html", room:"drying" } }
  };
  Object.keys(REST).forEach(function(sk){ var s=B.seats[sk]; if (!s) return;
    ["plan","small","dock","dockWide","prime"].forEach(function(f){ var house=s[f];
      Object.defineProperty(s, f, { configurable:true, enumerable:true, get:function(){ return mode()==="restoration" ? REST[sk][f] : house; } }); }); });

  /* the switch itself, under the house name on the home */
  var MODS = ["hvac","plumbing","electrical","restoration"];
  var css = document.createElement("style");
  css.textContent = ".tb-mods{margin:2px 0 10px;padding:8px;border:1px solid var(--bs-rule);border-radius:14px;background:var(--bs-card);box-shadow:var(--bs-shadow)}"+
    ".tb-mods>b{display:block;margin:0 4px 7px;font:800 10px/1 var(--bs-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--bs-mut)}"+
    ".tb-mods>div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}"+
    ".tb-mod{appearance:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;padding:10px 6px;border-radius:10px;border:1px solid var(--bs-rule);background:var(--bs-paper);color:var(--bs-ink);font:400 17px/1 var(--bs-serif);text-transform:uppercase;letter-spacing:.02em;transition:transform .25s var(--bs-spring)}"+
    ".tb-mod i{font-style:normal;font-family:var(--bs-sans);color:var(--tc)}"+
    ".tb-mod span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
    ".tb-mod.on{background:var(--bs-red);border-color:var(--bs-red);color:#fff8ee;box-shadow:0 10px 24px -14px var(--bs-red2)}.tb-mod.on i{color:#fff8ee}"+
    ".tb-mod:active{transform:scale(.97)}"+
    ".tb-watch{display:flex;align-items:center;gap:8px;margin:8px 4px 2px;font:700 13.5px/1.2 var(--bs-sans);color:var(--bs-red2);text-decoration:none}.tb-watch i{font-style:normal;font-size:11px}"+
    "@media (max-width:560px){.tb-mods{padding:7px 6px}.tb-mods>div{gap:4px}.tb-mod{flex-direction:column;gap:4px;padding:8px 1px;font-size:11px;letter-spacing:-.01em}.tb-mod i{font-size:15px}}";
  document.head.appendChild(css);
  function bar(){
    var S=TB(); if (!S || !S.TRADE_MODS) return null; var cur=mode();
    var d=document.createElement("div"); d.className="tb-mods"; d.setAttribute("role","group"); d.setAttribute("aria-label","Trade module");
    d.innerHTML='<b>Trade module</b><div>'+MODS.map(function(k){ var m=S.TRADE_MODS[k];
      return '<button type="button" class="tb-mod'+(k===cur?' on':'')+'" data-mod="'+k+'" aria-pressed="'+(k===cur)+'" style="--tc:'+m.color+'"><i aria-hidden="true">'+m.ic+'</i><span>'+S.esc(m.name)+'</span></button>'; }).join("")+'</div>'+
      (cur==="restoration" ? '<a class="tb-watch" href="walkthrough.html"><i aria-hidden="true">&#9654;</i> Watch the restoration walkthrough</a>' : '');
    d.addEventListener("click", function(ev){ var b=ev.target.closest && ev.target.closest("[data-mod]"); if (!b) return;
      var k=b.getAttribute("data-mod"); if (k===mode()) return; S.setTradeMode(k); location.reload(); });
    return d;
  }
  function place(){ var h=document.getElementById("bsHome"); if (!h || h.querySelector(".tb-mods")) return;
    var b=bar(); if (!b) return; var top=h.querySelector(".bs-eyetop"); if (top && top.nextSibling) h.insertBefore(b, top.nextSibling); else h.insertBefore(b, h.firstChild); }
  new MutationObserver(place).observe(document.documentElement, { childList:true, subtree:true });
})();
/* THE NAV BAR LIKE MIKE'S (Dec 2 2026, 7:28 AM, Anthony: "I do not like the nav bar. please make it like mike's").
   The shell, its stylesheet and the bar settings now come straight from CompRes OS, so the bar works the same way:
   Birdseye in the center is Home, More on the right with the Kcounty.Media button, the office rooms together on the left,
   the laptop bar folds in three stages and swells under the mouse, it moves to any edge, and More's sections fold like blinds.
   Each seat's rooms are picked for that seat and for the trade that is on (Restoration or the other three).
   Hand-added after convert.py — keep it on a re-run. */
(function(){ var B = window.BIRDSEYE; if (!B || !B.seats) return;
  function mode(){ try { return window.Toolbelt.tradeMode(); } catch (e) { return "restoration"; } }
  B.nav = Object.assign({}, B.nav || {}, { wide: true, wideCount: 11, phone: 3, moreOpen: false, moreFolded: true,
    officeLeft: ["mail", "contacts", "calendar", "documents", "switchboard"] });
  B.centerHome = true;
  B.moreIcon = "icons/more-kcounty.svg";
  B.homeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 2.6 11.1h2.6v9.4h5.3v-6h3v6h5.3v-9.4h2.6z"/></svg>';
  if (!(B.rooms || []).some(function(r){ return r.k === "glance"; }))
    B.rooms.unshift({ k: "glance", label: "At a Glance", short: "Glance", wing: "command", href: "dashboard.html#glance", icon: "icons/command-center.svg", glyph: "◎", blurb: "Everything in the shop on one screen." });
  var SH = { equipment: "Equipment", timeclock: "Time Clock", records: "Records", switchboard: "Phones", fleetview: "Trucks", approvals: "Approvals" };
  (B.rooms || []).forEach(function(r){ if (SH[r.k]) r.short = SH[r.k]; });
  var RANK = {
    house: {
      owner:    ["dispatch", "switchboard", "money", "estimates", "calendar", "sign", "contacts", "records", "documents", "books", "fleetview", "hr", "approvals", "field"],
      office:   ["switchboard", "dispatch", "estimates", "calendar", "sign", "contacts", "money", "records", "documents", "hr", "fleetview", "approvals"],
      crewlead: ["dispatch", "timeclock", "field", "worksheets", "checkpoints", "truck", "calendar", "sign", "measure", "fleetview", "documents"],
      tech:     ["field", "timeclock", "worksheets", "truck", "checkpoints", "measure", "calendar", "sign", "dispatch", "documents"] },
    restoration: {
      owner:    ["oncall", "dispatch", "drying", "claims", "money", "calendar", "sign", "contacts", "estimates", "equipment", "moldradon", "books", "records", "documents"],
      office:   ["oncall", "switchboard", "claims", "estimates", "calendar", "sign", "contacts", "money", "dispatch", "records", "documents", "hr", "packout"],
      crewlead: ["dispatch", "drying", "equipment", "timeclock", "field", "moldradon", "packout", "oncall", "calendar", "sign"],
      tech:     ["field", "drying", "equipment", "timeclock", "moldradon", "packout", "oncall", "calendar", "sign"] } };
  function order(sk){ var S = B.seats[sk], sees = S.sees, all = sees === "*";
    var r = ["glance", "mail"].concat(RANK[mode() === "restoration" ? "restoration" : "house"][sk] || []);
    return r.filter(function(k, i, a){ return a.indexOf(k) === i && (all || k === "glance" || sees.indexOf(k) >= 0) && (B.rooms || []).some(function(x){ return x.k === k; }); }); }
  Object.keys(B.seats).forEach(function(sk){ var S = B.seats[sk];
    if (Array.isArray(S.sees)) ["glance", "mail"].forEach(function(k){ if (S.sees.indexOf(k) < 0) S.sees.push(k); });   /* "always have mail", as on Mike's */
    Object.defineProperty(S, "dock", { configurable: true, enumerable: true, get: function(){ return order(sk).slice(0, 3); } });
    Object.defineProperty(S, "dockWide", { configurable: true, enumerable: true, get: function(){ return order(sk); } }); });
  ["crewlead", "tech"].forEach(function(sk){ if (B.seats[sk]) B.seats[sk].officeLeft = ["mail", "calendar", "sign"]; });
  /* More lists every room: any section a room names gets a heading */
  B.wings = B.wings || [];
  (B.rooms || []).forEach(function(r){ if (r.wing && !B.wings.some(function(w){ return w.k === r.wing; }))
    B.wings.push({ k: r.wing, name: r.wing.replace(/-/g, " ").replace(/\b\w/g, function(c){ return c.toUpperCase(); }) }); });
})();

/* TOOLBELT AOS LOOKOUT V3 (Lane AOS Lookout, Dec 13 2026). Anthony, Dec 13 2026, 12:54 AM: "Everything we make from now on needs to be
   built with birds eye, and look out and function like this and be able to go back to anything ... I'm really concentrating on tool
   belt for one ... Everything else gets built like mine with the newest Birdseye version all departments included in More ... and
   also with the newest version of Lookout 3.0 just like mine". His Dec 8 name rule: "whatever AOS systems we upgrade to it will
   start with their name (Toolbelt AOS Lookout V2.0)", now V3. Supersedes "Lookout is off in this system" (Dec 1 2026).
   PLUMBER: like his office. A phone opens on Birdseye and a computer on Lookout until the person picks; the Birdseye | Lookout
   switch is on the top bar of both. Lookout: the department windows down both sides, the apps across the top, the "What is
   moving" line, and every room opens as a window you can move, size, maximize, snap and minimize (a phone fills the screen with it).
   More lists every room under its department. A home-screen app opened after a swipe-close starts fresh on Birdseye.
   GEEK SQUAD: everything comes from the one engine at aexpos.com/birdseye/ (the shell, ae-view-toggle, ae-lookout, ae-lookout-middle,
   ae-soft-feel, ae-lookout-windows, ae-fresh-start), never a copy here. Icon sets stay this office's own (iconBase). */
(function () {
  var B = window.BIRDSEYE; if (!B) return;
  var ENG = "https://aexpos.com/birdseye/";
  B.iconBase = "birdseye/iconsets/";
  B.nav = Object.assign({}, B.nav || {}, { middle: true, centerPads: true, foldAllTheWay: true });   /* the bar as it was (Nov 25 2026), now from the shared engine */
  B.brand = Object.assign({}, B.brand, { deskName: "Lookout" });
  B.viewToggle = { minWidth: 1000, phone: true, start: { phone: "plan", computer: "desktop", at: 761, since: "2026-12-13T00:00:00Z" } };
  B.lookout = { tile: "bs-cell", colw: 420, minWidth: 1000, hide: "#bsKick",
    logo: { light: "birdseye/os-icon.png", dark: "birdseye/os-icon.png" },
    rail: [
      { k: "mail", label: "Email", href: "mail.html", always: true },
      { k: "calendar", label: "Calendar", href: "calendar.html" },
      { k: "contacts", label: "Contacts", href: "contacts.html" },
      { k: "masterlist", label: "Master List", href: "masterlist.html" },
      { k: "records", label: "Records", href: "records.html" },
      { k: "documents", label: "Documents", href: "documents.html" },
      { k: "switchboard", label: "Phones", href: "switchboard.html" } ],
    middle: { source: "toolbelt", calendar: { href: "calendar.html", label: "Our calendar", height: 720 } } };
  function db() { try { return window.Toolbelt && window.Toolbelt.db ? window.Toolbelt.db() : null; } catch (e) { return null; } }
  function est(stage) { return function () { var d = db(); return d && Array.isArray(d.estimates) ? d.estimates.filter(function (e) { return e.stage === stage; }).length : null; }; }
  function jobs(status) { return function () { var d = db(); return d && Array.isArray(d.jobs) ? d.jobs.filter(function (j) { return j.status === status; }).length : null; }; }
  B.softFeel = { keepBar: true, mark: false, phoneFold: true,
    spine: [
      { k: "ask", label: "Ask", room: "approvals", wait: "waiting on your yes", color: "#ddc98f" },
      { k: "req", label: "Requested", room: "estimates", n: est("Requested"), wait: "estimates to write", one: "estimate to write", color: "#bccbdc" },
      { k: "quote", label: "Quoted", room: "estimates", n: est("Quoted"), wait: "quotes out", one: "quote out", color: "#c6d4bb" },
      { k: "sign", label: "Signing", room: "sign", wait: "out for signature", color: "#dccab0" },
      { k: "sched", label: "Scheduled", room: "dispatch", idle: true, n: jobs("Scheduled"), wait: "jobs scheduled", one: "job scheduled", color: "#b9cfca" },
      { k: "site", label: "On site", room: "field", idle: true, wait: "techs on site", one: "tech on site", color: "#d7bdb2" } ] };
  B.lookoutWindows = { name: "Toolbelt AOS Lookout V3", topName: "Lookout V3", only: true, minWidth: 1000, hide: ".crux-strip,#bsKick" };
  var top = true; try { top = window.top === window; } catch (e) { top = false; }
  if (!top) return;   /* a room inside a window is just the room */
  function add(id, src) { if (document.getElementById(id)) return; var s = document.createElement("script"); s.id = id; s.src = ENG + src; s.async = false; (document.head || document.documentElement).appendChild(s); }
  add("tbLookout", "ae-lookout.js?v=13");
  add("tbLookoutMid", "ae-lookout-middle.js?v=13");
  add("tbSoft", "ae-soft-feel.js?v=13");
  add("tbLkWin", "ae-lookout-windows.js?v=13");
})();

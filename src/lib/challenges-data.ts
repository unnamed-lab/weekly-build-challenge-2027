export type Platform = "Web" | "Mobile";
export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

export interface WeeklyChallenge {
  weekNumber: number;
  startDate: string; // ISO YYYY-MM-DD (Monday)
  endDate: string;   // ISO YYYY-MM-DD (Saturday)
  quarter: Quarter;
  title: string;
  platform: Platform;
  brief: string;
  caseStudy: string;
  mustHave: string[];
  dos: string[];
  donts: string[];
}

export const CHALLENGE_2027: WeeklyChallenge[] = [
  {
    weekNumber: 1,
    startDate: "2027-01-04",
    endDate: "2027-01-09",
    quarter: "Q1",
    title: "Hotel & Accommodation Booking Engine",
    platform: "Web",
    brief: "Search available stays by date and guest count, temporarily lock rooms at checkout, and manage reservations.",
    caseStudy: "Sonder / Airbnb — focus strictly on search availability and checkout locking, not host onboarding.",
    mustHave: [
      "Date-overlap exclusion queries",
      "10-minute HELD room lock before payment",
      "Itemized dynamic pricing (nightly, weekend, cleaning, tax)",
      "HELD -> CONFIRMED -> CANCELLED reservation state machine",
      "URL-synced search filters"
    ],
    dos: [
      "Enforce date-overlap constraints at the database level.",
      "Handle timezone boundaries in UTC date-only formats."
    ],
    donts: [
      "Build custom payment processing (use test-mode webhooks).",
      "Build host-guest live chat."
    ]
  },
  {
    weekNumber: 2,
    startDate: "2027-01-11",
    endDate: "2027-01-16",
    quarter: "Q1",
    title: "Hyperlocal Dispatch & Live Delivery Tracker",
    platform: "Mobile",
    brief: "Request an on-demand courier with upfront distance pricing and live map tracking until drop-off.",
    caseStudy: "Glovo / Chowdeck — focus on the active order lifecycle and rider telemetry.",
    mustHave: [
      "Address autocomplete with route polyline and distance fare estimation",
      "Strict state machine (SEARCHING -> RIDER_ASSIGNED -> PICKED_UP -> IN_TRANSIT -> DELIVERED)",
      "Live WebSocket or SSE rider tracking",
      "4-digit delivery PIN confirmation"
    ],
    dos: [
      "Build a dev Rider Simulator moving coordinates along the polyline every 3 seconds.",
      "Interpolate map marker motion smoothly."
    ],
    donts: [
      "Rack up paid Google Maps Directions bills (use Mapbox or OSRM).",
      "Build multi-stop routing."
    ]
  },
  {
    weekNumber: 3,
    startDate: "2027-01-18",
    endDate: "2027-01-23",
    quarter: "Q1",
    title: "High-Concurrency Event Ticketing & Gate Scanner",
    platform: "Web",
    brief: "Sell tiered event tickets during flash drops without overselling and validate signed QR passes at the door.",
    caseStudy: "Dice / Tix.africa — focus on atomic checkout inventory and sub-200ms gate scanning.",
    mustHave: [
      "Tiered stock caps with sale windows",
      "Atomic database stock decrementing under burst traffic",
      "Idempotent checkout keys",
      "Cryptographically signed QR passes",
      "Mobile camera /scan validator rejecting REDEEMED or forged codes"
    ],
    dos: [
      "Demo a 50-concurrent-request load test script against 5 remaining tickets proving zero oversells.",
      "Use integer currency units (cents/kobo) for all pricing math."
    ],
    donts: [
      "Encode raw unsigned JSON in QR codes.",
      "Build interactive stadium seat maps."
    ]
  },
  {
    weekNumber: 4,
    startDate: "2027-01-25",
    endDate: "2027-01-30",
    quarter: "Q1",
    title: "Multi-Tenant Client Portal & Milestone Invoicing",
    platform: "Web",
    brief: "Share project deliverables with clients, capture auditable milestone sign-offs, and generate invoices.",
    caseStudy: "Bonsai / Dubsado — focus on tenant isolation, approval audit logs, and financial math.",
    mustHave: [
      "Strict multi-tenant workspace isolation",
      "Expiring magic-link client access (no client password required)",
      "Immutable approval audit logs (timestamp, IP, feedback)",
      "Auto-generated print/PDF invoices from approved milestones"
    ],
    dos: [
      "Use integer cents/kobo for all financial calculations.",
      "Include a 1-click Demo Workspace button for immediate testing."
    ],
    donts: [
      "Use floating-point arithmetic for money.",
      "Expose sequential integer IDs in client-facing URLs."
    ]
  },
  {
    weekNumber: 5,
    startDate: "2027-02-01",
    endDate: "2027-02-06",
    quarter: "Q1",
    title: "Appointment Scheduling & Timezone Engine",
    platform: "Web",
    brief: "Let hosts define availability rules and let guests book conflict-free slots across timezones.",
    caseStudy: "Cal.com / Calendly — focus on slot generation math and double-booking prevention.",
    mustHave: [
      "Weekly availability rules, date overrides, and buffer times",
      "Dynamic slot computation in the visitor's local timezone",
      "Temporary slot reservation during form entry",
      "Downloadable .ics calendar invite attachment"
    ],
    dos: [
      "Store all timestamps in UTC while preserving the host's IANA timezone string for recurring rules.",
      "Enforce unique slot constraints at the database level."
    ],
    donts: [
      "Hardcode UTC offsets (which break during Daylight Saving Time shifts).",
      "Allow overlapping bookings via concurrent form submissions."
    ]
  },
  {
    weekNumber: 6,
    startDate: "2027-02-08",
    endDate: "2027-02-13",
    quarter: "Q1",
    title: "Offline-First Group Expense & Debt Splitter",
    platform: "Mobile",
    brief: "Log shared group expenses offline, sync seamlessly on reconnect, and compute minimal settlement transfers.",
    caseStudy: "Splitwise / Tricount — focus on local-first storage and debt-simplification graph logic.",
    mustHave: [
      "Local SQLite/WatermelonDB persistence with background sync queue",
      "Equal, exact, and percentage split modes",
      "Minimum-transaction debt simplification algorithm",
      "Itemized settlement history"
    ],
    dos: [
      "Use deterministic UUIDs generated client-side so offline-created records sync idempotently.",
      "Surface clear sync-status badges per expense."
    ],
    donts: [
      "Block UI interactions waiting for network confirmation.",
      "Use floating-point division without handling remainder cents."
    ]
  },
  {
    weekNumber: 7,
    startDate: "2027-02-15",
    endDate: "2027-02-20",
    quarter: "Q1",
    title: "Flash-Sale E-Commerce & Cart Reservation Engine",
    platform: "Web",
    brief: "Run timed product drops with reserved shopping carts, promo rule validation, and webhook order fulfillment.",
    caseStudy: "Shopify Drops / StockX — focus on cart reservation TTLs and promo stacking rules.",
    mustHave: [
      "Cart-level inventory holds with countdown timers and background expiry release",
      "Composable promo code engine (percentage, fixed, min-spend, usage cap)",
      "Order status timeline (PAID -> PACKED -> SHIPPED)"
    ],
    dos: [
      "Validate promo eligibility and final totals exclusively on the server right before payment intent creation.",
      "Automatically reclaim expired cart holds via a scheduled worker."
    ],
    donts: [
      "Trust client-submitted cart prices or discount amounts.",
      "Allow promo codes to reduce totals below zero."
    ]
  },
  {
    weekNumber: 8,
    startDate: "2027-02-22",
    endDate: "2027-02-27",
    quarter: "Q1",
    title: "Habit Streak & Local Accountability Tracker",
    platform: "Mobile",
    brief: "Track daily/weekly habits with timezone-safe streak calculations, freeze tokens, and visual heatmaps.",
    caseStudy: "Streaks / Habitica — focus on streak edge cases and local notification scheduling.",
    mustHave: [
      "Custom cadence rules (daily, X times/week, specific weekdays)",
      "Streak freeze and grace-day logic",
      "Local push reminders that auto-cancel once completed for the day",
      "90-day contribution heatmap"
    ],
    dos: [
      "Compute streak continuity dynamically from completion logs rather than a fragile mutable counter column.",
      "Anchor daily boundaries to the user's local calendar date."
    ],
    donts: [
      "Penalize users traveling across timezones by breaking streaks prematurely at UTC midnight.",
      "Require an internet connection to log daily completions."
    ]
  },
  {
    weekNumber: 9,
    startDate: "2027-03-01",
    endDate: "2027-03-06",
    quarter: "Q1",
    title: "Telemedicine Queue & Consultation Room",
    platform: "Web",
    brief: "Manage a live patient waiting queue, conduct video consultations, and issue verifiable digital prescriptions.",
    caseStudy: "Zocdoc / Kry — focus on role-based access, queue state, and structured clinical notes.",
    mustHave: [
      "Strict RBAC separating Patient and Doctor views",
      "Real-time waiting room position updates",
      "Embedded WebRTC/Daily video room",
      "Structured prescription builder exporting a watermarked PDF with verification ID"
    ],
    dos: [
      "Enforce server-side authorization ensuring patients can only access their own consultation records.",
      "Include a public /verify/[rxId] endpoint to validate prescription authenticity."
    ],
    donts: [
      "Build a raw WebRTC signaling server from scratch—use a managed SDK free tier.",
      "Expose patient medical notes in unauthenticated API responses."
    ]
  },
  {
    weekNumber: 10,
    startDate: "2027-03-08",
    endDate: "2027-03-13",
    quarter: "Q1",
    title: "Peer-to-Peer Equipment Rental & Deposit Ledger",
    platform: "Web",
    brief: "Rent high-value gear with date availability, refundable damage deposits, and check-in/out photo proofs.",
    caseStudy: "Fat Llama / Turo — focus on custody handoff states and deposit settlement.",
    mustHave: [
      "Multi-day rental calendar with blocked maintenance buffers",
      "Separate rental fee vs. security deposit authorization",
      "Mandatory condition photo upload at pickup and return",
      "Deposit release or partial claim workflow"
    ],
    dos: [
      "Model rental fee and security deposit as distinct ledger entries so partial claims are auditable.",
      "Timestamp and lock condition photos once a handoff stage is confirmed."
    ],
    donts: [
      "Allow transition to ACTIVE without pickup condition photos attached.",
      "Merge deposit holds into owner payout balances prematurely."
    ]
  },
  {
    weekNumber: 11,
    startDate: "2027-03-15",
    endDate: "2027-03-20",
    quarter: "Q1",
    title: "Restaurant Floor & Smart Waitlist Kiosk",
    platform: "Mobile",
    brief: "Seat walk-in diners based on party-to-table matching, live table turnover, and instant SMS/push alerts.",
    caseStudy: "OpenTable / Resy — focus on host-stand speed and table state transitions.",
    mustHave: [
      "Interactive floor table status (OPEN, SEATED, DIRTY, RESERVED)",
      "Party-size table matching algorithm",
      "Dynamic wait-time estimation",
      "One-tap Table Ready alert with 10-minute no-show expiry"
    ],
    dos: [
      "Optimize tap targets for tablet/large-phone portrait use with zero keyboard typing during seating.",
      "Track rolling average dining duration per party size for accurate wait estimates."
    ],
    donts: [
      "Build online food ordering or kitchen POS ticketing.",
      "Require multi-screen navigation to seat a walk-in party."
    ]
  },
  {
    weekNumber: 12,
    startDate: "2027-03-22",
    endDate: "2027-03-27",
    quarter: "Q1",
    title: "Applicant Tracking System (ATS) & Hiring Pipeline",
    platform: "Web",
    brief: "Publish public job boards, move candidates across hiring stages, and collect structured team scorecards.",
    caseStudy: "Ashby / Greenhouse — focus on pipeline state transitions and blind interviewer feedback.",
    mustHave: [
      "Public /jobs/[slug] application portal with PDF resume upload",
      "Stage progression (APPLIED -> SCREEN -> TECH -> OFFER -> HIRED/REJECTED)",
      "Blind interviewer scorecards (hidden until interviewer submits theirs)"
    ],
    dos: [
      "Serve resumes via short-lived signed URLs rather than public bucket links.",
      "Log every stage transition with actor and timestamp."
    ],
    donts: [
      "Build complex drag-and-drop animations at the expense of keyboard-accessible stage transitions.",
      "Expose internal recruiter notes on public candidate endpoints."
    ]
  },
  {
    weekNumber: 13,
    startDate: "2027-03-29",
    endDate: "2027-04-03",
    quarter: "Q1",
    title: "SaaS Subscription & Prorated Billing Portal",
    platform: "Web",
    brief: "Handle multi-tier SaaS subscriptions with mid-cycle upgrades, proration math, and failed-payment retries.",
    caseStudy: "Stripe Billing / Paddle — focus on subscription lifecycle state machines and webhook idempotency.",
    mustHave: [
      "Monthly/annual plan switching with exact day-level proration calculation",
      "TRIALING -> ACTIVE -> PAST_DUE -> CANCELED state machine",
      "Simulated dunning retry schedule",
      "Webhook event log deduplicated by event ID"
    ],
    dos: [
      "Make every webhook handler strictly idempotent so duplicate deliveries never double-extend billing periods.",
      "Display an itemized proration preview before confirming plan upgrades."
    ],
    donts: [
      "Rely on client redirects after checkout to activate subscription entitlements.",
      "Use floating-point math for prorated credit calculations."
    ]
  },
  {
    weekNumber: 14,
    startDate: "2027-04-05",
    endDate: "2027-04-10",
    quarter: "Q2",
    title: "Double-Entry Escrow & Multi-Currency Wallet",
    platform: "Web",
    brief: "Hold buyer funds in neutral escrow and release payouts upon milestone verification using double-entry accounting.",
    caseStudy: "Wise / Escrow.com — focus on immutable ledger integrity and dispute resolution states.",
    mustHave: [
      "Double-entry journal table where every transaction balances (SUM(debits) == SUM(credits))",
      "Idempotency key headers on all transfer endpoints",
      "FUNDED -> IN_REVIEW -> RELEASED / DISPUTED escrow states"
    ],
    dos: [
      "Derive account balances from ledger entries or verify against a materialized balance inside a serializable transaction.",
      "Enforce database check constraints preventing negative wallet balances."
    ],
    donts: [
      "Ever UPDATE or DELETE posted financial ledger rows—use compensating reversal entries.",
      "Allow concurrent withdrawals to race past available funds."
    ]
  },
  {
    weekNumber: 15,
    startDate: "2027-04-12",
    endDate: "2027-04-17",
    quarter: "Q2",
    title: "Live Auction & Anti-Sniping Bidding Engine",
    platform: "Web",
    brief: "Run real-time timed auctions with automatic proxy bidding and anti-sniping timer extensions.",
    caseStudy: "Bring a Trailer / eBay — focus on low-latency bid broadcasting and race-condition safety.",
    mustHave: [
      "Real-time bid feed and countdown timer via WebSockets/SSE",
      "Anti-sniping rule (any bid in the final 2 minutes resets timer to 2:00)",
      "Automated proxy max-bid engine",
      "Server-authoritative clock sync"
    ],
    dos: [
      "Serialize bid placement per auction ID at the database level so concurrent bids never violate minimum increments.",
      "Broadcast the authoritative server end timestamp on every timer extension."
    ],
    donts: [
      "Trust the client's local system clock to determine if an auction has ended.",
      "Expose a bidder's secret proxy max-bid amount to other users."
    ]
  },
  {
    weekNumber: 16,
    startDate: "2027-04-19",
    endDate: "2027-04-24",
    quarter: "Q2",
    title: "Commuter Transit & Geofenced Arrival Alert",
    platform: "Mobile",
    brief: "Compare multi-leg transit routes, cache schedules offline, and trigger wake-up alerts near destination stops.",
    caseStudy: "Citymapper / Moovit — focus on route step clarity and background geofencing.",
    mustHave: [
      "Multi-route comparison (fastest vs. fewest transfers)",
      "Step-by-step transit timeline",
      "Offline schedule storage",
      "Background geofence alert triggered within 500m of the target drop-off stop"
    ],
    dos: [
      "Pre-seed realistic city transit stops and routes so the app works reliably anywhere during demos.",
      "Include a simulated route-playback mode to trigger geofence alerts indoors."
    ],
    donts: [
      "Poll GPS continuously at maximum accuracy when stationary—use significant-location or geofence APIs.",
      "Fail silently if background location permissions are denied."
    ]
  },
  {
    weekNumber: 17,
    startDate: "2027-04-26",
    endDate: "2027-05-01",
    quarter: "Q2",
    title: "Multiplayer Collaborative Sticky-Note Canvas",
    platform: "Web",
    brief: "Brainstorm on an infinite 2D canvas with live multiplayer cursors, sticky notes, and real-time sync.",
    caseStudy: "FigJam / Miro — focus on spatial pan/zoom math and ephemeral presence.",
    mustHave: [
      "Smooth infinite pan and zoom (transform: translate/scale)",
      "Live multiplayer cursor positions with user badges",
      "Create, edit, and move sticky notes synced via WebSockets",
      "Export board to PNG or JSON"
    ],
    dos: [
      "Throttle cursor broadcast events to ~20-30Hz and interpolate remote cursor movement on the client.",
      "Convert screen pointer coordinates cleanly into world-space canvas coordinates."
    ],
    donts: [
      "Write every mouse-move coordinate to your primary SQL database—keep ephemeral presence in memory or Redis.",
      "Re-render the entire DOM tree on every single cursor tick."
    ]
  },
  {
    weekNumber: 18,
    startDate: "2027-05-03",
    endDate: "2027-05-08",
    quarter: "Q2",
    title: "Net-Worth & Dividend Portfolio Analytics",
    platform: "Web",
    brief: "Track equities, fixed income, and cash holdings with time-weighted returns and dividend income calendars.",
    caseStudy: "Kubera / Snowball Analytics — focus on financial return formulas and CSV ingestion.",
    mustHave: [
      "Bulk CSV trade importer with row-level validation preview",
      "Asset allocation breakdown",
      "Projected 12-month dividend calendar based on yield and payout frequency",
      "Multi-currency normalization toggle"
    ],
    dos: [
      "Separate raw transaction history (BUY, SELL, DIVIDEND) from computed current holdings.",
      "Cache ticker prices with a TTL to stay within rate limits."
    ],
    donts: [
      "Hit rate-limited public stock APIs synchronously on every page load.",
      "Import malformed CSV rows without showing line-by-line error feedback."
    ]
  },
  {
    weekNumber: 19,
    startDate: "2027-05-10",
    endDate: "2027-05-15",
    quarter: "Q2",
    title: "Strength Workout Logger & Progressive Overload App",
    platform: "Mobile",
    brief: "Log gym sets offline, run background rest timers, and visualize estimated 1RM and volume trends.",
    caseStudy: "Strong / Hevy — focus on fast in-gym UX and background timer reliability.",
    mustHave: [
      "Reusable workout templates",
      "Inline previous-session weight/rep reference per set",
      "Epley/Brzycki estimated 1RM calculator",
      "Local notification when rest timer finishes while app is backgrounded",
      "Exercise volume charts"
    ],
    dos: [
      "Persist active workout state locally on every keystroke so accidental app kills never lose logged sets.",
      "Store timer target end timestamps rather than decrementing an in-memory counter."
    ],
    donts: [
      "Require an internet connection to start, log, or finish a workout session.",
      "Force multi-tap modals to adjust weight or reps between sets."
    ]
  },
  {
    weekNumber: 20,
    startDate: "2027-05-17",
    endDate: "2027-05-22",
    quarter: "Q2",
    title: "Incident Response & On-Call Paging Dashboard",
    platform: "Web",
    brief: "Ingest service alerts, deduplicate noisy bursts, escalate unacknowledged incidents, and update a status page.",
    caseStudy: "PagerDuty / Better Stack — focus on alert grouping and escalation timers.",
    mustHave: [
      "Webhook alert ingestion with fingerprint deduplication (grouping identical alerts into one incident)",
      "TRIGGERED -> ACKNOWLEDGED -> RESOLVED lifecycle",
      "Timed escalation policy if unacknowledged after 5 minutes",
      "Public /status page"
    ],
    dos: [
      "Calculate Mean Time to Acknowledge (MTTA) and Mean Time to Resolve (MTTR) metrics from incident timestamps.",
      "Support an active on-call rotation schedule lookup."
    ],
    donts: [
      "Send duplicate notifications when an external monitor fires 100 identical errors in 10 seconds.",
      "Expose internal stack traces or webhook secrets on the public status page."
    ]
  },
  {
    weekNumber: 21,
    startDate: "2027-05-24",
    endDate: "2027-05-29",
    quarter: "Q2",
    title: "Rotating Savings Pool (Ajo/Esusu) & Pot Manager",
    platform: "Mobile",
    brief: "Manage group rotating savings circles with automated payout order, contribution tracking, and vault locks.",
    caseStudy: "PiggyVest / Monzo Pots — focus on cycle accountability and payout scheduling.",
    mustHave: [
      "Fixed-member savings circle with transparent payout rotation schedule",
      "Per-cycle contribution status (PAID, PENDING, LATE)",
      "Automated payout eligibility check requiring 100% cycle funding",
      "Immutable group activity feed"
    ],
    dos: [
      "Enforce strict state rules preventing payout release if any member's cycle contribution is unsettled.",
      "Use integer currency units and auditable ledger records for every contribution and payout."
    ],
    donts: [
      "Allow group admins to silently reorder payout slots after Cycle 1 has started.",
      "Allow members to exit a circle mid-cycle after receiving an early payout."
    ]
  },
  {
    weekNumber: 22,
    startDate: "2027-05-31",
    endDate: "2027-06-05",
    quarter: "Q2",
    title: "Freight & Cargo Rate Quoting Engine",
    platform: "Web",
    brief: "Calculate multi-leg shipping quotes using dimensional weight rules, zone matrices, and itemized surcharges.",
    caseStudy: "Flexport / Freightos — focus on pricing rule engines and formal PDF quote generation.",
    mustHave: [
      "Chargeable weight calculator (MAX(actual_weight, volumetric_weight))",
      "Origin-destination zone rate matrix",
      "Fuel, customs, and fragile-handling surcharges",
      "7-day expiring quote link with downloadable PDF"
    ],
    dos: [
      "Version your rate tables so historical quotes never change retroactively when base tariffs update.",
      "Display the exact dimensional weight formula breakdown on the quote."
    ],
    donts: [
      "Hardcode tariff rates inside frontend components.",
      "Allow expired quotes to be converted into active shipments."
    ]
  },
  {
    weekNumber: 23,
    startDate: "2027-06-07",
    endDate: "2027-06-12",
    quarter: "Q2",
    title: "Live Match Scoreboard & Play-by-Play Ticker",
    platform: "Web",
    brief: "Broadcast live match events, dynamically recalculate league standings, and support a spoiler-free mode.",
    caseStudy: "FotMob / SofaScore — focus on real-time event streaming and derived standings.",
    mustHave: [
      "Live match simulator pushing goals, cards, and substitutions via SSE",
      "Automatic live league table recalculation (points, goal difference, head-to-head)",
      "Global Hide Scores spoiler-free toggle"
    ],
    dos: [
      "Derive league standings deterministically from completed and live match results.",
      "Persist the spoiler-free preference across page reloads."
    ],
    donts: [
      "Require manual page refreshes to see score updates or live table shifts.",
      "Leak live scores in document page titles when spoiler-free mode is active."
    ]
  },
  {
    weekNumber: 24,
    startDate: "2027-06-14",
    endDate: "2027-06-19",
    quarter: "Q2",
    title: "Offline Field Inspection & Audit App",
    platform: "Mobile",
    brief: "Complete branching site inspection checklists offline with geotagged photos and generate compliance reports.",
    caseStudy: "SafetyCulture / iAuditor — focus on dynamic form schemas and offline media queueing.",
    mustHave: [
      "JSON-driven dynamic checklist renderer with conditional follow-up questions (e.g., If Failed -> require photo + note)",
      "Client-side image compression",
      "GPS coordinate stamping",
      "Resumable background upload queue"
    ],
    dos: [
      "Compress photos on-device before queueing so cellular uploads don't stall on 12MB raw images.",
      "Allow inspections to be exported as a structured summary report."
    ],
    donts: [
      "Store base64 image blobs inside SQLite text columns—save file URIs on disk.",
      "Allow marking an inspection complete while required conditional evidence is missing."
    ]
  },
  {
    weekNumber: 25,
    startDate: "2027-06-21",
    endDate: "2027-06-26",
    quarter: "Q2",
    title: "Real-Time Collaborative Markdown Editor",
    platform: "Web",
    brief: "Co-edit structured Markdown documents simultaneously with conflict-free merging and version snapshots.",
    caseStudy: "HackMD / Notion — focus on CRDT synchronization and document history.",
    mustHave: [
      "Conflict-free simultaneous editing using Yjs or Automerge over WebSockets",
      "Live participant avatar presence",
      "Named version history snapshots with visual text diff",
      "Read-only public share link"
    ],
    dos: [
      "Debounce binary CRDT state persistence to PostgreSQL or object storage every few seconds rather than every keystroke.",
      "Sanitize rendered Markdown HTML to prevent XSS."
    ],
    donts: [
      "Implement naive last-write-wins UPDATE queries—they silently overwrite concurrent edits.",
      "Allow read-only share tokens to mutate the underlying WebSocket room."
    ]
  },
  {
    weekNumber: 26,
    startDate: "2027-06-28",
    endDate: "2027-07-03",
    quarter: "Q2",
    title: "B2B Invoice Factoring & Yield Marketplace",
    platform: "Web",
    brief: "Submit verified B2B invoices for early liquidity and let investors fund fractional slices at discount yields.",
    caseStudy: "Pipe / MarketFinance — focus on fractional allocation math and settlement waterfalls.",
    mustHave: [
      "Invoice verification workflow with face value, due date, and discount rate",
      "Fractional investor bidding until 100% funded (race-safe)",
      "Annualized yield calculator",
      "Automated repayment waterfall upon debtor settlement"
    ],
    dos: [
      "Prevent over-funding above 100% of invoice face value using row-level database locks.",
      "Use integer cents for all bid allocations and yield distributions."
    ],
    donts: [
      "Allow fractional bids smaller than your defined minimum lot size.",
      "Disburse funds to the seller before the invoice reaches 100% funding."
    ]
  },
  {
    weekNumber: 27,
    startDate: "2027-07-05",
    endDate: "2027-07-10",
    quarter: "Q3",
    title: "Webhook Relay, Inspector & Retry Engine",
    platform: "Web",
    brief: "Receive, inspect, sign, and reliably deliver webhooks with exponential backoff retries and manual replay.",
    caseStudy: "Svix / Hookdeck — focus on delivery guarantees and payload observability.",
    mustHave: [
      "Unique ingestion endpoints capturing headers, body, and IP",
      "Outbound delivery signed with HMAC-SHA256 signature headers",
      "Exponential backoff retry queue (10s, 1m, 5m) on non-2xx responses",
      "1-click payload replay"
    ],
    dos: [
      "Include a verification code snippet on the dashboard showing receivers how to validate the HMAC signature.",
      "Log full request/response headers, status codes, and latency for every delivery attempt."
    ],
    donts: [
      "Execute outbound HTTP webhook calls synchronously inside the ingestion request lifecycle.",
      "Follow arbitrary redirects to internal network addresses."
    ]
  },
  {
    weekNumber: 28,
    startDate: "2027-07-12",
    endDate: "2027-07-17",
    quarter: "Q3",
    title: "Feature Flag & Deterministic Rollout Engine",
    platform: "Web",
    brief: "Toggle features dynamically, run deterministic percentage rollouts, and target user segments via a fast API.",
    caseStudy: "LaunchDarkly / Flagsmith — focus on consistent hashing and auditability.",
    mustHave: [
      "Boolean and multivariate flags per environment (dev, staging, prod)",
      "Deterministic percentage rollout (hash(flagKey + userId) % 100) so a user never flickers between states",
      "Attribute targeting rules",
      "Immutable change audit log"
    ],
    dos: [
      "Serve flag evaluation configs from an in-memory or Redis cache with sub-20ms response times.",
      "Provide a live Rule Playground UI to test how specific user attributes evaluate."
    ],
    donts: [
      "Use Math.random() for percentage rollouts—users will flip states on every refresh.",
      "Allow production flag mutations without recording who changed what and when."
    ]
  },
  {
    weekNumber: 29,
    startDate: "2027-07-19",
    endDate: "2027-07-24",
    quarter: "Q3",
    title: "Podcast Player & Audio Clip Extractor",
    platform: "Mobile",
    brief: "Stream episodes with offline downloads, interactive chapter markers, and 30-second shareable clip trimming.",
    caseStudy: "Overcast / Snipd — focus on audio state persistence and client-side clip selection.",
    mustHave: [
      "RSS feed parser",
      "Background audio playback with lock-screen controls",
      "Playback position resume across restarts",
      "Interactive waveform scrubber allowing users to mark start/end timestamps and export/share a clip link"
    ],
    dos: [
      "Persist playback progress locally every 5 seconds while audio is playing.",
      "Support playback speed adjustment (1x, 1.25x, 1.5x, 2x)."
    ],
    donts: [
      "Re-download entire MP3 files on every seek—ensure HTTP Range requests are supported.",
      "Stop audio playback when the user switches apps or locks their screen."
    ]
  },
  {
    weekNumber: 30,
    startDate: "2027-07-26",
    endDate: "2027-07-31",
    quarter: "Q3",
    title: "Link Shortener with Edge Rules & Analytics",
    platform: "Web",
    brief: "Create custom short links with device/geo redirects, expiration rules, and privacy-safe click analytics.",
    caseStudy: "Dub.co / Bitly — focus on redirect latency and non-blocking analytics ingestion.",
    mustHave: [
      "Collision-free Base62 slug generation plus custom aliases",
      "Password protection and expiration timestamps",
      "Conditional redirect rules (iOS vs. Android vs. Desktop)",
      "Time-series click charts by country, referrer, and device"
    ],
    dos: [
      "Fire analytics writes asynchronously after returning the 302 redirect so redirect latency stays ultra-low.",
      "Validate destination URLs to block javascript: or data: URI schemes."
    ],
    donts: [
      "Store raw visitor IP addresses in your analytics table—hash IP + userAgent + dailySalt for unique counts.",
      "Allow custom slugs that collide with reserved application routes (/dashboard, /api)."
    ]
  },
  {
    weekNumber: 31,
    startDate: "2027-08-02",
    endDate: "2027-08-07",
    quarter: "Q3",
    title: "Async Video Screen-Message & Review Hub",
    platform: "Web",
    brief: "Record or upload screen/camera videos via chunked uploads and collaborate with timestamped comments.",
    caseStudy: "Loom — focus on resilient large-file uploads and time-synced playback UI.",
    mustHave: [
      "Browser MediaRecorder capture (screen + mic) or drag-and-drop MP4 upload",
      "Presigned multipart upload directly to S3/R2",
      "Clickable timestamped comments (01:24) that seek the player",
      "Playback speed (1x-2x) and view counter"
    ],
    dos: [
      "Stream uploads directly to object storage using presigned URLs instead of piping gigabytes through your API server.",
      "Render comment markers directly along the video progress scrubber."
    ],
    donts: [
      "Block video playback on heavy server-side transcoding if the browser already recorded H.264/WebM.",
      "Allow unauthenticated deletion of uploaded video objects."
    ]
  },
  {
    weekNumber: 32,
    startDate: "2027-08-09",
    endDate: "2027-08-14",
    quarter: "Q3",
    title: "API Key Manager & Usage-Based Metering Gateway",
    platform: "Web",
    brief: "Issue scoped API keys, enforce sliding-window rate limits, and meter billable API usage per tenant.",
    caseStudy: "Unkey / Lago — focus on key security, rate-limiting algorithms, and usage aggregation.",
    mustHave: [
      "Prefix-indexed, SHA-256 hashed API keys (shown in plaintext only once at creation)",
      "Permission scopes (read:data, write:data)",
      "Sliding-window rate limiter returning 429 plus Retry-After headers",
      "Daily usage rollup chart"
    ],
    dos: [
      "Store a visible 8-character key prefix (sk_live_9f8a...) alongside the cryptographic hash for fast lookup and UI display.",
      "Support instant key revocation with immediate cache invalidation."
    ],
    donts: [
      "Store raw API keys in plaintext in your database.",
      "Log full Authorization headers in application request logs."
    ]
  },
  {
    weekNumber: 33,
    startDate: "2027-08-16",
    endDate: "2027-08-21",
    quarter: "Q3",
    title: "Spaced-Repetition Flashcard & Code Deck App",
    platform: "Mobile",
    brief: "Study technical flashcards offline using the SM-2 spaced-repetition algorithm with syntax-highlighted code blocks.",
    caseStudy: "Anki / Quizlet — focus on scheduling math and offline-first study sessions.",
    mustHave: [
      "SuperMemo-2 (SM-2) interval and ease-factor scheduling (Again, Hard, Good, Easy)",
      "Markdown plus syntax-highlighted code rendering on cards",
      "Offline review queue",
      "Daily due-card counter and retention stats"
    ],
    dos: [
      "Pre-load a 30-card System Design & SQL deck on first launch so reviewers can test immediately.",
      "Display the projected next review interval above each rating button."
    ],
    donts: [
      "Require network requests between flipping cards during a study session.",
      "Reset a card's ease factor below the SM-2 floor (1.3)."
    ]
  },
  {
    weekNumber: 34,
    startDate: "2027-08-23",
    endDate: "2027-08-28",
    quarter: "Q3",
    title: "Conditional Logic Form Builder & Submission Hub",
    platform: "Web",
    brief: "Build multi-step forms with branching skip logic, spam protection, and instant CSV/webhook exports.",
    caseStudy: "Tally / Typeform — focus on recursive JSON form schemas and conditional evaluation.",
    mustHave: [
      "JSON-schema form builder supporting text, select, rating, and file fields",
      "Branching visibility rules (if Q1 == \"Enterprise\" show Q4)",
      "Public submission renderer",
      "Tabular responses view with CSV export and webhook trigger"
    ],
    dos: [
      "Share the exact same conditional rule evaluator function between the client form UI and server submission validator.",
      "Protect public submission endpoints with rate limiting and honeypot fields."
    ],
    donts: [
      "Enforce required: true on fields that were hidden by branching logic.",
      "Allow circular conditional dependencies between questions."
    ]
  },
  {
    weekNumber: 35,
    startDate: "2027-08-30",
    endDate: "2027-09-04",
    quarter: "Q3",
    title: "Uptime Probe & SSL Certificate Monitor",
    platform: "Web",
    brief: "Monitor HTTP endpoints on a schedule, track p95 latency, inspect SSL expiry, and trigger outage alerts.",
    caseStudy: "Better Stack / UptimeRobot — focus on probe scheduling and time-series metrics.",
    mustHave: [
      "Configurable HTTP monitors (method, expected status, timeout)",
      "Background worker executing checks every 60 seconds",
      "TLS certificate expiration parser",
      "24-hour uptime percentage and p95 response-time chart",
      "Webhook or email alert on state change (UP <-> DOWN)"
    ],
    dos: [
      "Require 2 consecutive failed probes from distinct checks before flipping status to DOWN to prevent false alarms.",
      "Record DNS, TCP, TLS, and TTFB timing breakdowns."
    ],
    donts: [
      "Let slow target endpoints hang your worker—enforce strict 5-second request timeouts.",
      "Allow monitoring of private/internal RFC1918 IP ranges."
    ]
  },
  {
    weekNumber: 36,
    startDate: "2027-09-06",
    endDate: "2027-09-11",
    quarter: "Q3",
    title: "Digital Asset Management (DAM) & Brand Kit Hub",
    platform: "Web",
    brief: "Organize team media assets with automated WebP transformations, color extraction, and expiring share links.",
    caseStudy: "Frontify / Cloudinary — focus on media metadata extraction and transformation pipelines.",
    mustHave: [
      "Direct-to-storage upload with automatic thumbnail and WebP generation",
      "Dominant hex color palette extraction",
      "Search by tag, file type, or hex color similarity",
      "Expiring password-protected collection share links"
    ],
    dos: [
      "Process image resizing and color extraction asynchronously in a background job after upload completes.",
      "Extract and display image dimensions, file size, and MIME metadata."
    ],
    donts: [
      "Serve original 8MB PNGs inside the asset grid gallery—serve optimized thumbnails.",
      "Trust client-reported file extensions without inspecting magic bytes."
    ]
  },
  {
    weekNumber: 37,
    startDate: "2027-09-13",
    endDate: "2027-09-18",
    quarter: "Q3",
    title: "Offline Voice Memo & Structured Note Extractor",
    platform: "Mobile",
    brief: "Record voice notes offline, transcribe them asynchronously, and extract structured action items and tags.",
    caseStudy: "AudioPen / Otter — focus on resilient audio capture and structured post-processing.",
    mustHave: [
      "Offline audio recording with live decibel waveform visualizer",
      "Automatic upload and transcription queue on reconnect",
      "Structured output separating raw transcript, bullet summary, and extracted action items",
      "Full-text search"
    ],
    dos: [
      "Keep the local audio file intact until transcription succeeds so users can manually retry failed jobs.",
      "Allow tap-to-toggle completion on extracted action items."
    ],
    donts: [
      "Lose recorded audio if the app backgrounds or receives a phone call mid-recording.",
      "Block recording new memos while a previous upload is queued."
    ]
  },
  {
    weekNumber: 38,
    startDate: "2027-09-20",
    endDate: "2027-09-25",
    quarter: "Q3",
    title: "Public Product Roadmap & Changelog Portal",
    platform: "Web",
    brief: "Collect feature requests with duplicate prevention, manage roadmap statuses, and publish Markdown changelogs.",
    caseStudy: "Canny / Linear — focus on vote integrity and clean embeddable changelog UX.",
    mustHave: [
      "Feature request board with 1-vote-per-user constraint",
      "Status workflow (UNDER_REVIEW -> PLANNED -> IN_PROGRESS -> SHIPPED)",
      "Rich Markdown changelog tied to shipped items",
      "Lightweight <script> embeddable What's New badge"
    ],
    dos: [
      "Enforce a composite unique index (user_id, post_id) on the votes table to guarantee vote integrity.",
      "Surface similar existing posts while a user types a new feature title."
    ],
    donts: [
      "Build a bloated rich-text WYSIWYG editor—clean Markdown with live preview is faster and sharper.",
      "Allow unauthenticated vote manipulation via repeated API calls."
    ]
  },
  {
    weekNumber: 39,
    startDate: "2027-09-27",
    endDate: "2027-10-02",
    quarter: "Q3",
    title: "Cron Job & Dead-Man's-Switch Monitor",
    platform: "Web",
    brief: "Monitor scheduled background scripts via heartbeat pings and alert teams when a job misses its schedule or grace window.",
    caseStudy: "Healthchecks.io / Cronitor — focus on cron expression parsing and deadline calculation.",
    mustHave: [
      "Unique /ping/[uuid] endpoints supporting /start and /fail suffixes",
      "Cron expression parser computing next_expected_at + grace_period",
      "Background sweeper flagging overdue jobs as LATE/DOWN",
      "Job duration history chart"
    ],
    dos: [
      "Compute and store the exact next_deadline_at timestamp on every successful ping so the sweeper query is a simple indexed timestamp comparison.",
      "Display human-readable cron descriptions (e.g., Every weekday at 02:00 UTC)."
    ],
    donts: [
      "Re-parse cron expressions across thousands of monitors on every second tick.",
      "Require heavy authentication headers on lightweight curl heartbeat pings."
    ]
  },
  {
    weekNumber: 40,
    startDate: "2027-10-04",
    endDate: "2027-10-09",
    quarter: "Q4",
    title: "Citation-Backed RAG Document Q&A Engine",
    platform: "Web",
    brief: "Upload PDFs, index semantic chunks, and answer questions with streaming responses and clickable page citations.",
    caseStudy: "NotebookLM / Perplexity — focus on chunking strategy, hybrid retrieval, and citation grounding.",
    mustHave: [
      "PDF text extraction preserving page numbers",
      "Overlapping chunking plus vector embeddings (pgvector)",
      "Hybrid search (vector similarity plus keyword rank)",
      "Streaming SSE answers with inline [Page X] citations highlighting source chunks"
    ],
    dos: [
      "Instruct the model strictly to answer only from retrieved chunks and cite chunk IDs, returning \"Not found in documents\" when confidence is low.",
      "Show ingestion status progress (Parsing -> Chunking -> Embedding -> Ready)."
    ],
    donts: [
      "Stuff entire 100-page PDFs into a single prompt context window.",
      "Fabricate page numbers when a claim isn't grounded in the retrieved context."
    ]
  },
  {
    weekNumber: 41,
    startDate: "2027-10-11",
    endDate: "2027-10-16",
    quarter: "Q4",
    title: "LLM Prompt Evaluation & Regression Bench",
    platform: "Web",
    brief: "Run prompt versions against golden test datasets, compare outputs side-by-side, and track latency and token cost.",
    caseStudy: "Braintrust / LangSmith — focus on reproducible eval runs and deterministic assertions.",
    mustHave: [
      "Versioned prompt templates with {{variable}} interpolation",
      "Golden JSON/CSV test-case runner",
      "Deterministic assertions (contains, valid_json, max_tokens) plus LLM-as-judge rubric score",
      "Side-by-side run diff comparing accuracy, p95 latency, and cost"
    ],
    dos: [
      "Execute dataset test cases with bounded concurrency (e.g., 5 workers) and live progress updates.",
      "Record exact model name, temperature, token counts, and estimated USD cost per row."
    ],
    donts: [
      "Run 100 sequential LLM API calls inside a single blocking HTTP request.",
      "Overwrite previous prompt versions when saving edits—create immutable version snapshots."
    ]
  },
  {
    weekNumber: 42,
    startDate: "2027-10-18",
    endDate: "2027-10-23",
    quarter: "Q4",
    title: "AI Receipt OCR & Expense Categorizer",
    platform: "Mobile",
    brief: "Snap photos of paper receipts, extract structured merchant/tax/line-item JSON, and flag low-confidence fields.",
    caseStudy: "Expensify / Ramp — focus on camera UX, schema validation, and human-in-the-loop correction.",
    mustHave: [
      "Camera capture with perspective/crop preview",
      "Vision-LLM extraction into strict JSON schema (merchant, date, currency, tax, line items)",
      "Confidence warning badges on uncertain fields",
      "Editable review form plus CSV export"
    ],
    dos: [
      "Validate extracted totals against SUM(line_items) + tax and highlight discrepancies automatically.",
      "Store the original receipt image alongside the structured expense record."
    ],
    donts: [
      "Auto-submit extracted expenses without allowing the user to review and edit parsed fields.",
      "Fail on multi-currency receipts by hardcoding a single currency symbol."
    ]
  },
  {
    weekNumber: 43,
    startDate: "2027-10-25",
    endDate: "2027-10-30",
    quarter: "Q4",
    title: "Approval-Gated AI Support Triage Agent",
    platform: "Web",
    brief: "Classify incoming support tickets, draft knowledge-base replies, and route low-confidence drafts to human agents.",
    caseStudy: "Intercom Fin / Zendesk AI — focus on confidence thresholds and human-in-the-loop guardrails.",
    mustHave: [
      "Ticket ingestion classifying category, urgency, and sentiment",
      "RAG-assisted reply draft with confidence score (0.0-1.0)",
      "Human-in-the-loop queue where agents Approve, Edit, or Reject drafts before sending",
      "Resolution metrics"
    ],
    dos: [
      "Log every human edit to an AI draft as structured feedback data for future prompt tuning.",
      "Display the retrieved KB articles used to compose each draft."
    ],
    donts: [
      "Allow autonomous auto-sending on billing, refund, or account-deletion tickets regardless of confidence score.",
      "Hide the AI confidence score from the reviewing support agent."
    ]
  },
  {
    weekNumber: 44,
    startDate: "2027-11-01",
    endDate: "2027-11-06",
    quarter: "Q4",
    title: "Visual DAG Workflow Automation Builder",
    platform: "Web",
    brief: "Chain triggers, HTTP requests, conditional branches, and data transforms into an executable workflow graph.",
    caseStudy: "n8n / Pipedream — focus on DAG topological execution and step-by-step run inspection.",
    mustHave: [
      "Webhook or schedule trigger node",
      "Action nodes (HTTP Request, JSON Transform, If/Else branch, Delay)",
      "Variable templating ({{steps.http_1.body.email}})",
      "Execution history showing input/output JSON and duration per node"
    ],
    dos: [
      "Validate that the workflow graph is acyclic (a true DAG) before saving or executing.",
      "Enforce per-node execution timeouts and maximum run duration."
    ],
    donts: [
      "Allow unauthenticated outbound HTTP nodes to hit internal/private IP ranges (127.0.0.1, 169.254.169.254 SSRF protection).",
      "Swallow step errors silently without marking the execution run failed."
    ]
  },
  {
    weekNumber: 45,
    startDate: "2027-11-08",
    endDate: "2027-11-13",
    quarter: "Q4",
    title: "Natural-Language-to-SQL Analytics Sandbox",
    platform: "Web",
    brief: "Query a sample business database using plain English, inspect the generated SQL, and render instant charts.",
    caseStudy: "Metabase / Julius AI — focus on SQL read-only safety and schema grounding.",
    mustHave: [
      "Pre-seeded multi-table e-commerce/SaaS database",
      "Schema-aware text-to-SQL generation",
      "Strict read-only execution role plus AST/keyword guardrails blocking INSERT/UPDATE/DELETE/DROP",
      "Toggle between data table and auto-configured bar/line chart"
    ],
    dos: [
      "Execute generated queries using a dedicated read-only database user with a 5-second statement_timeout.",
      "Display the generated SQL query transparently so users can inspect or tweak it."
    ],
    donts: [
      "Rely solely on prompt instructions (\"please only write SELECT\") to protect the database.",
      "Return unbounded 100,000-row result sets to the browser without a LIMIT cap."
    ]
  },
  {
    weekNumber: 46,
    startDate: "2027-11-15",
    endDate: "2027-11-20",
    quarter: "Q4",
    title: "Offline-First Field Sales & Mini-CRM",
    platform: "Mobile",
    brief: "Manage leads, deal stages, and post-meeting notes offline in the field with conflict-safe sync.",
    caseStudy: "Pipedrive / Attio — focus on offline mutation queuing and field-level conflict resolution.",
    mustHave: [
      "Contacts, Companies, and Deal pipeline (LEAD -> QUALIFIED -> PROPOSAL -> WON)",
      "Offline creation and editing of deals and timestamped call notes",
      "Follow-up reminder notifications",
      "Deterministic conflict resolution on sync"
    ],
    dos: [
      "Track updated_at timestamps per field or use append-only activity logs so concurrent edits don't clobber notes.",
      "Provide instant local search across contacts and companies."
    ],
    donts: [
      "Lock the app behind a loading spinner when cell reception drops.",
      "Overwrite newer server stage transitions with stale offline mutations silently."
    ]
  },
  {
    weekNumber: 47,
    startDate: "2027-11-22",
    endDate: "2027-11-27",
    quarter: "Q4",
    title: "Web Scraper & Visual/DOM Change Monitor",
    platform: "Web",
    brief: "Schedule URL crawls, extract structured data via CSS selectors, and alert users when target content changes.",
    caseStudy: "Visualping / Firecrawl — focus on polite job queues and structural diffing.",
    mustHave: [
      "Target URL plus CSS selector configuration",
      "Rate-limited crawl queue enforcing per-domain politeness delays",
      "Normalized text/JSON diff highlighting additions and removals",
      "Webhook or email alert on meaningful diff"
    ],
    dos: [
      "Respect robots.txt rules and strip dynamic noise (timestamps, ad script hashes) before computing diffs.",
      "Include a live selector tester preview when configuring a monitor."
    ],
    donts: [
      "Fire unconstrained parallel scraping loops against a single domain.",
      "Trigger alerts on whitespace-only HTML changes."
    ]
  },
  {
    weekNumber: 48,
    startDate: "2027-11-29",
    endDate: "2027-12-04",
    quarter: "Q4",
    title: "Zero-Knowledge Secret & Env Vault",
    platform: "Web",
    brief: "Encrypt sensitive secrets client-side in the browser and share one-time burn-after-reading links.",
    caseStudy: "1Password / Doppler — focus on Web Crypto API encryption and strict TTL disposal.",
    mustHave: [
      "Client-side AES-GCM encryption via Web Crypto API where the decryption key lives only in the URL #fragment",
      "Configurable expiration (1h, 24h) and max-view count (burn after 1 read)",
      "Access audit log"
    ],
    dos: [
      "Delete encrypted ciphertext immediately upon reaching max_views inside an atomic transaction.",
      "Set Cache-Control: no-store headers on all secret retrieval endpoints."
    ],
    donts: [
      "Send the decryption key in query parameters (?key=...), which get logged in server access logs.",
      "Store plaintext secrets or encryption keys anywhere on the backend."
    ]
  },
  {
    weekNumber: 49,
    startDate: "2027-12-06",
    endDate: "2027-12-11",
    quarter: "Q4",
    title: "Automated GitHub PR Reviewer & Complexity Guard",
    platform: "Web",
    brief: "Receive GitHub PR webhooks, analyze diffs for security/complexity smells, and post inline review comments.",
    caseStudy: "CodeRabbit / SonarQube — focus on unified diff line mapping and webhook verification.",
    mustHave: [
      "GitHub webhook listener verifying X-Hub-Signature-256",
      "Unified diff parser mapping changed lines to exact PR file positions",
      "Static plus LLM checks (hardcoded secrets, N+1 loops, missing error handling)",
      "Inline review comment poster plus dashboard summary"
    ],
    dos: [
      "Filter out lockfiles, minified bundles, and generated assets before analyzing diffs.",
      "Provide a webhook replay fixture in your repo so anyone can test locally without a live GitHub App."
    ],
    donts: [
      "Post 40 nitpicky comments on a single PR—cap findings to the top 5 high-signal issues.",
      "Process unsigned webhook payloads."
    ]
  },
  {
    weekNumber: 50,
    startDate: "2027-12-13",
    endDate: "2027-12-18",
    quarter: "Q4",
    title: "Multi-Vendor Marketplace & Split-Payout Engine",
    platform: "Web",
    brief: "Run a multi-seller digital marketplace with cart splitting, platform commission math, and vendor payout ledgers.",
    caseStudy: "Gumroad / Stripe Connect — focus on multi-party order splitting and holding-period payouts.",
    mustHave: [
      "Multi-vendor shopping cart splitting one buyer checkout into per-vendor sub-orders",
      "Configurable platform fee (% + fixed) in integer cents",
      "7-day clearing hold before funds move from PENDING to AVAILABLE",
      "Vendor payout request ledger"
    ],
    dos: [
      "Reconcile buyer_total == SUM(vendor_net) + platform_fee via an automated invariant check on every order.",
      "Isolate each vendor's financial dashboard and payout history."
    ],
    donts: [
      "Allow vendors to withdraw funds still inside the dispute/clearing window.",
      "Lose fractional cent remainders during multi-vendor fee splits."
    ]
  },
  {
    weekNumber: 51,
    startDate: "2027-12-20",
    endDate: "2027-12-25",
    quarter: "Q4",
    title: "Live Audience Poll, Q&A & Quiz Arena",
    platform: "Web",
    brief: "Host live interactive sessions where hundreds join via a 6-character code to vote and upvote questions in real time.",
    caseStudy: "Slido / Mentimeter — focus on burst-vote ingestion and presenter vs. audience sync.",
    mustHave: [
      "Instant 6-character room codes (no audience signup required)",
      "Presenter controller advancing active poll/question slides",
      "Live animated bar-chart vote aggregation",
      "Moderated Q&A board with real-time upvoting"
    ],
    dos: [
      "Throttle or batch UI chart re-renders (e.g., every 250ms) during vote spikes so presenter animations stay at 60fps.",
      "Include a Load-Test Swarm button in dev mode to simulate 100 live voters."
    ],
    donts: [
      "Allow duplicate votes from the same session/browser fingerprint on single-choice polls.",
      "Expose presenter control actions to anonymous audience clients."
    ]
  },
  {
    weekNumber: 52,
    startDate: "2027-12-27",
    endDate: "2028-01-01",
    quarter: "Q4",
    title: "Capstone — Self-Hosted Mini-PaaS Deployer",
    platform: "Web",
    brief: "Connect a Git repository, queue containerized builds, stream live build logs, and route preview URLs with 1-click rollback.",
    caseStudy: "Vercel / Railway — focus on build state machines, log streaming, and immutable deployment pointers.",
    mustHave: [
      "Webhook or manual Git branch deploy trigger",
      "Build pipeline (QUEUED -> BUILDING -> DEPLOYED / FAILED)",
      "Live terminal log streaming via SSE",
      "Unique preview URL per commit SHA",
      "Instant 1-click rollback to any previous deployment"
    ],
    dos: [
      "Make deployments immutable—rolling back simply repoints the active alias/proxy target to an earlier healthy build ID.",
      "Persist build logs so completed deployments remain inspectable later."
    ],
    donts: [
      "Run untrusted build processes without memory/CPU limits and strict execution timeouts.",
      "Overwrite active production container artifacts in place during a new build."
    ]
  }
];

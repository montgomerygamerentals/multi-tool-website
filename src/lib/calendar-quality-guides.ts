import type { ToolGuide } from "./tool-guide-types";

const PRIVACY =
  "This printable calendar runs entirely in your browser. Nothing you print is uploaded to our servers.";

const HOW_PRINT = [
  "Open the calendar grid for the month shown on the page.",
  "Click Print, then in the browser dialog choose Letter or A4, disable headers/footers, and use 100% scale.",
  "Use portrait orientation so weekday columns stay readable.",
  "Save as PDF from the print dialog if you want a file instead of paper.",
];

/**
 * Unique guides for printable calendar URLs (thin/duplicate content fix).
 */
export const calendarQualityGuides: Record<string, ToolGuide> = {
  "printable-calendar": {
    whatItDoes:
      "Printable Calendar Maker builds a Sunday-start month grid for any year from 2025–2028. Pick a month, preview weekday alignment, and print or save as PDF from your browser — no account and no upload.",
    whatIsHeading: "Why print a calendar in the browser?",
    whatIs:
      "A paper month grid still works when phones stay in another room: kitchens, shop floors, classrooms, and shared offices. This tool draws the correct number of days and leading blanks for the weekday of the 1st so you do not sketch grids by hand.",
    whyUse:
      "Unlike a static PDF download for one year only, you can flip months and years on demand, then print the page you need. There is no holiday toggle in the UI — add observances by hand in the empty day cells after printing.",
    howToUse: [
      "Choose a year (2025–2028) and a month from the dropdowns.",
      "Confirm the title shows the correct month and that Sunday–Saturday headers match your locale expectation.",
      ...HOW_PRINT.slice(1),
    ],
    useCases: [
      "Kitchen fridge planner for the current month.",
      "Classroom wall calendar students mark with stickers.",
      "Shop-floor month view for handwritten shift notes.",
    ],
    supportedFormats: [
      "On-screen month grid (Sun–Sat)",
      "Browser print / Save as PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "JavaScript computes the weekday of day 1 and the length of the month, pads leading/trailing blank cells, and renders a CSS grid. Print CSS hides the Print button.",
    sections: [
      {
        heading: "Related year-specific pages",
        body: "Need a pinned year without dropdowns? Use Printable Calendar 2026 or 2027. For single-month landing pages with observances listed in the guide, see January–April 2027 printable calendars.",
      },
    ],
    faqs: [
      {
        question: "Does this insert US holidays automatically?",
        answer:
          "No. The grid is dates only. Write holidays into cells after printing, or open a month-specific 2027 page whose guide lists observances.",
      },
      {
        question: "What paper size works best?",
        answer:
          "US Letter or A4 at 100% scale with headers/footers off. Shrink-to-fit can make day numbers hard to read.",
      },
      {
        question: "Can I start the week on Monday?",
        answer:
          "Not in this version — columns are Sunday through Saturday.",
      },
    ],
  },

  "printable-calendar-2026": {
    whatItDoes:
      "Printable Calendar 2026 opens a ready year-locked calendar for 2026. The month defaults to your device’s current month so you can print “this month in 2026” without hunting dropdown years — useful for binders labeled for the 2026 planning cycle.",
    whyUse:
      "January 1, 2026 falls on a Thursday. Year-specific pages remove year mistakes when you mass-print months for an annual binder.",
    howToUse: [
      "The year is fixed to 2026; the visible month follows your device clock (or change devices/time only if testing).",
      "Scan the grid so the 1st lands on the correct weekday for that 2026 month.",
      "Print with headers/footers disabled for a clean Letter/A4 page.",
      "Repeat each month you need for a 2026 wall set.",
    ],
    useCases: [
      "Build a 2026 annual planning binder month by month.",
      "Gift printed 2026 months to relatives who prefer paper.",
      "Track 2026 habit streaks with handwritten Xs.",
    ],
    supportedFormats: [
      "Fixed year 2026 month grid",
      "Browser print / PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "This URL pins the year to 2026 and hides the year/month dropdowns. Day cells still come from the same local-date math as the flexible maker.",
    sections: [
      {
        heading: "Notable 2026 US observances (write-in)",
        body: "New Year’s Day (Thu Jan 1), MLK Day (Mon Jan 19), Presidents’ Day (Mon Feb 16), Memorial Day (Mon May 25), Juneteenth (Fri Jun 19), Independence Day (Sat Jul 4), Labor Day (Mon Sep 7), Columbus Day / Indigenous Peoples’ Day (Mon Oct 12), Veterans Day (Wed Nov 11), Thanksgiving (Thu Nov 26), Christmas (Fri Dec 25). Mark them by hand — the grid does not auto-bold holidays.",
      },
      {
        heading: "Internal links",
        body: "Switch to Printable Calendar 2027 for the next year, or use the flexible Printable Calendar maker to mix years. For deep January–April planning copy, open the month-specific 2027 pages.",
      },
    ],
    faqs: [
      {
        question: "Why can’t I change the year?",
        answer:
          "This URL is intentionally locked to 2026 for search and binder workflows. Use the main Printable Calendar tool to pick other years.",
      },
      {
        question: "Will holidays print highlighted?",
        answer:
          "No. Use the observance list in this guide as a write-in checklist.",
      },
      {
        question: "Is my calendar uploaded?",
        answer: "No. Printing stays on your device.",
      },
    ],
  },

  "printable-calendar-2027": {
    whatItDoes:
      "Printable Calendar 2027 is a year-locked 2027 month printer. January 1, 2027 falls on a Friday — the grid pads correctly so long-range school, fiscal, and conference planning can print trustworthy pages.",
    whyUse:
      "Teams planning into 2027 often want a dedicated URL they can bookmark. This page skips year dropdown mistakes and focuses on 2027 weekday alignment.",
    howToUse: [
      "Open the page — year is fixed to 2027.",
      "Confirm the month title matches the month you intend to print.",
      "Print to Letter/A4 at 100% with browser chrome hidden.",
      "For January–April detail pages with observance notes, follow those dedicated URLs.",
    ],
    useCases: [
      "Conference and travel planning across 2027 quarters.",
      "HR vacation accrual walls for the 2027 calendar year.",
      "Mockups before sending a custom calendar to a print shop.",
    ],
    supportedFormats: [
      "Fixed year 2027 month grid",
      "Browser print / PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "Same Sunday-start grid engine as other calendar tools, with year pinned to 2027 in the page component.",
    sections: [
      {
        heading: "2027 US federal holiday Mondays (write-in)",
        body: "MLK Day Mon Jan 18, Presidents’ Day Mon Feb 15, Memorial Day Mon May 31, Labor Day Mon Sep 6, Columbus Day / Indigenous Peoples’ Day Mon Oct 11. Fixed-date holidays: New Year’s Fri Jan 1, Juneteenth Sat Jun 19, Independence Day Sun Jul 4 (observed Mon Jul 5 in many schedules), Veterans Day Thu Nov 11, Thanksgiving Thu Nov 25, Christmas Sat Dec 25.",
      },
      {
        heading: "Month deep-dives",
        body: "January 2027 printable calendar — New Year goals. February 2027 — short non-leap month. March 2027 — DST spring-forward notes. April 2027 — tax-week and spring break planning.",
      },
    ],
    faqs: [
      {
        question: "Is 2027 a leap year?",
        answer:
          "No. February 2027 has 28 days. The February 2027 page calls that out explicitly.",
      },
      {
        question: "Can I print the whole year at once?",
        answer:
          "Print one month per page for readability, then assemble a binder. A single sheet for 12 months would be too small for handwriting.",
      },
      {
        question: "Do you store print history?",
        answer: "No.",
      },
    ],
  },

  "printable-calendar-january-2027": {
    whatItDoes:
      "January 2027 Printable Calendar is a single-month sheet for January 2027. The month begins Friday, January 1, 2027 — ideal for New Year goal grids, billing close checklists, and Q1 kickoff walls.",
    whyUse:
      "Full-year pages crowd a wall. A January-only URL with observance notes helps people searching specifically for January 2027 printables.",
    howToUse: [
      "Open the page — month and year are fixed (January 2027).",
      "Verify Friday the 1st appears under Friday.",
      "Print portrait Letter/A4; leave empty cells for handwritten goals.",
      "Cross-link neighbors: February 2027 calendar is next for short-month planning.",
    ],
    useCases: [
      "New Year resolution habit tracker with daily cells.",
      "January billing and invoice close checklist for freelancers.",
      "School semester syllabus pacing for the first month back.",
    ],
    supportedFormats: [
      "Fixed January 2027 grid",
      "Browser print / PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "January and 2027 are fixed on this URL. Holidays are not auto-highlighted — use the write-in list above the grid when labeling cells.",
    sections: [
      {
        heading: "January 2027 dates to mark",
        body: "Fri Jan 1 New Year’s Day; Mon Jan 18 Martin Luther King Jr. Day (US federal). Week 1 is a short work week after the holiday weekend for many offices. Epiphany (Wed Jan 6) matters for some liturgical calendars.",
      },
      {
        heading: "Printing tip for goal grids",
        body: "After printing, rule a light pencil line in each cell’s lower half for habit checkboxes so day numbers stay visible in the corner.",
      },
    ],
    faqs: [
      {
        question: "What weekday is January 1, 2027?",
        answer: "Friday.",
      },
      {
        question: "Can I switch to February here?",
        answer:
          "Use the February 2027 printable calendar page or the flexible calendar maker.",
      },
      {
        question: "Are notes margins built in?",
        answer:
          "Day cells are open space — write in the cell or in margins outside the grid after printing.",
      },
    ],
  },

  "printable-calendar-february-2027": {
    whatItDoes:
      "February 2027 Printable Calendar covers the 28-day non-leap February 2027 (Tuesday, February 1 through Sunday, February 28). Use it when a short month needs a dedicated print without a blank leap-day row.",
    whyUse:
      "Leap-year templates confuse non-leap Februaries. This page is explicit: 2027 is not a leap year, so Valentine’s week and mid-winter sports schedules sit on a correct 28-day grid.",
    howToUse: [
      "Open the fixed February 2027 page.",
      "Confirm 28 days and that the 1st falls on Tuesday.",
      "Print; mark Valentine’s Day (Sun Feb 14) and Presidents’ Day (Mon Feb 15) by hand.",
      "Continue to March 2027 for DST spring-forward planning.",
    ],
    useCases: [
      "Venue and florist timelines around Valentine’s Day 2027.",
      "US tax-document gathering reminders before April deadlines.",
      "Winter sports practice calendars that end before March tournaments.",
    ],
    supportedFormats: [
      "Fixed February 2027 (28 days)",
      "Browser print / PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "February 2027 is locked on this page. February length comes from the browser Date API (28 days in non-leap 2027).",
    sections: [
      {
        heading: "February 2027 observances",
        body: "Sun Feb 14 Valentine’s Day; Mon Feb 15 Presidents’ Day (US). Black History Month programming often spans the whole grid — label weekly themes in the Sunday column if you post a community calendar.",
      },
      {
        heading: "Why a separate February URL?",
        body: "Searchers looking for “February 2027 printable calendar” need leap-year clarity and holiday context, not a generic duplicate of the yearly template.",
      },
    ],
    faqs: [
      {
        question: "Is there a February 29, 2027?",
        answer: "No. 2027 is not a leap year.",
      },
      {
        question: "What weekday is Feb 1, 2027?",
        answer: "Tuesday.",
      },
      {
        question: "Link to January?",
        answer:
          "Yes — use the January 2027 printable calendar for New Year grids that feed into February habits.",
      },
    ],
  },

  "printable-calendar-march-2027": {
    whatItDoes:
      "March 2027 Printable Calendar spans 31 days beginning Monday, March 1, 2027. Most of the US springs clocks forward on Sunday, March 14, 2027 — plan sports, church, and travel on a grid that matches that week.",
    whyUse:
      "March packs tournaments, spring breaks, and DST. A dedicated page with DST callouts beats a thin duplicate of the generic calendar template.",
    howToUse: [
      "Open the fixed March 2027 calendar.",
      "Note Monday the 1st and circle Sun Mar 14 for DST where observed.",
      "Print for locker rooms or family command centers.",
      "Pair with April 2027 for tax-week and spring-break overlap planning.",
    ],
    useCases: [
      "NCAA-style bracket offices marking game days in March.",
      "Garden planting reminders once frost risk drops in temperate zones.",
      "Quarter-end sales sprint milestones on a shared wall calendar.",
    ],
    supportedFormats: [
      "Fixed March 2027 (31 days)",
      "Browser print / PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "March 2027 is locked on this page. DST is documented in this guide only — the grid shows civil dates, not clock changes.",
    sections: [
      {
        heading: "March 2027 callouts",
        body: "Mon Mar 1 month start; Sun Mar 14 US daylight saving time begins in most states (2:00 a.m. local → 3:00 a.m.). St. Patrick’s Day Wed Mar 17. First day of spring (equinox) around Sat Mar 20 depending on timezone.",
      },
      {
        heading: "Printing for coaches",
        body: "Print two copies: one clean for the wall, one with DST week highlighted in marker so evening practices are not scheduled against the lost hour.",
      },
    ],
    faqs: [
      {
        question: "Does the grid change for DST?",
        answer:
          "No. Dates stay sequential. DST affects clock time, not the printed day numbers.",
      },
      {
        question: "What weekday is March 1, 2027?",
        answer: "Monday.",
      },
      {
        question: "Next month?",
        answer: "See the April 2027 printable calendar for tax-season planning.",
      },
    ],
  },

  "printable-calendar-april-2027": {
    whatItDoes:
      "April 2027 Printable Calendar is a 30-day Thursday-start month (Thursday, April 1 through Friday, April 30, 2027). It targets spring-break leftovers, US tax-week planning, and Earth Day classroom walls with unique observance notes — not a copy of March’s DST guide.",
    whyUse:
      "April searches are intent-rich (taxes, spring break, Earth Day). A dedicated printable with those callouts is stronger than a near-duplicate yearly template.",
    howToUse: [
      "Open the fixed April 2027 page.",
      "Confirm Thu Apr 1 under Thursday and 30 days total.",
      "Mark Tue Apr 15 (typical US tax day pattern — confirm official IRS deadlines yearly) and Thu Apr 22 Earth Day.",
      "Print Letter/A4; link back to March 2027 for DST week context and to the full 2027 calendar hub.",
    ],
    useCases: [
      "Household tax-document final checklist on a paper April grid.",
      "School Earth Day project countdown.",
      "Spring break travel recovery and catch-up assignment tracker.",
    ],
    supportedFormats: [
      "Fixed April 2027 (30 days)",
      "Browser print / PDF",
    ],
    privacy: PRIVACY,
    howItWorks:
      "This page locks the shared calendar grid to April 2027 so the weekday of the 1st and the 30-day length stay correct. Observances and tax-week tips live in this guide and the write-in list above the grid — they are not auto-highlighted on day cells.",
    sections: [
      {
        heading: "April 2027 observances & planning anchors",
        body: "Thu Apr 1 April Fools’ (optional classroom fun). Passover and Easter timing vary by ecclesiastical calendars — check a religious calendar for 2027 before labeling faith holidays. Tue Apr 15 is the conventional US individual tax deadline pattern when it does not shift for weekends/holidays (verify the IRS date for 2027). Thu Apr 22 Earth Day. Weekends Apr 3–4, 10–11, 17–18, 24–25 for travel buffers.",
      },
      {
        heading: "Layout tip for tax week",
        body: "Print, then highlight April 10–16 in a light marker as “documents week” so the household sees the deadline coming without cluttering every cell.",
      },
      {
        heading: "Related calendars",
        body: "March 2027 printable (DST). February 2027 (non-leap). Full Printable Calendar 2027 hub. Flexible multi-year Printable Calendar maker.",
      },
    ],
    faqs: [
      {
        question: "What weekday is April 1, 2027?",
        answer: "Thursday.",
      },
      {
        question: "Is tax day always April 15?",
        answer:
          "Often, but it shifts when the 15th falls on a weekend or holiday. Confirm the IRS deadline for 2027 before relying on the date.",
      },
      {
        question: "Why is this page longer than older calendar posts?",
        answer:
          "Thin duplicate month pages get filtered as low-value content. Unique observances, printing tips, and internal links make each month URL useful on its own.",
      },
    ],
  },
};

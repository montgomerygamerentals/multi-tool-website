import type { ToolGuide } from "./tool-guide-types";

const PRIVACY =
  "This tool runs entirely in your browser. Numbers you enter never leave your device — nothing is uploaded to our servers.";

/**
 * Unique, UI-accurate guides for calculators that previously shared
 * copy-pasted medical/fee/DIY boilerplate (AdSense low-value-content fix).
 */
export const calculatorQualityGuides: Record<string, ToolGuide> = {
  "tdee-calculator": {
    whatItDoes:
      "This TDEE calculator estimates total daily energy expenditure from Mifflin–St Jeor BMR and an activity multiplier. Enter sex, age, weight in pounds, height in inches, and how active you are to see resting calories and full-day maintenance calories.",
    whatIsHeading: "What is TDEE?",
    whatIs:
      "Total Daily Energy Expenditure (TDEE) is an estimate of how many calories you burn in a day including basal metabolism plus movement and exercise. It starts from BMR (calories at complete rest) and multiplies by an activity factor such as 1.2 for sedentary desk work up to about 1.9 for very active physical jobs.",
    whyUse:
      "Generic 2,000-calorie labels ignore body size and training load. A TDEE estimate gives a maintenance baseline you can adjust for fat loss or surplus goals — as planning math, not a medical prescription.",
    howToUse: [
      "Select male or female (the Mifflin–St Jeor sex constant differs).",
      "Enter age in years, body weight in pounds, and height in inches.",
      "Choose an activity level from sedentary (1.2) through very active (1.9).",
      "Read BMR and TDEE in kcal/day from the results; optionally aim ~300 kcal below TDEE for a mild deficit.",
    ],
    useCases: [
      "Set a sustainable calorie target before tracking food for weight loss.",
      "Raise intake for a high-mileage training block without guessing.",
      "Compare sedentary vs active job estimates with the same body stats.",
    ],
    supportedFormats: [
      "Weight in pounds; height in inches (converted internally to kg/cm)",
      "Activity factors 1.2, 1.375, 1.55, 1.725, and 1.9",
    ],
    privacy: PRIVACY,
    formula:
      "Male BMR = 10×kg + 6.25×cm − 5×age + 5\nFemale BMR = 10×kg + 6.25×cm − 5×age − 161\nTDEE = BMR × activity factor",
    howItWorks:
      "Pounds convert with ×0.453592 to kilograms and inches ×2.54 to centimeters. Mifflin–St Jeor produces BMR; multiplying by your selected activity factor yields TDEE. Results update live as you change inputs.",
    faqs: [
      {
        question: "Is TDEE the same as BMR?",
        answer:
          "No. BMR is resting burn only. TDEE multiplies BMR by activity so it includes daily movement and exercise.",
      },
      {
        question: "Why only pounds and inches?",
        answer:
          "This page’s inputs are imperial. Convert metric yourself (kg÷0.453592 → lb; cm÷2.54 → in) or use a unit converter first.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. It is an educational estimate using a published equation. Talk with a clinician for personalized nutrition guidance.",
      },
    ],
  },

  "bmr-calculator": {
    whatItDoes:
      "This BMR calculator computes basal metabolic rate with the Mifflin–St Jeor equation from sex, age, weight in pounds, and height in inches — the resting calorie burn before activity multipliers.",
    whatIsHeading: "What is BMR?",
    whatIs:
      "Basal metabolic rate estimates the energy your body uses at complete rest to keep vital systems running. It is lower than TDEE because it excludes walking, workouts, and fidgeting.",
    whyUse:
      "Separating BMR from activity clarifies why two people of different sizes need different “maintenance” calories even with similar gym schedules.",
    howToUse: [
      "Choose male or female.",
      "Enter age, weight in pounds, and height in inches.",
      "Read the BMR result in kcal/day.",
      "For full-day burn including exercise, open the TDEE calculator and apply an activity factor.",
    ],
    useCases: [
      "Explain resting needs before layering training calories.",
      "Baseline comparison when reviewing wearable “resting energy” estimates.",
      "Teaching the difference between BMR and TDEE in a nutrition class.",
    ],
    supportedFormats: [
      "Imperial body stats (lb and inches)",
      "Sex-specific Mifflin–St Jeor constants",
    ],
    privacy: PRIVACY,
    formula:
      "Male: 10×kg + 6.25×cm − 5×age + 5\nFemale: 10×kg + 6.25×cm − 5×age − 161",
    howItWorks:
      "The tool converts lb→kg and in→cm, then applies Mifflin–St Jeor. There is no activity dropdown on this page — only resting BMR.",
    faqs: [
      {
        question: "Which equation do you use?",
        answer:
          "Mifflin–St Jeor, a widely used adult predictive equation. Other equations (Harris–Benedict, Katch–McArdle) can differ slightly.",
      },
      {
        question: "Can BMR be measured exactly here?",
        answer:
          "No. Lab calorimetry measures BMR; this page estimates from height, weight, age, and sex.",
      },
      {
        question: "Where is activity level?",
        answer:
          "On the separate TDEE calculator. This BMR tool intentionally shows resting calories only.",
      },
    ],
  },

  "macro-calculator": {
    whatItDoes:
      "This macro calculator splits a daily calorie target into protein, carbohydrate, and fat grams. Enter calories plus three percentages that sum to 100; protein and carbs use 4 kcal/g and fat uses 9 kcal/g.",
    whatIsHeading: "What are macros?",
    whatIs:
      "Macronutrients — protein, carbohydrates, and fat — are the calorie-providing nutrients in food. Tracking grams helps hit protein targets while keeping total calories aligned with a cut, maintain, or bulk goal.",
    whyUse:
      "Percent splits make meal prep measurable. Hitting protein grams helps preserve muscle in a deficit; carb and fat fills make the remaining calories concrete.",
    howToUse: [
      "Enter your daily calorie target.",
      "Set protein %, carb %, and fat % so the three add up to exactly 100.",
      "Read grams for each macro (and the step-by-step kcal math).",
      "If percents do not sum to 100, fix them before trusting the gram outputs.",
    ],
    useCases: [
      "Build a 40/30/30 high-protein cut from a known calorie target.",
      "Cap carbs for a lower-carb plan while keeping protein high.",
      "Translate a coach’s percent split into shopping-list grams.",
    ],
    supportedFormats: [
      "Calories as a positive number",
      "Three integer percentages that must total 100",
    ],
    privacy: PRIVACY,
    formula:
      "Protein g = (calories × protein%) ÷ 4\nCarb g = (calories × carb%) ÷ 4\nFat g = (calories × fat%) ÷ 9",
    howItWorks:
      "Each percent claims that share of calories. Dividing protein/carb calories by 4 and fat calories by 9 yields grams. The UI shows an error until percentages sum to 100.",
    faqs: [
      {
        question: "Why must percentages equal 100?",
        answer:
          "Macros are a complete split of the calorie budget. Any other total would under- or over-assign calories.",
      },
      {
        question: "Does this calculate TDEE for me?",
        answer:
          "No. Enter calories from the TDEE calculator or your own plan. This page only divides calories into grams.",
      },
      {
        question: "Is this medical advice?",
        answer:
          "No. Macro splits are educational planning tools, not individualized clinical nutrition advice.",
      },
    ],
  },

  "due-date-calculator": {
    whatItDoes:
      "This pregnancy due date calculator estimates a due date from either the first day of the last menstrual period (LMP + 280 days) or a known conception date (+ 266 days), then shows how many weeks and days have elapsed from conception timing.",
    whatIsHeading: "How are due dates estimated?",
    whatIs:
      "Clinicians often use Naegele’s rule: add 280 days (40 weeks) to the first day of the last menstrual period. When the conception date is known (for example IVF), adding about 266 days (38 weeks) is a common alternative. Ultrasounds can revise either estimate.",
    whyUse:
      "An LMP-based date is a starting point for prenatal scheduling before dating scans refine the timeline.",
    howToUse: [
      "Choose Last menstrual period (LMP) or Conception date.",
      "Enter that date in the date field.",
      "Read the estimated due date.",
      "Use the weeks/days elapsed figure as a rough gestational progress check — confirm with your clinician.",
    ],
    useCases: [
      "Sketch maternity-leave windows from an LMP estimate.",
      "Compare an IVF transfer-based conception input to an LMP estimate.",
      "Plan around typical anatomy-scan windows once a due date is estimated.",
    ],
    supportedFormats: [
      "Calendar dates in your browser’s local timezone",
      "LMP mode (+280 days) or conception mode (+266 days)",
    ],
    privacy: PRIVACY,
    formula:
      "LMP mode: due date = LMP + 280 days\nConception mode: due date = conception + 266 days",
    howItWorks:
      "The tool adds a fixed day count to the date you enter. It does not adjust for irregular cycles, known ovulation shifts, or ultrasound biometry — those belong in clinical care.",
    faqs: [
      {
        question: "Is this medical advice?",
        answer:
          "No. Due dates here are educational estimates. Follow your obstetric provider’s dating.",
      },
      {
        question: "Why 280 vs 266 days?",
        answer:
          "280 days approximates 40 weeks from LMP. Conception-based dating often uses ~266 days because ovulation/conception typically occurs about two weeks after LMP in a textbook cycle.",
      },
      {
        question: "Will ultrasound match this date?",
        answer:
          "Often within several days, but providers may adjust the official due date based on early ultrasound measurements.",
      },
    ],
  },

  "concrete-calculator": {
    whatItDoes:
      "This concrete calculator converts slab length (ft), width (ft), and thickness (inches) into cubic feet and cubic yards so you can order ready-mix or estimate bag counts for small pours.",
    whyUse:
      "Ordering short leaves a cold joint; ordering a full extra yard wastes money. Measure the pad, run the volume math, then add a small waste buffer.",
    howToUse: [
      "Enter slab length in feet.",
      "Enter slab width in feet.",
      "Enter thickness in inches (for example 4 for a patio slab).",
      "Read cubic yards; consider ordering ~5–10% extra for waste and uneven subgrade.",
    ],
    useCases: [
      "12×16 ft patio at 4 in thickness.",
      "Compare bag mix vs truck delivery for a walkway.",
      "Estimate volume before calling a ready-mix plant.",
    ],
    supportedFormats: [
      "Length and width in feet; thickness in inches",
      "Output in cubic feet and cubic yards",
    ],
    privacy: PRIVACY,
    formula:
      "ft³ = length × width × (thickness_in ÷ 12)\nyd³ = ft³ ÷ 27",
    howItWorks:
      "Thickness converts to feet, then length×width×thickness produces cubic feet. Dividing by 27 yields cubic yards — the unit most ready-mix plants quote.",
    faqs: [
      {
        question: "Should I add waste?",
        answer:
          "Yes. Many DIYers add about 5–10% beyond the raw calculator volume for spillage and low spots.",
      },
      {
        question: "Does this do bags automatically?",
        answer:
          "The primary result is cubic yards. Divide by bag yield on the bag label (often ~0.45–0.6 ft³ per 80 lb bag) if you mix yourself.",
      },
      {
        question: "Are post holes included?",
        answer:
          "Not as a separate mode. Approximate irregular holes as cylinders or rectangles and sum volumes separately.",
      },
    ],
  },

  "square-footage-calculator": {
    whatItDoes:
      "This square footage calculator multiplies length (ft) by width (ft) to report area in square feet for a single rectangle — rooms, pads, or material coverage planning.",
    whyUse:
      "Flooring, paint primers sold by coverage, and rental listings all reference square footage. A quick length×width check catches listing errors before you buy.",
    howToUse: [
      "Enter length in feet.",
      "Enter width in feet.",
      "Read the area in square feet.",
      "For L-shapes, split into rectangles, run each pair, and add the results.",
    ],
    useCases: [
      "Verify a landlord’s listed apartment size.",
      "Sum laminate needs for a rectangular living room.",
      "Feed wall or floor area into paint or tile planning.",
    ],
    supportedFormats: [
      "Feet for both dimensions",
      "Single rectangle per calculation",
    ],
    privacy: PRIVACY,
    formula: "Area (ft²) = length × width",
    howItWorks:
      "The third input field is unused for this mode. Only length and width multiply into square feet.",
    faqs: [
      {
        question: "Can I enter inches?",
        answer:
          "Convert inches to feet first (inches ÷ 12) or express decimals (10 ft 6 in → 10.5).",
      },
      {
        question: "What about irregular rooms?",
        answer:
          "Break the floor plan into rectangles, calculate each, then add. This tool does one rectangle at a time.",
      },
      {
        question: "Is this the same as flooring order quantity?",
        answer:
          "It is the field area. Add manufacturer waste percentages (often 5–15%) when ordering planks or tile.",
      },
    ],
  },

  "roof-pitch-calculator": {
    whatItDoes:
      "This roof pitch calculator turns rise (inches) and run (inches) into standard X/12 pitch notation and an approximate slope angle in degrees.",
    whyUse:
      "Roofing materials list minimum pitches; converting a measured rise/run into X/12 and degrees helps check those specs before ordering.",
    howToUse: [
      "Enter vertical rise in inches.",
      "Enter horizontal run in inches (commonly 12 for a unit run).",
      "Read pitch as rise-per-12-inches-of-run and the angle in degrees.",
      "Compare against your shingle or metal panel minimum slope requirements.",
    ],
    useCases: [
      "Confirm a 4/12 pitch meets metal roofing minimums.",
      "Convert a field measurement to degrees for safety planning.",
      "Communicate pitch clearly with a roofing contractor.",
    ],
    supportedFormats: [
      "Rise and run in inches",
      "Outputs X/12 pitch and degrees",
    ],
    privacy: PRIVACY,
    formula:
      "Pitch (per 12) = (rise ÷ run) × 12\nAngle° = arctan(rise ÷ run) × 180/π",
    howItWorks:
      "The ratio of rise to run scales to a 12-inch run for conventional pitch speech. Angle uses the arctangent of the same ratio.",
    faqs: [
      {
        question: "What does 6/12 mean?",
        answer:
          "The roof rises 6 inches for every 12 inches of horizontal run — a common residential pitch.",
      },
      {
        question: "Do I need metric inputs?",
        answer:
          "This page expects inches. Keep rise and run in the same unit so the ratio is correct.",
      },
      {
        question: "Is this structural engineering advice?",
        answer:
          "No. It is unit conversion for planning. Follow local codes and a licensed professional for structural decisions.",
      },
    ],
  },

  "deck-calculator": {
    whatItDoes:
      "This deck board calculator estimates how many 8-foot boards you need from deck length (ft), width (ft), and board width (inches), using simple area coverage without gap deductions.",
    whyUse:
      "Lumber is sold in standard lengths. A board count estimate reduces mid-project store runs — then add waste for cuts and culls.",
    howToUse: [
      "Enter deck length in feet.",
      "Enter deck width in feet.",
      "Enter nominal board width in inches (for example 5.5 for a 5/4×6 decking board).",
      "Read approximate 8-foot board count; add ~10% waste when ordering.",
    ],
    useCases: [
      "Rough material list for a 12×20 ground-level deck.",
      "Compare board counts when switching from 5.5 in to 3.5 in decking.",
      "Budget fasteners after you know approximate board count.",
    ],
    supportedFormats: [
      "Deck footprint in feet; board width in inches",
      "Assumes 8-foot board length coverage",
    ],
    privacy: PRIVACY,
    formula:
      "Area = length × width\nCoverage per 8ft board ≈ (board_width_in ÷ 12) × 8\nBoards ≈ ceil(area ÷ coverage)",
    howItWorks:
      "Deck area in square feet divides by the square-foot coverage of one 8-foot board at the width you entered. Gaps between boards are ignored — tighten the estimate with your planned gap if needed.",
    faqs: [
      {
        question: "Are joists and footings included?",
        answer:
          "No. This mode estimates decking boards only, not framing lumber or concrete footings.",
      },
      {
        question: "Why ignore gaps?",
        answer:
          "Gaps vary by material. Ignoring them slightly overestimates coverage per board, which is conservative for ordering if you still add waste.",
      },
      {
        question: "What if I buy 12-foot boards?",
        answer:
          "Recalculate coverage using 12 instead of 8 for length, or scale the 8-foot count by 8/12 as a rough adjustment.",
      },
    ],
  },

  "mulch-calculator": {
    whatItDoes:
      "This mulch calculator converts bed length (ft), width (ft), and depth (inches) into cubic feet, cubic yards, and an approximate count of 2 ft³ bags.",
    whyUse:
      "Bulk mulch is sold by the yard; bagged mulch by the bag. Matching volume to depth prevents thin, weed-prone coverage.",
    howToUse: [
      "Enter bed length in feet.",
      "Enter bed width in feet.",
      "Enter desired mulch depth in inches (often 2–3 for beds).",
      "Read cubic yards for bulk delivery and the ~2 ft³ bag estimate.",
    ],
    useCases: [
      "Refresh a 40×6 ft shrub bed at 3 inches deep.",
      "Compare bulk yard delivery vs bagged mulch cost.",
      "Split irregular beds into rectangles and sum volumes.",
    ],
    supportedFormats: [
      "Feet for length/width; inches for depth",
      "Cubic yards plus approximate 2 ft³ bags",
    ],
    privacy: PRIVACY,
    formula:
      "ft³ = L × W × (depth_in ÷ 12)\nyd³ = ft³ ÷ 27\nbags ≈ ceil(ft³ ÷ 2)",
    howItWorks:
      "Depth converts to feet, volume follows the same ft³→yd³ path as concrete, and bags assume a common 2 cubic-foot bag size — check your brand’s label.",
    faqs: [
      {
        question: "How deep should mulch be?",
        answer:
          "Many beds use about 2–3 inches. Deeper piles against trunks can hold moisture against bark — keep mulch pulled back from stems.",
      },
      {
        question: "My bags are 3 ft³ — what then?",
        answer:
          "Divide cubic feet by 3 instead of 2, or use the yd³ result and convert with the bag label.",
      },
      {
        question: "Should I add waste?",
        answer:
          "A little extra helps with settling and top-ups; 5–10% is a common buffer.",
      },
    ],
  },

  "paint-calculator": {
    whatItDoes:
      "This paint calculator estimates gallons from total wall length (ft), wall height (ft), and number of coats, assuming about 350 square feet of coverage per gallon per coat. It does not subtract doors or windows.",
    whyUse:
      "Running out mid-room stalls projects; overbuying custom color wastes money. A length×height×coats estimate gets you into the right gallon range before you shop.",
    howToUse: [
      "Sum the lengths of walls you will paint and enter that total in feet.",
      "Enter wall height in feet.",
      "Enter the number of coats (for example 2).",
      "Read estimated gallons; round up and remember openings are not deducted.",
    ],
    useCases: [
      "Two-coat refresh of a rectangular bedroom.",
      "Primer plus finish when you enter coats = 2 or more.",
      "Quick gallon range before buying sample pots vs full gallons.",
    ],
    supportedFormats: [
      "Wall length sum and height in feet; coats as a count",
      "Assumes ~350 ft² per gallon per coat",
    ],
    privacy: PRIVACY,
    formula: "Gallons ≈ (wall_length_sum × height ÷ 350) × coats",
    howItWorks:
      "Wall area is length sum × height. Dividing by 350 applies a typical interior coverage rate, then multiplies by coats. Doors and windows are ignored — subtract their area yourself for a tighter buy.",
    faqs: [
      {
        question: "Why aren’t doors deducted?",
        answer:
          "This simplified tool uses continuous wall rectangles. Measure and subtract large openings if you want a tighter gallon count.",
      },
      {
        question: "What if my paint covers 400 ft²/gal?",
        answer:
          "Scale the result by 350/400, or treat the output as conservative.",
      },
      {
        question: "Ceilings?",
        answer:
          "Enter ceiling length×width as a separate run with coats, or add ceiling area into a combined length×height style estimate carefully.",
      },
    ],
  },

  "tile-calculator": {
    whatItDoes:
      "This tile calculator estimates how many square tiles you need for a rectangular room from room length (ft), room width (ft), and tile side length (inches), automatically adding about 10% waste.",
    whyUse:
      "Dye lots vary. Ordering enough in one batch avoids mismatched replacements later — especially on diagonal layouts that create more cuts.",
    howToUse: [
      "Enter room length in feet.",
      "Enter room width in feet.",
      "Enter the tile’s side length in inches (square tiles).",
      "Read the tile count including ~10% waste.",
    ],
    useCases: [
      "12×12 floor tile count for a rectangular bath.",
      "Backsplash field estimate before adding trim pieces.",
      "Compare waste impact when changing tile size.",
    ],
    supportedFormats: [
      "Room dimensions in feet; square tile side in inches",
      "Includes a 10% waste multiplier",
    ],
    privacy: PRIVACY,
    formula:
      "Room ft² = L × W\nTile ft² = (side_in × side_in) ÷ 144\nTiles ≈ ceil((room ÷ tile) × 1.10)",
    howItWorks:
      "Room area divides by each tile’s face area. The result multiplies by 1.10 and rounds up. Rectangular tiles and complex patterns need manual adjustment.",
    faqs: [
      {
        question: "Only square tiles?",
        answer:
          "Yes — enter one side length. For 12×24 tiles, compute face area manually or approximate with care.",
      },
      {
        question: "Is 10% waste enough?",
        answer:
          "Straight layouts often use 5–10%; diagonals or busy cuts may need 15%. Increase your order if the pattern is complex.",
      },
      {
        question: "Is grout width modeled?",
        answer:
          "No. Grout slightly reduces effective coverage; the waste factor partially buffers that simplification.",
      },
    ],
  },

  "fence-calculator": {
    whatItDoes:
      "This fence calculator estimates perimeter fence length and post count from yard length (ft), yard width (ft), and post spacing (ft), using perimeter = 2×(L+W) and posts ≈ perimeter÷spacing + 1.",
    whyUse:
      "Post and panel counts drive material runs. Knowing linear feet and spacing before the lumber yard trip prevents half-finished weekends.",
    howToUse: [
      "Enter the rectangular yard length in feet.",
      "Enter the yard width in feet.",
      "Enter desired post spacing in feet (for example 6 or 8).",
      "Read total fence length and approximate post count.",
    ],
    useCases: [
      "6 ft privacy fence around a rectangular backyard.",
      "Estimate posts before buying concrete for holes.",
      "Subtract a gate opening manually from panel counts after you know perimeter.",
    ],
    supportedFormats: [
      "Rectangle length/width in feet; spacing in feet",
      "Perimeter feet and post estimate",
    ],
    privacy: PRIVACY,
    formula:
      "Perimeter = 2 × (length + width)\nPosts ≈ ceil(perimeter ÷ spacing) + 1",
    howItWorks:
      "A full rectangular enclosure uses twice length plus twice width. Posts divide the run by spacing and add a closing post. Gates, corners sharing posts, and open sides need manual tweaks.",
    faqs: [
      {
        question: "What if I fence only three sides?",
        answer:
          "Sum the three side lengths yourself instead of using the full perimeter formula.",
      },
      {
        question: "Are pickets included?",
        answer:
          "Not in this mode — you get length and posts. Divide length by picket coverage width for picket counts.",
      },
      {
        question: "Corner posts double-counted?",
        answer:
          "The +1 rule is a simple closed-loop estimate. Adjust if your layout shares corners differently.",
      },
    ],
  },

  "paycheck-calculator": {
    whatItDoes:
      "This paycheck calculator estimates net pay from gross wages per period, pay frequency, pre-tax deductions, and a flat state tax percentage, using simplified federal brackets plus Social Security and Medicare (FICA).",
    whatIsHeading: "What does “net pay” mean here?",
    whatIs:
      "Net pay is an estimate of what lands after modeled federal withholding, FICA, optional flat state tax, and the pre-tax amount you enter. Real paystubs use employer-specific W-4 settings, benefits, and local taxes this page does not fully model.",
    whyUse:
      "Offer letters quote gross salary. Take-home determines rent and loan affordability. A transparent estimate beats guessing.",
    howToUse: [
      "Enter gross pay for one paycheck period.",
      "Select weekly, biweekly, semimonthly, or monthly frequency.",
      "Enter pre-tax deductions per period (401(k), etc.) and a flat state tax % (0 if none).",
      "Read estimated net and the federal / FICA / state breakdown.",
    ],
    useCases: [
      "Compare biweekly vs monthly net on the same salary.",
      "See how raising 401(k) contributions changes cash deposit.",
      "Rough take-home after a move using a flat state rate placeholder.",
    ],
    supportedFormats: [
      "USD amounts per pay period",
      "Frequencies: 52 / 26 / 24 / 12 periods per year",
    ],
    privacy: PRIVACY,
    formula:
      "Annualize gross and pre-tax → estimate federal on taxable annual pay with simplified brackets → ÷ periods\nFICA: SS 6.2% up to wage base + Medicare 1.45%\nState ≈ flat % × (gross − pre-tax)\nNet ≈ gross − pre-tax − federal − SS − Medicare − state",
    howItWorks:
      "Gross and pre-tax annualize by period count. Federal tax uses simplified single-style brackets on annual taxable pay, then divides back per period. Social Security stops accruing above the configured wage base; Medicare applies to wages. State tax is a flat percentage you control — not a full state engine.",
    faqs: [
      {
        question: "Is this tax or payroll advice?",
        answer:
          "No. It is an educational estimate. Use employer payroll and IRS tools for official withholding.",
      },
      {
        question: "Where is filing status?",
        answer:
          "This simplified model does not expose filing status or credits. It approximates with one bracket table.",
      },
      {
        question: "Why doesn’t this match my stub?",
        answer:
          "Employers use W-4 extras, benefits, local taxes, and exact IRS methods. Treat differences as a cue to compare line items, not a bug in your payroll.",
      },
    ],
  },

  "etsy-fee-calculator": {
    whatItDoes:
      "This Etsy fee calculator estimates listing, transaction, and payment processing fees on an item price plus shipping, then subtracts your product cost to show approximate net proceeds.",
    whyUse:
      "Handmade pricing must clear fees and materials. Underestimating Etsy cuts is a common way thin margins disappear.",
    howToUse: [
      "Enter the item price buyers pay.",
      "Enter shipping charged (use 0 for free-shipping-absorbed scenarios).",
      "Enter your product cost.",
      "Read estimated fees and net (price + shipping − fees − cost).",
    ],
    useCases: [
      "Price a mug so net stays above a margin target after fees.",
      "Model free shipping by putting 0 in shipping and folding postage into cost.",
      "Check holiday discount math before publishing a sale price.",
    ],
    supportedFormats: [
      "USD price, shipping, and product cost",
      "Illustrative 2026-style rates shown in the results steps",
    ],
    privacy: PRIVACY,
    formula:
      "Fees ≈ $0.20 listing + 6.5% × price + 3% × (price + shipping) + $0.25\nNet ≈ price + shipping − fees − product cost",
    howItWorks:
      "The tool applies a simplified Etsy fee model (listing + transaction % on price + processing % on total with a fixed cents fee). Offsite ads and category programs are not fully modeled — verify in Seller Dashboard.",
    faqs: [
      {
        question: "Are these official live Etsy rates?",
        answer:
          "They are illustrative planning rates dated in the UI. Etsy updates programs; always confirm on Etsy.",
      },
      {
        question: "Does this include offsite ads?",
        answer:
          "Not in this basic calculator. Use the digital-download fee calculator when you need an ads toggle, or add ads % manually into cost.",
      },
      {
        question: "Is shipping required?",
        answer:
          "Enter 0 if you charge no shipping. Processing still uses price + shipping as the total basis in this model.",
      },
    ],
  },

  "amazon-fba-fee-calculator": {
    whatItDoes:
      "This Amazon FBA fee calculator applies a simplified referral percentage plus a flat per-unit fulfillment estimate to a product price, then subtracts shipping charged and product cost inputs for an approximate net.",
    whyUse:
      "FBA economics fail when referral + fulfillment exceed margin. A quick estimate flags skinny SKUs before you send inventory.",
    howToUse: [
      "Enter the item price.",
      "Enter shipping charged if any (often 0 for Prime-landed price thinking).",
      "Enter your product cost.",
      "Read estimated fees (~15% referral + illustrative FBA fulfillment) and net.",
    ],
    useCases: [
      "Sanity-check a $24 gadget after referral and fulfillment.",
      "Compare net after a price change.",
      "Pair with the FBA vs FBM comparison tool for channel choice.",
    ],
    supportedFormats: [
      "USD price, shipping, and cost fields",
      "Simplified referral + flat FBA fulfillment model",
    ],
    privacy: PRIVACY,
    formula:
      "Fees ≈ 15% × price + $3.50 fulfillment (illustrative)\nNet ≈ price + shipping − fees − cost",
    howItWorks:
      "This is not a full size-tier FBA schedule. It uses a flat fulfillment stand-in so you can sketch margin quickly. Real FBA fees vary by size tier, weight, category referral %, and storage.",
    faqs: [
      {
        question: "Where are size tiers?",
        answer:
          "Not in this simplified UI. Look up current FBA fulfillment fees by product size in Seller Central for precision.",
      },
      {
        question: "Is storage included?",
        answer:
          "Monthly storage is not in this basic estimate. Add storage into cost for slow movers.",
      },
      {
        question: "Do fees change?",
        answer:
          "Yes. Treat results as planning approximations and verify on Amazon’s fee schedule.",
      },
    ],
  },

  "ebay-fee-calculator": {
    whatItDoes:
      "This eBay fee calculator applies a simplified final value percentage to item price plus shipping to estimate fees, then subtracts your product cost for approximate net proceeds.",
    whyUse:
      "Promoted listings and category fee differences stack quickly. A transparent percent-of-total estimate clarifies whether an auction price still works.",
    howToUse: [
      "Enter the expected selling price.",
      "Enter shipping charged to the buyer.",
      "Enter your product cost.",
      "Read estimated fees (~13.25% of price + shipping in this model) and net.",
    ],
    useCases: [
      "Net check on a $250 collectible with shipping.",
      "Compare absorbing shipping vs charging it separately.",
      "Rough fee drag before adding promoted listing percentages manually.",
    ],
    supportedFormats: [
      "USD amounts for price, shipping, and cost",
      "Simplified final-value percent of total",
    ],
    privacy: PRIVACY,
    formula:
      "Fees ≈ 13.25% × (price + shipping)\nNet ≈ price + shipping − fees − cost",
    howItWorks:
      "One final-value-style percentage applies to price plus shipping. Insertion fees, international programs, and promoted listings are not fully broken out — confirm in eBay Seller Hub.",
    faqs: [
      {
        question: "Does this include promoted listings?",
        answer:
          "Not as a separate line. Add your ad rate onto fees mentally or into cost for a stricter test.",
      },
      {
        question: "Are rates exact for my category?",
        answer:
          "No — this is a simplified average-style model. Categories differ; verify live fee invoices.",
      },
      {
        question: "What about sales tax?",
        answer:
          "Sales tax collection is separate from seller final value fees and is not modeled here.",
      },
    ],
  },

  "paypal-fee-calculator": {
    whatItDoes:
      "This PayPal fee calculator estimates goods-and-services style processing fees from a payment total using a percent plus fixed fee, then subtracts product cost for approximate net.",
    whyUse:
      "Freelancers quoting fixed project fees need to gross-up so processing does not silently erase the intended income.",
    howToUse: [
      "Enter the amount the customer pays (item price field).",
      "Enter any shipping component if it is part of the PayPal total.",
      "Enter your cost of goods or delivery cost if relevant.",
      "Read estimated fees (~2.99% + $0.49 illustrative) and net.",
    ],
    useCases: [
      "Gross-up an invoice so net after fees hits $1,000.",
      "Compare fee drag on small vs large payments.",
      "Estimate processing before sending a PayPal invoice link.",
    ],
    supportedFormats: [
      "USD payment total via price + shipping fields",
      "Illustrative domestic percent + fixed fee",
    ],
    privacy: PRIVACY,
    formula:
      "Fees ≈ (price + shipping) × 2.99% + $0.49\nNet ≈ price + shipping − fees − cost",
    howItWorks:
      "Percent applies to the combined total; a fixed cents fee adds on top. International, micropayment, and QR rates differ — check PayPal’s merchant fee table for your product.",
    faqs: [
      {
        question: "Is this Friends and Family?",
        answer:
          "No. Modeling assumes a merchant/goods-and-services style fee. F&F policies and risks differ and are outside this tool.",
      },
      {
        question: "How do I gross-up to a target net?",
        answer:
          "Solve for total such that total − (total×rate + fixed) − cost = desired net, or raise price iteratively in the calculator.",
      },
      {
        question: "Are rates guaranteed?",
        answer:
          "No. They are illustrative planning figures. Your contract and country rates prevail.",
      },
    ],
  },
};

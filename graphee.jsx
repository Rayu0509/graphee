// ═══════════════════════════════════════════════════════════════════════════
// GRAPHEE — Graphic Design Learning Platform
// Full production app: Loading → Auth (with persistent accounts) → Main App
// Games: Design Quiz Arena + Brand Studio Design Game
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useRef, useCallback } from "react";

// ── FONTS ────────────────────────────────────────────────────────────────────
const FONT_LINK = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap";

// ── PALETTE — White · Red · Black gradient theme ───────────────────────────
const C = {
  bg: "#ffffff", surface: "#f8f8f8", card: "#f2f2f2",
  border: "#e0e0e0", border2: "#cccccc", text: "#1a0000",
  muted: "#886666", dim: "#c0a0a0",
  accent: "#ff1a1a", accent2: "#ff5555",
  purple: "#cc0000", purpleL: "#ff6666",
  green: "#ff3333", yellow: "#ff9999", blue: "#ffcccc",
  pink: "#ff2244",
};

// ── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('${FONT_LINK}');
*, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
body { background:#ffffff; overflow:hidden; }
::-webkit-scrollbar { width:3px; height:3px; }
::-webkit-scrollbar-track { background:#f0f0f0; }
::-webkit-scrollbar-thumb { background:#cccccc; border-radius:3px; }
.fadeUp { animation: fadeUp .45s cubic-bezier(.16,1,.3,1) both; }
@keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:none} }
.scaleIn { animation: scaleIn .3s cubic-bezier(.16,1,.3,1) both; }
@keyframes scaleIn { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:none} }
.slideRight { animation: slideRight .7s cubic-bezier(.16,1,.3,1) both; }
@keyframes slideRight { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:none} }
.slideLeft { animation: slideLeft .7s cubic-bezier(.16,1,.3,1) both; }
@keyframes slideLeft { from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:none} }
.float { animation: floatY 3s ease-in-out infinite; }
@keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
.pulse { animation: pulse 2s ease-in-out infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
.spinRing { animation: spinRing 2.2s linear infinite; }
@keyframes spinRing { from{transform:rotate(0)} to{transform:rotate(360deg)} }
.shimmer { background: linear-gradient(90deg, #e8e8e8 25%, #d0d0d0 50%, #e8e8e8 75%); background-size:200% 100%; animation: shimmer 1.5s infinite; }
@keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
.cardHover { transition:all .22s ease; }
.cardHover:hover { border-color:#bbbbbb !important; background:#efefef !important; transform:translateY(-1px); }
.btnHover { transition:all .22s ease; }
.btnHover:hover { filter:brightness(1.15); transform:translateY(-2px); }
.tabBtn { transition:all .18s ease; }
.tabBtn:hover { background:rgba(255,26,26,.06) !important; }
.ripple { position:relative; overflow:hidden; }
.lessonRow:hover { background:rgba(255,26,26,.06) !important; }
.optBtn { transition:all .22s ease; }
.optBtn:hover:not(:disabled) { border-color:${C.accent} !important; background:rgba(255,26,26,.07) !important; }
.inputField { outline:none; transition:all .22s; }
.inputField:focus { border-color:${C.accent} !important; box-shadow:0 0 0 3px rgba(255,26,26,.15); }
.authSubmit { transition:all .25s ease; }
.authSubmit:hover:not(:disabled) { filter:brightness(1.1); transform:translateY(-2px); }
.authSubmit:active { transform:translateY(0); }
`;

// ── CURRICULUM ────────────────────────────────────────────────────────────────
const LEVELS = {
  beginner: {
    label:"Beginner", color:"#ff6666", icon:"✦",
    desc:"Build your foundation. No experience needed.",
    modules:[
      { id:"b1", title:"What Is Graphic Design?", icon:"◈", time:"20 min", lessons:[
        { id:"b1l1", title:"The Role of a Designer", tip:"Study 5 logos today. What emotion does each one communicate?",
          content:"Graphic design is **visual problem-solving**. Every font, color, and layout decision communicates something before a single word is read.\n\n**Core design disciplines:**\n• Brand Identity — logos, color systems, visual language\n• UI/UX Design — apps, websites, digital products\n• Editorial Design — books, magazines, layouts\n• Motion Design — animation, video, interactive\n• Packaging — physical product design\n\nYour job as a designer is to make complex ideas **clear** and boring things **beautiful**. That duality is the whole craft." },
        { id:"b1l2", title:"Design vs Art", tip:"Find an ad campaign you love. Identify the specific problem the designer was solving.",
          content:"Art is **self-expression**. Design is **purposeful communication**.\n\n**Design must:**\n• Solve a specific, defined problem\n• Serve a real audience\n• Work within constraints (brief, brand, budget)\n• Be judged on how effectively it communicates\n\n**Art can:**\n• Be purely expressive with no defined audience\n• Resist interpretation entirely\n• Exist outside any constraint\n\nGreat design is *both* — it solves the problem AND looks extraordinary doing it. That tension is what makes great designers irreplaceable." },
        { id:"b1l3", title:"Legendary Designers to Study", tip:"Create a Pinterest board of work from all 5 designers. Look for what they share.",
          content:"Learning from masters fast-tracks your growth by decades.\n\n**Paul Rand** — IBM, ABC, UPS logos. Invented corporate identity as a discipline.\n\n**Saul Bass** — Movie posters and title sequences for Hitchcock, Kubrick, Scorsese. Made film titles into high art.\n\n**Massimo Vignelli** — NYC subway map, Knoll furniture. Believed in timeless, universal principles over trends.\n\n**Paula Scher** — Pentagram partner, Citibank, Public Theater. Fearless typographic experimentation.\n\n**Dieter Rams** — Braun's lead designer. His 10 principles of good design directly shaped Apple's entire design language." },
      ]},
      { id:"b2", title:"Color Theory", icon:"◉", time:"35 min", lessons:[
        { id:"b2l1", title:"The Color Wheel", tip:"Open coolors.co. Generate 10 palettes. Save your 3 favorites and analyze why.",
          content:"The color wheel is your most essential tool.\n\n**Color families:**\n• Primary: Red, Blue, Yellow (pigment) / Red, Green, Blue (light)\n• Secondary: Orange, Green, Violet — mixed primaries\n• Tertiary: Red-orange, yellow-green, etc.\n\n**Key harmony types:**\n• **Complementary** — Opposite on the wheel (red + green). Maximum contrast, vibrant tension.\n• **Analogous** — Adjacent colors (blue, teal, green). Harmonious, restful.\n• **Triadic** — Three evenly spaced. Balanced yet lively.\n• **Monochromatic** — One hue, many values. Elegant, unified." },
        { id:"b2l2", title:"Hue, Saturation & Value", tip:"Pick one color in Figma. Adjust ONLY saturation, then only value. Watch the mood shift.",
          content:"Every color has exactly **three properties**:\n\n**Hue** — The pure color name. Red, blue, yellow, green. What we call 'the color.'\n\n**Saturation** — Intensity. High = vivid, electric. Low = muted, sophisticated, gray. Most professional palettes use mid-to-low saturation with one vivid accent.\n\n**Value** — Lightness. Add white = *tint*. Add black = *shade*. Add gray = *tone*.\n\nMastering these three properties means you'll never feel stuck choosing colors again. You'll stop saying 'a darker blue' and start saying 'lower the value 15%, keep the saturation.'" },
        { id:"b2l3", title:"Color Psychology", tip:"Look at 3 brand logos. For each: why this color? What would change if they used blue?",
          content:"Colors carry emotional weight that shapes perception before rational thought.\n\n🔴 **Red** — Urgency, energy, danger, appetite. Used by fast food and sale signs deliberately.\n🟠 **Orange** — Warmth, enthusiasm, approachability. Less aggressive than red.\n🟡 **Yellow** — Optimism, clarity, caution. Most attention-grabbing but hardest to sustain.\n🟢 **Green** — Nature, health, growth, wealth. Remarkably versatile across industries.\n🔵 **Blue** — Trust, stability, calm, authority. The most universally liked color globally.\n🟣 **Purple** — Luxury, creativity, mystery. Premium beauty and wellness brands.\n⚫ **Black** — Sophistication, power, exclusivity.\n⚪ **White** — Simplicity, cleanliness, space." },
      ]},
      { id:"b3", title:"Typography Basics", icon:"Aa", time:"40 min", lessons:[
        { id:"b3l1", title:"Anatomy of Type", tip:"Print the word 'Typography' very large. Label every anatomical part by hand.",
          content:"To use type powerfully, you must first understand its structure.\n\n**Essential anatomy terms:**\n• **Baseline** — The invisible line all letters rest on\n• **x-height** — Height of lowercase letters (like 'x')\n• **Ascender** — Letters rising above x-height: b, d, h, k, l\n• **Descender** — Letters falling below baseline: g, p, q, y\n• **Serif** — Decorative finishing strokes on letterforms\n• **Counter** — Enclosed space inside letters: e, o, p, d\n• **Kerning** — Space between a specific letter pair\n• **Leading** — Vertical line spacing\n• **Tracking** — Uniform spacing across all letters in a block" },
        { id:"b3l2", title:"Font Classifications", tip:"On fonts.google.com, find 3 excellent serif + sans-serif pairings. Save them.",
          content:"**Serif** (Times, Garamond, Georgia) — Traditional, trustworthy, literary. Heritage brands, editorial, academia.\n\n**Sans-serif** (Helvetica, Futura, Gill Sans) — Clean, modern, neutral. Tech, UI, contemporary branding.\n\n**Script** (Pacifico, Dancing Script) — Personal, handcrafted warmth. Weddings, food, lifestyle.\n\n**Display** (Impact, decorative) — Strong personality, limited readability. Headlines *only*, never body text.\n\n**Monospace** (Courier, Roboto Mono) — Technical, coding, typewriter aesthetic.\n\n**The golden rule:** Maximum 2 fonts per design. One for headings, one for body. They must *contrast* in classification — a serif headline with a sans body is the classic power pairing." },
        { id:"b3l3", title:"Type Hierarchy & Readability", tip:"Find a magazine spread you love. Identify all 4 hierarchy levels and measure the size differences.",
          content:"**Type hierarchy** guides the viewer's eye in the exact order you intend.\n\n**4 levels of hierarchy:**\n1. **Display/Headline** — Largest, boldest. The hook. Makes them stop.\n2. **Subheading** — Supports and unpacks the headline.\n3. **Body copy** — The main content. Must be the most readable.\n4. **Caption/Label** — Smallest. Supplementary detail.\n\n**Hard readability rules:**\n• Body text: 16–20px on screen, 10–12pt in print\n• Line length: 50–75 characters per line (ideal)\n• Line height: 1.4–1.6× font size for body\n• NEVER all-caps for long text blocks\n• High contrast between text and background — always" },
      ]},
      { id:"b4", title:"Design Principles (CRAP)", icon:"▣", time:"30 min", lessons:[
        { id:"b4l1", title:"Contrast — Making Things Stand Out", tip:"Take any design and increase contrast between elements by 30%. Compare before and after.",
          content:"**Contrast** is the difference between elements. Without contrast, nothing stands out and nothing communicates.\n\nContrast through:\n• **Size** — Large headline vs. small body text\n• **Color** — Light vs. dark, warm vs. cool\n• **Weight** — Bold vs. thin\n• **Style** — Serif vs. sans-serif\n• **Shape** — Round vs. angular, organic vs. geometric\n\n**The cardinal rule:** If two things are NOT the same, make them *very* different. Slight differences look like mistakes. Bold differences look intentional.\n\n**Accessibility:** Body text on its background needs a 4.5:1 contrast ratio minimum (WCAG AA standard). Always check." },
        { id:"b4l2", title:"Repetition, Alignment & Proximity", tip:"Consciously apply each CRAP principle to a business card design. Note each improvement.",
          content:"**Repetition** — Repeat visual elements to create unity.\nRepeat your brand's colors, fonts, spacing patterns, and shapes. Repetition is what makes a design system *feel* cohesive and a brand *feel* recognizable across every touchpoint.\n\n**Alignment** — Everything must connect visually to something else.\nAvoid random placement. Align to grid lines, edges of other elements, invisible axes. Left alignment is almost always most readable.\n\n**Proximity** — Group related items. Separate unrelated ones.\nItems placed close together appear related. Use proximity to organize information *before* adding any visual decoration. Structure first, style second.\n\nThese three, with Contrast, form C.R.A.P. — the four pillars every working designer internalizes completely." },
      ]},
      { id:"b5", title:"Figma Fundamentals", icon:"⬡", time:"50 min", lessons:[
        { id:"b5l1", title:"Why Figma & Your Workspace", tip:"Spend 15 minutes clicking everything in Figma. Break things. Learn the interface fearlessly.",
          content:"Figma is the global industry standard for design. Browser-based, free to start, and used by Google, Airbnb, Spotify, and virtually every major product company.\n\n**Why Figma dominates:**\n• Real-time multiplayer collaboration (like Google Docs)\n• Works in any browser on any OS\n• Powerful free tier\n• Enormous plugin ecosystem\n• Auto Layout for responsive design\n• Design Variables for token systems\n\n**Interface map:**\n• Canvas — Your infinite workspace\n• Layers panel (left) — Every element's home\n• Properties panel (right) — Edit selected elements\n• Toolbar (top) — All creation tools\n\n**Core shortcuts:**\nV=Select · F=Frame · R=Rect · T=Text · Cmd+Z=Undo · Cmd+G=Group · Cmd+D=Duplicate · Cmd+Alt+K=Component" },
        { id:"b5l2", title:"Frames, Shapes & Auto Layout", tip:"Design a business card in Figma: 90×54mm, company name, email, phone. Practice alignment.",
          content:"**Frames** are Figma's foundational concept — the container for all your designs. Press F, drag to create, or choose a preset (iPhone 14, MacBook, etc.).\n\n**Essential tools:**\n• **Rectangle (R)** — Drag to create. Corner radius makes rounded edges.\n• **Text (T)** — Click to type, double-click to edit.\n• **Pen (P)** — Draw custom vector shapes and paths.\n\n**Properties panel:**\n• W/H — Dimensions (lock icon to constrain ratio)\n• X/Y — Exact canvas position\n• Fill — Color, gradient, or image\n• Stroke — Border color and weight\n• Effects — Shadows, blurs\n\n**Auto Layout (Shift+A)** — Makes frames that automatically resize and reflow their contents. The single most important feature for UI and component design. Master this first." },
        { id:"b5l3", title:"Styles, Components & Export", tip:"Export your business card as PNG @2× and as PDF. Compare the quality difference.",
          content:"**Color Styles:** Select element → click Fill swatch → pick color → '+' button → name it → reuse everywhere. One color change updates all instances. This is how design systems begin.\n\n**Text Styles:** Same process. Define H1, H2, Body, Caption as named styles. Changing a style updates every use of it instantly.\n\n**Components (Cmd+Alt+K):** Turn any element into a reusable component. Every copy is an *instance* that inherits the master's changes. Use **Variants** to create component states (Default, Hover, Active, Disabled).\n\n**Exporting:**\n1. Select frame or element\n2. Right panel → Export section → '+'\n3. Format: PNG (transparency), JPG (photos), SVG (scalable vectors), PDF (print)\n4. Scale: 1× (standard), 2× (retina)\n5. Click Export\n\n**Pro tip:** Export parent frames to capture entire compositions as single images." },
      ]},
    ]
  },
  intermediate: {
    label:"Intermediate", color:"#ff2222", icon:"◆",
    desc:"Refine your craft. Tackle real projects.",
    modules:[
      { id:"i1", title:"Brand Identity Design", icon:"◈", time:"60 min", lessons:[
        { id:"i1l1", title:"What Makes a Great Logo?", tip:"Sketch 20 logo thumbnails for an imaginary brand in 20 minutes. Speed kills perfectionism.",
          content:"Five qualities define every great logo:\n\n**Simple** — Recognizable in a single glance, even at 16px.\n**Memorable** — Distinctive enough to recall after one brief exposure.\n**Timeless** — The Nike swoosh looks as current today as in 1971.\n**Versatile** — Works in black & white, embroidered, on billboards, as a favicon.\n**Appropriate** — Matches the brand's personality and audience expectations.\n\n**Logo type spectrum:**\n• Wordmark — Brand name as designed type (Google, FedEx, Coca-Cola)\n• Lettermark — Initials only (IBM, HBO, NASA, LV)\n• Symbol/Icon — Abstract or pictorial (Apple, Nike, Twitter)\n• Combination mark — Icon + wordmark (most common professionally)\n• Emblem — Text inside a shape (Starbucks, Harley-Davidson)\n\n**The black & white test:** If it doesn't work in solid black, it doesn't work at all." },
        { id:"i1l2", title:"Building a Brand Color System", tip:"Create a 5-color system for an imaginary brand. Give each color a name, not just a code.",
          content:"Professional brands use complete, documented color systems — not just a 'favorite color.'\n\n**Full system structure:**\n• **Primary (1-2)** — Dominant brand colors. Used most frequently.\n• **Secondary (2-4)** — Supporting palette for depth and variety.\n• **Neutral (2-3)** — Backgrounds and body text. Usually whites, grays, blacks.\n• **Semantic** — Green=Success, Yellow=Warning, Red=Error, Blue=Info.\n\n**The 60-30-10 rule:**\n60% = dominant neutral (background)\n30% = secondary brand color\n10% = accent (CTAs, key highlights)\n\n**Document everything:** For each color: HEX, RGB, CMYK, and Pantone equivalent. You won't always have Figma access." },
        { id:"i1l3", title:"Typography in Branding", tip:"Redesign the same company name using 5 different font classifications. Watch the personality shift.",
          content:"Typography is the most underutilized branding lever. A distinctive typeface can be as recognizable as a logo.\n\n**Brand type system:**\n1. **Display type** — Expressive, large-scale headlines. Can be highly decorative.\n2. **Brand typeface** — The consistent workhorse across all materials.\n3. **Body type** — Maximum readability. Should disappear and let content shine.\n\n**Type personality:**\n• Geometric sans (Futura, Avenir) → Modern, rational, precise\n• Humanist sans (Gill Sans, Myriad) → Warm, approachable, friendly\n• Old-style serif (Garamond, Caslon) → Heritage, intellectual, established\n• Slab serif (Rockwell, Clarendon) → Bold, industrial, confident\n• Modern serif (Didot, Bodoni) → Fashion, luxury, editorial glamour\n\n**Licensing:** Always verify commercial rights before client work." },
      ]},
      { id:"i2", title:"Grid Systems & Layout", icon:"▤", time:"45 min", lessons:[
        { id:"i2l1", title:"The 12-Column Grid", tip:"Recreate the layout of a site you admire using only rectangles on a 12-column grid.",
          content:"The 12-column grid is the industry standard. Used in Bootstrap, Material Design, and Apple's HIG.\n\n**Why 12?** It divides evenly by 1, 2, 3, 4, 6, and 12 — maximum layout flexibility from one system.\n\n**Grid anatomy:**\n• Column — Vertical division unit\n• Gutter — Gap between columns\n• Margin — Outer edge space\n\n**Common configurations:**\n• Full-width (12 cols) — Hero sections, full-bleed imagery\n• Two-column equal (6+6) — Side-by-side content\n• Asymmetric (8+4 or 9+3) — Main content + sidebar\n• Three-column (4+4+4) — Feature grids\n• Four-column (3+3+3+3) — Card and product grids\n\nIn Figma: Select frame → Layout Grid panel → Columns → count=12, set gutter and margins." },
        { id:"i2l2", title:"Responsive Design Thinking", tip:"Design the same landing section at mobile, tablet, and desktop. Study every layout decision.",
          content:"Every design must work across all screen sizes.\n\n**Standard breakpoints:**\n• Mobile: 375-428px\n• Tablet: 768-1024px\n• Desktop: 1280px+\n• Wide: 1440-1920px\n\n**Mobile-first approach:**\nAlways start with mobile. It forces ruthless prioritization. It's far easier to expand a simple layout than to compress a complex one.\n\n**Responsive patterns:**\n• **Stack** — Multi-column collapses to single column\n• **Collapse** — Navigation hides behind hamburger menus\n• **Reflow** — Content reorders to match mobile context\n• **Scale** — Images and type scale proportionally\n\nIn Figma: Create separate frames per breakpoint. Name them clearly (e.g., 'Hero/Mobile', 'Hero/Desktop'). Use Auto Layout + constraints." },
      ]},
      { id:"i3", title:"UI Design", icon:"◻", time:"55 min", lessons:[
        { id:"i3l1", title:"UI vs UX", tip:"Use an app you hate. List every UX friction point. Then list separate UI improvements.",
          content:"**UX (User Experience)** — How the product *works*.\n• User research and behavioral analysis\n• Information architecture\n• User flows and journey mapping\n• Wireframing and low-fidelity prototyping\n• Usability testing\n**Core question:** *Is this useful? Can people figure it out?*\n\n**UI (User Interface)** — How the product *looks*.\n• Color, typography, iconography systems\n• Component design: buttons, forms, cards, navigation\n• Visual hierarchy and spatial layout\n• Motion and micro-interaction design\n**Core question:** *Is this beautiful? Is it consistent? Is it accessible?*\n\n**The truth:** Great products need both. Great UX with bad UI = functional but untrustworthy. Great UI with bad UX = beautiful but unusable. Most product designers own both today." },
        { id:"i3l2", title:"Component Design & Design Systems", tip:"Build a complete button component with all 5 states in Figma using Variants.",
          content:"Design systems are collections of reusable components governed by clear, documented standards.\n\n**Core components to design:**\n• Buttons — Primary, Secondary, Ghost, Danger, Disabled\n• Typography — H1–H6, Body, Caption, Label as named styles\n• Forms — Input, Dropdown, Checkbox, Radio, Toggle\n• Cards — Content, Product, Profile, Stat variants\n• Navigation — Top bar, Sidebar, Tabs, Breadcrumbs\n• Feedback — Toast, Modal, Empty state, Loading skeleton\n\n**Always design all states:**\n• Default · Hover · Active/Pressed · Focused · Disabled · Error\n\nIn Figma: Use Components (Cmd+Alt+K) + Variants to build living design systems that stay perfectly consistent across your entire project and team." },
        { id:"i3l3", title:"The 8pt Spacing Grid", tip:"Audit your most recent design. Fix everything not on multiples of 8. Feel the difference.",
          content:"The **8pt grid** is the most widely adopted spacing system in professional UI design.\n\n**The rule:** All spacing and sizing values are multiples of 8.\n4, 8, 12, 16, 24, 32, 48, 64, 96, 128...\n\n**Why it works:**\n• Most screen pixel densities divide by 8\n• Creates automatic visual rhythm\n• Makes designer-developer handoff completely predictable\n• Eliminates arbitrary spacing decisions\n\n**By category:**\n• Micro (4-8pt) — Icon-to-label, inside tags and badges\n• Component (16-24pt) — Button padding, card internal spacing\n• Layout (32-64pt) — Column gaps, section padding\n• Page (64-120pt) — Spacing between major page sections\n\nFigma → Preferences → Nudge Amount → set to 8 (Shift+Arrow nudges 8pt automatically)." },
      ]},
    ]
  },
  advanced: {
    label:"Advanced", color:"#ffffff", icon:"★",
    desc:"Think at creative director level. Build at scale.",
    modules:[
      { id:"a1", title:"Design Systems at Scale", icon:"◉", time:"70 min", lessons:[
        { id:"a1l1", title:"Production Design Systems", tip:"Audit Material Design or Apple HIG. Map every token category and naming pattern.",
          content:"A mature design system is a *product* that serves designers and engineers equally, at scale.\n\n**System anatomy:**\n\n**1. Foundation tokens:**\nSemantic color tokens (`color.action.primary`, not just `#FF4D2E`)\nTypography, spacing, elevation, border radius, and motion tokens\n\n**2. Core components (50+):**\nEvery variant, every state, accessibility built in from the start\n\n**3. Pattern library:**\nComposed patterns — forms, data tables, complex navigation flows\n\n**4. Documentation:**\nUsage guidelines, do/don't examples, full code docs via Storybook\n\n**Token naming:** `category.property.variant.state`\nExample: `color.text.secondary.disabled` or `spacing.component.padding.sm`\n\n**Tool stack:** Figma + Tokens Studio → Style Dictionary → Storybook → codebase" },
        { id:"a1l2", title:"Developer Handoff Mastery", tip:"Pair with a developer for one day. Watch them interpret your designs. You'll learn more than months alone.",
          content:"The designer-developer relationship makes or breaks products. Perfect handoff saves weeks.\n\n**What engineers actually need:**\n• Exact values: px, HEX, rem, font weights\n• All states of every interactive component\n• Assets exported at the right resolution and format\n• Naming that matches or maps to the codebase\n• Full animation specs: easing, duration, triggers, meaning\n\n**Figma Dev Mode:**\nAuto-generates CSS, iOS Swift, and Android Compose snippets. Always walk developers through it live — never just send a link.\n\n**The Loom principle:**\nA 5-minute Loom video walkthrough prevents 80% of clarification messages. Record component by component, explaining intent and interaction behavior.\n\n**Animation spec format:**\nEasing curve + duration + delay + trigger + semantic meaning" },
      ]},
      { id:"a2", title:"Brand Strategy & Creative Direction", icon:"▲", time:"65 min", lessons:[
        { id:"a2l1", title:"Leading Brand Discovery", tip:"Run a 30-minute discovery interview with someone building a small business. Document every answer.",
          content:"Before any design begins, strategy must be established. Senior designers facilitate this process.\n\n**Discovery questions:**\n• What do you do, and for exactly whom?\n• Who are your top 3 competitors? How are you genuinely different?\n• What 3 words should people associate with your brand?\n• What brands do you admire *outside* your industry, and why?\n• What is your brand definitively *not*?\n• Where is this brand in 5 years?\n\n**Brand archetypes (Jungian framework):**\nHero · Rebel · Sage · Innocent · Explorer · Ruler · Creator · Caregiver · Magician · Jester · Lover · Everyman\n\nThe archetype gives you a creative north star. Every design decision filters through: *does this fit our archetype?*\n\n**Deliverable:** A Brand Brief document with positioning, personality, voice, and visual moodboard." },
        { id:"a2l2", title:"Presenting Creative Work", tip:"Present a past project to a friend as if they're a client. Record it. Watch it back. Repeat.",
          content:"Presenting design is a career-defining skill. Great designers who present poorly lose to average designers who present brilliantly.\n\n**The 3-concept rule:**\nAlways present 3 distinct directions with different strategic rationales. Not 3 variations of the same idea.\n\n**Presentation structure:**\n1. Recap the brief — prove you listened\n2. Strategic rationale — the 'why' before the 'what'\n3. Design reveal — build from concept to full application\n4. Real-world mockups — ground it in context\n5. Guide feedback — ask *specific* questions\n\n**Handling feedback:**\n• 'What isn't feeling right?' goes deeper than 'I don't like it'\n• Separate strategy feedback from aesthetic feedback\n• Never say 'that's just your taste' — explore the real concern\n\n**Remote:** Figma Prototype + live walkthrough. Never send designs cold." },
      ]},
      { id:"a3", title:"Portfolio & Career", icon:"◇", time:"50 min", lessons:[
        { id:"a3l1", title:"Portfolio That Gets You Hired", tip:"Rewrite one case study using the Problem → Process → Solution → Impact structure.",
          content:"Your portfolio is your most important career asset. Curate it with the same ruthlessness you apply to your designs.\n\n**Quality over quantity:**\n5 extraordinary case studies beat 20 mediocre samples. Every single time.\n\n**Perfect case study structure:**\n1. **The Problem** — Client, challenge, constraints, audience\n2. **The Process** — Research, sketches, iterations, and the *why* behind every major decision\n3. **The Solution** — Final work in real-world context (mockups, not flat files on white)\n4. **The Impact** — Metrics, testimonials, business results\n\n**Platforms:** Framer (fast, modern), Cargo (editorial, art-forward), Webflow (fully custom), Squarespace (quick launch)\n\n**What hirers evaluate, in order:**\n1. Can they solve real problems? (process)\n2. Strong craft? (execution quality)\n3. Do I want to work with this human? (personality)" },
        { id:"a3l2", title:"Freelance vs Studio vs In-House", tip:"List your top 3 career priorities. Map them honestly to one of the three paths.",
          content:"Three very different career paths — each with real trade-offs you should understand clearly.\n\n**🏢 In-house designer:**\n✓ Stability, benefits, deep product knowledge, large teams\n✓ Work on one product in genuine depth over time\n✗ Slower progression, less variety, can feel creatively constrained\n*Best for:* Designers who want depth or value stability\n\n**🎨 Design studio / agency:**\n✓ Huge variety of industries and projects\n✓ Accelerated learning from senior talent and creative directors\n✗ Tight deadlines, client unpredictability\n*Best for:* Early-career designers who want rapid, broad skill growth\n\n**💻 Freelance:**\n✓ Full autonomy, choose every client, location freedom\n✓ Highest earning ceiling\n✗ Inconsistent income, you handle all sales, admin, tax\n*Best for:* Experienced designers with a network and real self-discipline\n\n**2024 rates (USD/hr):**\nJunior: $45-75 · Mid: $75-125 · Senior: $125-200 · CD: $150-300+" },
      ]},
    ]
  }
};

// ── QUIZ QUESTIONS ────────────────────────────────────────────────────────────
const QUIZ_Q = [
  {q:"What color results from mixing Red and Blue pigments?",opts:["Orange","Green","Purple","Brown"],ans:2,cat:"Color Theory"},
  {q:"What does 'kerning' mean in typography?",opts:["Line height","Space between specific letter pairs","Font weight","Paragraph indent"],ans:1,cat:"Typography"},
  {q:"The acronym C.R.A.P. stands for Contrast, Repetition, Alignment, and...?",opts:["Position","Proportion","Proximity","Pattern"],ans:2,cat:"Design Principles"},
  {q:"Which color model is used for screen and digital design?",opts:["CMYK","Pantone","RGB","LAB"],ans:2,cat:"Color Theory"},
  {q:"A 'complementary' color scheme uses colors that are...",opts:["Adjacent on the wheel","Opposite on the wheel","Evenly spaced by three","All the same hue"],ans:1,cat:"Color Theory"},
  {q:"What is the standard number of columns in a professional grid system?",opts:["8","10","12","16"],ans:2,cat:"Layout"},
  {q:"Which font classification has small decorative strokes at letterform ends?",opts:["Sans-serif","Script","Serif","Monospace"],ans:2,cat:"Typography"},
  {q:"What is the ideal character count per line for comfortable body text?",opts:["20-35","50-75","100-120","30-45"],ans:1,cat:"Typography"},
  {q:"In the 8pt spacing system, which value is NOT standard?",opts:["16px","24px","28px","32px"],ans:2,cat:"UI Design"},
  {q:"'Leading' in typography refers to...",opts:["First letter styling","Vertical line spacing","Font weight","Letter pair spacing"],ans:1,cat:"Typography"},
  {q:"Which company did Paul Rand NOT design a logo for?",opts:["IBM","ABC","Apple","UPS"],ans:2,cat:"Design History"},
  {q:"A monochromatic palette uses...",opts:["Complementary colors","One hue in different values","Three evenly spaced hues","Adjacent colors only"],ans:1,cat:"Color Theory"},
  {q:"What does 'x-height' refer to in typography?",opts:["Cap height","Height of lowercase letters","Descender length","Font file size"],ans:1,cat:"Typography"},
  {q:"Minimum contrast ratio for normal text per WCAG AA accessibility standard?",opts:["2:1","3:1","4.5:1","7:1"],ans:2,cat:"Accessibility"},
  {q:"What does UX stand for?",opts:["Universal Experience","User Experience","Unique Expression","Unified Exchange"],ans:1,cat:"UI/UX"},
  {q:"The 'rule of thirds' divides the canvas into...",opts:["4 equal parts","A 3×3 grid","Diagonal halves","Golden ratio sections"],ans:1,cat:"Composition"},
  {q:"Which file format is best for logos to ensure infinite scalability?",opts:["JPG","PNG","SVG","GIF"],ans:2,cat:"File Formats"},
  {q:"What brand archetype is Apple most associated with?",opts:["The Hero","The Creator","The Rebel","The Sage"],ans:1,cat:"Branding"},
  {q:"White space in design primarily serves to...",opts:["Save ink","Improve readability and focus","Signal minimalism","Reduce file size"],ans:1,cat:"Layout"},
  {q:"'Saturation' in color theory refers to...",opts:["How dark a color is","The pure color name","The intensity or purity of a color","Color temperature"],ans:2,cat:"Color Theory"},
];

// ── BRAND STUDIO GAME DATA ────────────────────────────────────────────────────
const BRAND_BRIEFS = [
  {
    brand:"Serenity Spa", industry:"Luxury Wellness",
    brief:"A high-end day spa targeting affluent urban professionals who want a premium escape. The brand should feel tranquil, sophisticated, and exclusive.",
    rounds:[
      { type:"color", question:"Which palette best communicates luxury, calm, and exclusivity?",
        options:[
          {label:"Sage Green + Warm Cream + Gold", colors:["#8faa8b","#f5efe6","#c9a84c"], correct:true, reasoning:"Soft naturals with a gold accent signal nature, calm, and exclusivity perfectly."},
          {label:"Electric Blue + Hot Pink + White", colors:["#0066ff","#ff2d78","#ffffff"], correct:false, reasoning:"Too energetic and playful. Contradicts the luxury, tranquil brief."},
          {label:"Bright Orange + Black + Yellow", colors:["#ff5500","#111111","#ffd100"], correct:false, reasoning:"High energy, urgent colors. The opposite of calm and exclusive."},
          {label:"Neon Purple + Teal + Gray", colors:["#8800ff","#00c4b4","#888888"], correct:false, reasoning:"Tech-forward and youthful. Doesn't communicate luxury spa wellness."},
        ]
      },
      { type:"font", question:"Which font pairing matches a luxury spa's personality?",
        options:[
          {label:"Thin Serif headline + Light Sans body", style:"1px / thin serif", example:"SERENITY", font:"'Georgia', serif", weight:"200", correct:true, reasoning:"A refined serif conveys elegance and heritage. Light weight signals luxury and space."},
          {label:"Bold Impact + Regular Sans", style:"heavy display", example:"SERENITY", font:"'Arial Black', sans-serif", weight:"900", correct:false, reasoning:"Too aggressive and heavy. Luxury brands rarely shout. They whisper."},
          {label:"Playful Script + Bold Slab", style:"casual script", example:"Serenity", font:"cursive", weight:"400", correct:false, reasoning:"Scripts feel informal. A bold slab clashes — too industrial for spa luxury."},
          {label:"Condensed Gothic + Monospace", style:"condensed tech", example:"SERENITY", font:"'Courier New', monospace", weight:"700", correct:false, reasoning:"Technical and industrial. Communicates the opposite of serene luxury."},
        ]
      },
      { type:"hierarchy", question:"Which layout principle best serves a luxury spa homepage hero?",
        options:[
          {label:"Large full-bleed nature image, minimal text, generous white space", correct:true, reasoning:"Luxury communicates through restraint. White space = premium. Minimal text = confidence."},
          {label:"Dense text block with many offerings listed, small imagery", correct:false, reasoning:"Cluttered layouts signal value/budget brands. Luxury brands say less, charge more."},
          {label:"Bright sale banner at top, many CTAs, high-contrast text everywhere", correct:false, reasoning:"Promotional urgency destroys luxury perception immediately."},
          {label:"Auto-playing video grid with text overlaid on every section", correct:false, reasoning:"Visual noise undermines the calm and focus a spa brand needs to project."},
        ]
      },
      { type:"identify", question:"This spa's logo has a CRAP problem. Which principle is violated?",
        problem:"The spa name 'Serenity' is set in light gray on a slightly darker gray background, surrounded by an ornate gold border.",
        options:[
          {label:"Repetition — the border style doesn't match the type", correct:false, reasoning:"The border mismatch is a style issue, but the primary design failure here is more critical."},
          {label:"Contrast — the text has insufficient contrast against the background", correct:true, reasoning:"Light gray text on slightly-darker-gray background fails accessibility AND looks unintentional."},
          {label:"Alignment — the text isn't centered precisely", correct:false, reasoning:"Alignment could be refined, but text legibility is always the primary design failure."},
          {label:"Proximity — the border is too close to the text", correct:false, reasoning:"Spacing could be improved, but the real problem is that the text is nearly invisible."},
        ]
      },
    ]
  },
  {
    brand:"Pulse", industry:"Tech Startup",
    brief:"A fast-growing B2B SaaS platform for health data analytics. Their clients are enterprise hospitals and clinics. The brand must feel innovative, trustworthy, and data-driven.",
    rounds:[
      { type:"color", question:"Which palette best communicates innovation, trust, and data-driven precision?",
        options:[
          {label:"Deep Navy + Electric Blue + White + Cyan accent", colors:["#0d1b4b","#1e54e8","#ffffff","#00d4e8"], correct:true, reasoning:"Deep navy conveys trust and authority. Electric blue signals innovation. Clean white for data clarity."},
          {label:"Hot Pink + Coral + Beige", colors:["#ff3d8a","#ff6b5b","#f5f0e8"], correct:false, reasoning:"Playful and feminine — wrong register for enterprise hospital clients who need trust signals."},
          {label:"Forest Green + Brown + Cream", colors:["#2d5016","#7c5232","#faf5e4"], correct:false, reasoning:"Natural and organic — signals wellness or sustainability, not data precision and tech."},
          {label:"Neon Green + Black + Purple", colors:["#39ff14","#000000","#8b00ff"], correct:false, reasoning:"Gaming/underground aesthetic. Enterprise buyers won't trust this with patient data."},
        ]
      },
      { type:"font", question:"Which typography best suits a health-tech B2B platform?",
        options:[
          {label:"Geometric Sans headline + Clean Sans body", style:"clean geometric", example:"PULSE", font:"'Trebuchet MS', sans-serif", weight:"700", correct:true, reasoning:"Geometric sans-serifs project rationality, precision, and modernity — exactly right for data tech."},
          {label:"Decorative Display + Script body", style:"ornate display", example:"Pulse", font:"cursive", weight:"400", correct:false, reasoning:"Decorative scripts undermine the precision and trustworthiness B2B enterprise buyers require."},
          {label:"Hand-lettered Style + Wide Condensed", style:"hand lettered", example:"Pulse", font:"'Palatino', serif", weight:"400", correct:false, reasoning:"Hand lettering feels artisanal and small-batch — not scalable enterprise tech."},
          {label:"Ultra-thin Modern + Very Heavy Display", style:"extreme weight contrast", example:"PULSE", font:"'Impact', sans-serif", weight:"900", correct:false, reasoning:"Extreme weight mismatches look trendy and unstable — undermines the 'reliable' message."},
        ]
      },
      { type:"hierarchy", question:"Best layout approach for a B2B SaaS product landing page?",
        options:[
          {label:"Clear value proposition headline, supporting sub-headline, proof stats, single CTA", correct:true, reasoning:"B2B buyers need to understand value immediately. One CTA reduces decision paralysis. Stats build trust."},
          {label:"Artistic full-screen illustration, no text above the fold, scroll to discover", correct:false, reasoning:"Enterprise buyers won't scroll to find the value. Ambiguity costs conversions."},
          {label:"6+ competing CTAs, multiple offers, dense feature list all in the hero", correct:false, reasoning:"Too many choices paralyze decision-making. Focus converts better than overwhelming."},
          {label:"Large founder photo, personal story, mission-driven text first", correct:false, reasoning:"Buyers need product value first. Personal storytelling works lower in the funnel, not in the hero."},
        ]
      },
      { type:"identify", question:"The Pulse dashboard UI has a CRAP principle violation. What is it?",
        problem:"The dashboard has: a large data chart on the left, a small chart on the right, navigation across the top, and several action buttons — all in the same exact size, same weight, same blue color, nothing visually larger or different.",
        options:[
          {label:"Proximity — related items aren't grouped together", correct:false, reasoning:"Grouping could be refined, but there's a more fundamental visual problem here."},
          {label:"Repetition — colors aren't consistent with the brand", correct:false, reasoning:"Consistent use of one color is actually too much repetition, but that's not the core issue."},
          {label:"Contrast — nothing stands out, creating visual confusion", correct:true, reasoning:"When everything is the same size, weight, and color, there's no visual hierarchy and nothing to guide the eye."},
          {label:"Alignment — elements aren't aligned to a grid", correct:false, reasoning:"Alignment could be improved, but the primary failure is the absence of any visual contrast or hierarchy."},
        ]
      },
    ]
  },
  {
    brand:"Crumb & Co.", industry:"Artisan Bakery",
    brief:"A neighborhood artisan bakery known for sourdough and seasonal pastries. The brand targets foodies, young families, and work-from-home creatives. Warm, handcrafted, authentic.",
    rounds:[
      { type:"color", question:"Which palette best communicates warmth, craft, and artisan authenticity?",
        options:[
          {label:"Warm Wheat + Terracotta + Forest Green + Cream", colors:["#e8c97a","#c4622d","#4a7c59","#faf5e8"], correct:true, reasoning:"Earthy, warm tones reference the baking craft directly. Terracotta = oven warmth, wheat = bread."},
          {label:"Cold Blue + Silver + White", colors:["#1a4a8a","#c0c0c0","#ffffff"], correct:false, reasoning:"Cold and clinical. Communicates technology or healthcare, not warm handcrafted baking."},
          {label:"Hot Pink + Black + Neon Yellow", colors:["#ff1493","#000000","#ffff00"], correct:false, reasoning:"High-energy, urban, edgy. Contradicts artisan authenticity and warmth."},
          {label:"Purple + Navy + Gray", colors:["#6a1b9a","#1a237e","#757575"], correct:false, reasoning:"Cool, corporate, formal. None of the warmth or craft quality the bakery brief requires."},
        ]
      },
      { type:"font", question:"Which font pairing fits an artisan bakery brand?",
        options:[
          {label:"Hand-crafted Serif headline + Warm humanist Sans body", style:"artisan serif", example:"Crumb & Co.", font:"'Georgia', serif", weight:"600", correct:true, reasoning:"Serif headlines evoke heritage and craft. A humanist sans for body text keeps readability warm and approachable."},
          {label:"Technical Monospace + Condensed Gothic", style:"technical mono", example:"CRUMB & CO.", font:"'Courier New', monospace", weight:"700", correct:false, reasoning:"Monospace and condensed gothic communicate tech and precision — the opposite of handcrafted warmth."},
          {label:"Ultra-modern Geometric Sans everywhere", style:"clean geometric all", example:"CRUMB & CO.", font:"'Trebuchet MS', sans-serif", weight:"400", correct:false, reasoning:"Too cold and corporate for a neighborhood bakery that sells warmth and authenticity."},
          {label:"Heavy Display Slab + Heavy Body Text", style:"heavy slab all", example:"CRUMB & CO.", font:"'Georgia', serif", weight:"900", correct:false, reasoning:"Too heavy throughout. A bakery brand needs warmth and approachability, not aggressive weight."},
        ]
      },
      { type:"hierarchy", question:"Best design approach for the bakery's weekly menu board?",
        options:[
          {label:"Featured item large at top, categories mid-size, items and prices small, accent colors for specials", correct:true, reasoning:"Clear hierarchy guides the eye naturally from featured → categories → items. Color accents highlight specials effectively."},
          {label:"All items same size, alphabetical order, no visual hierarchy", correct:false, reasoning:"Equal visual weight creates visual noise and makes the menu exhausting to read."},
          {label:"Giant wall of text with no size variation or categories", correct:false, reasoning:"No hierarchy means the viewer has no guidance. They'll disengage quickly."},
          {label:"Only imagery, no text, customer must ask for prices", correct:false, reasoning:"Beautiful, but fails functionally. A menu must communicate both options and prices clearly."},
        ]
      },
      { type:"identify", question:"The bakery's packaging has a design issue. Identify which CRAP principle is failing.",
        problem:"The box has the logo top-left, the flavor description bottom-right, the price top-right, and the tagline bottom-left — all spread to the four corners with a large empty center.",
        options:[
          {label:"Contrast — all text is the same color and size", correct:false, reasoning:"Contrast could be improved, but there's a more spatial/structural problem here."},
          {label:"Repetition — the logo style doesn't repeat elsewhere on the box", correct:false, reasoning:"Brand consistency matters, but that's not the primary structural failure visible here."},
          {label:"Proximity — related information isn't grouped together", correct:true, reasoning:"Price, product name, flavor, and brand are related and should be grouped. Spreading them to four corners creates disconnection and confusion."},
          {label:"Alignment — nothing aligns to a clear grid", correct:false, reasoning:"Alignment could be more rigorous, but the fundamental failure is that related information is scattered."},
        ]
      },
    ]
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen]       = useState("loading");
  const [user, setUser]           = useState(null);
  const [tab, setTab]             = useState("dashboard");
  const [completed, setCompleted] = useState({});
  const [xp, setXp]               = useState(0);
  const [streak]                  = useState(3);
  const [lessonModal, setLessonModal] = useState(null); // {lesson, levelKey, mod}
  const [viewingLevel, setViewingLevel]   = useState(null);
  const [viewingModule, setViewingModule] = useState(null);
  const [expandedMod, setExpandedMod]     = useState(null);

  useEffect(() => { setTimeout(() => setScreen("auth"), 3400); }, []);

  const handleLogin = async (userData) => {
    setUser(userData);
    // Load saved progress for this user
    try {
      const prog = await window.storage.get(`progress_${userData.email}`);
      if (prog) { const p = JSON.parse(prog.value); setCompleted(p.completed||{}); setXp(p.xp||0); }
    } catch {}
    setScreen("app");
  };

  const saveProgress = useCallback(async (newCompleted, newXp, email) => {
    try { await window.storage.set(`progress_${email}`, JSON.stringify({ completed: newCompleted, xp: newXp })); } catch {}
  }, []);

  const markLesson = (id) => {
    if (!completed[id]) {
      const nc = { ...completed, [id]: true };
      const nx = xp + 50;
      setCompleted(nc); setXp(nx);
      if (user?.email) saveProgress(nc, nx, user.email);
    }
  };

  const addXp = (n) => {
    const nx = xp + n;
    setXp(nx);
    if (user?.email) saveProgress(completed, nx, user.email);
  };

  const allLessons   = Object.values(LEVELS).flatMap(l => l.modules.flatMap(m => m.lessons));
  const totalLessons = allLessons.length;
  const doneCount    = Object.keys(completed).length;
  const overallPct   = Math.round((doneCount / totalLessons) * 100);

  const levelStats = (key) => {
    const lvl  = LEVELS[key];
    const all  = lvl.modules.flatMap(m => m.lessons);
    const done = all.filter(l => completed[l.id]).length;
    return { total: all.length, done, pct: Math.round((done / all.length) * 100) };
  };

  if (screen === "loading") return <LoadingScreen />;
  if (screen === "auth")    return <AuthScreen onLogin={handleLogin} />;

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:C.bg, height:"100vh", color:C.text, display:"flex", flexDirection:"column", overflow:"hidden" }}>

        {/* TOP BAR */}
        <header style={{ height:56, background:"rgba(255,255,255,.92)", backdropFilter:"blur(20px)", borderBottom:`1px solid #e0e0e0`, padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0, zIndex:30 }}>
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <div style={{ width:30, height:30, borderRadius:8, background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontFamily:"'Syne',sans-serif", fontWeight:900, boxShadow:`0 3px 12px rgba(255,77,46,.4)` }}>G</div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, letterSpacing:"-0.5px", color:"#ff1a1a" }}>GRAPHEE</span>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <Chip icon="⚡" val={`${xp} XP`} col={C.yellow} />
            <Chip icon="🔥" val={`${streak}`} col={C.accent2} />
            <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, cursor:"pointer" }}>
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
          </div>
        </header>

        <div style={{ flex:1, display:"flex", overflow:"hidden" }}>
          {/* SIDEBAR */}
          <aside style={{ width:210, borderRight:"1px solid #e0e0e0", background:"#f8f8f8", padding:"14px 10px", display:"flex", flexDirection:"column", gap:3, flexShrink:0, overflowY:"auto" }}>
            {[["dashboard","⊞","Dashboard"],["learn","◉","Learn"],["game","▶","Games"],["profile","◎","Profile"]].map(([id,ic,lb]) => (
              <button key={id} onClick={() => setTab(id)} className="tabBtn ripple"
                style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:10, border:"none", fontFamily:"inherit", fontSize:13, fontWeight:500, cursor:"pointer", transition:"all .18s", textAlign:"left",
                  background: tab===id ? "rgba(255,77,46,.12)" : "transparent",
                  color: tab===id ? C.accent : C.muted }}>
                <span style={{ fontSize:15 }}>{ic}</span> {lb}
                {tab===id && <div style={{ marginLeft:"auto", width:4, height:4, borderRadius:"50%", background:C.accent }} />}
              </button>
            ))}

            <div style={{ margin:"16px 0 8px", padding:"0 4px" }}>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:C.dim, marginBottom:8 }}>Learning Paths</div>
              {Object.entries(LEVELS).map(([key, lvl]) => {
                const s = levelStats(key);
                return (
                  <button key={key} onClick={() => { setTab("learn"); setViewingLevel(key); setViewingModule(null); }}
                    style={{ width:"100%", padding:"8px 6px", borderRadius:9, border:"none", background:"transparent", cursor:"pointer", textAlign:"left", fontFamily:"inherit", marginBottom:3 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                      <span style={{ fontSize:11, fontWeight:600, color:C.muted }}>{lvl.icon} {lvl.label}</span>
                      <span style={{ fontSize:10, color:lvl.color, fontWeight:700 }}>{s.pct}%</span>
                    </div>
                    <div style={{ height:2, background:C.border, borderRadius:1, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${s.pct}%`, background:lvl.color, borderRadius:1, transition:"width .6s" }} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop:"auto", padding:"12px 6px 4px", borderTop:`1px solid ${C.border}` }}>
              <div style={{ fontSize:11, color:C.dim, marginBottom:3 }}>Overall</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:C.text }}>{overallPct}<span style={{ fontSize:12, color:C.accent }}>%</span></div>
              <div style={{ fontSize:10, color:C.dim }}>{doneCount}/{totalLessons} lessons</div>
            </div>
          </aside>

          {/* PAGE CONTENT */}
          <main style={{ flex:1, overflowY:"auto", overflowX:"hidden" }}>
            {tab==="dashboard" && <DashboardTab user={user} xp={xp} streak={streak} overallPct={overallPct} doneCount={doneCount} totalLessons={totalLessons} levelStats={levelStats} setTab={setTab} setViewingLevel={setViewingLevel} setViewingModule={setViewingModule} />}
            {tab==="learn"     && <LearnTab completed={completed} levelStats={levelStats} viewingLevel={viewingLevel} setViewingLevel={setViewingLevel} viewingModule={viewingModule} setViewingModule={setViewingModule} expandedMod={expandedMod} setExpandedMod={setExpandedMod} onLesson={(l,lk,m) => setLessonModal({lesson:l,levelKey:lk,mod:m})} />}
            {tab==="game"      && <GamesTab onXp={addXp} />}
            {tab==="profile"   && <ProfileTab user={user} xp={xp} streak={streak} doneCount={doneCount} totalLessons={totalLessons} levelStats={levelStats} onLogout={() => { setUser(null); setScreen("auth"); }} />}
          </main>
        </div>

        {lessonModal && (
          <LessonModal {...lessonModal} completed={completed} onMark={markLesson} onClose={() => setLessonModal(null)} />
        )}
      </div>
    </>
  );
}

// ── CHIP HELPER ────────────────────────────────────────────────────────────────
function Chip({ icon, val, col }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:5, background:C.card, border:`1px solid ${C.border}`, borderRadius:100, padding:"5px 12px" }}>
      <span style={{ fontSize:12 }}>{icon}</span>
      <span style={{ fontSize:12, fontWeight:600, color:col }}>{val}</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase]       = useState(0);
  const tips = ["Learning color theory…","Studying typography…","Exploring grid systems…","Loading brand exercises…","Preparing your journey…"];
  const [tipIdx, setTipIdx]     = useState(0);

  useEffect(() => {
    setTimeout(() => setPhase(1), 500);
    const prog = setInterval(() => setProgress(p => { if(p>=100){clearInterval(prog);return 100;} return Math.min(100,p+Math.random()*7+2); }), 90);
    const tip  = setInterval(() => setTipIdx(i => (i+1)%tips.length), 700);
    return () => { clearInterval(prog); clearInterval(tip); };
  }, []);

  return (
    <div style={{ position:"fixed", inset:0, background:C.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"'Plus Jakarta Sans',sans-serif", overflow:"hidden" }}>
      <style>{GLOBAL_CSS}</style>
      {/* orbs */}
      <div style={{ position:"absolute", top:"15%", left:"20%", width:420, height:420, borderRadius:"50%", background:`radial-gradient(circle,rgba(255,26,26,.18) 0%,transparent 70%)`, animation:"floatY 6s ease-in-out infinite" }} />
      <div style={{ position:"absolute", bottom:"20%", right:"15%", width:300, height:300, borderRadius:"50%", background:`radial-gradient(circle,rgba(255,77,46,.1) 0%,transparent 70%)`, animation:"floatY 8s ease-in-out infinite reverse" }} />
      {/* particles */}
      {[...Array(14)].map((_,i)=>(
        <div key={i} style={{ position:"absolute", width:i%4===0?5:3, height:i%4===0?5:3, borderRadius:"50%", background:i%2===0?C.accent:C.purple, top:`${10+i*6}%`, left:`${4+i*7}%`, opacity:.2+(i%5)*.08, animation:`floatY ${2.5+i*.35}s ease-in-out infinite`, animationDelay:`${i*.2}s` }} />
      ))}

      {/* Logo spinner */}
      <div className="float" style={{ marginBottom:48 }}>
        <div style={{ position:"relative", width:100, height:100, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div className="spinRing" style={{ position:"absolute", inset:0, borderRadius:"50%", border:"2px solid transparent", borderTopColor:C.accent, borderRightColor:C.purple }} />
          <div style={{ position:"absolute", inset:10, borderRadius:"50%", border:`1px solid rgba(255,255,255,.05)` }} />
          <div style={{ width:70, height:70, borderRadius:18, background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:30, fontFamily:"'Syne',sans-serif", fontWeight:900, boxShadow:`0 10px 40px rgba(255,77,46,.45),0 0 60px rgba(255,26,26,.2)` }} className="pulse">G</div>
        </div>
      </div>

      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:44, fontWeight:900, letterSpacing:"-1.5px", marginBottom:6, background:"linear-gradient(135deg,#ffffff 0%,#ff1a1a 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>GRAPHEE</div>
      <div style={{ fontSize:12, color:"rgba(255,255,255,0.6)", marginBottom:52, letterSpacing:"2px", textTransform:"uppercase" }}>Design Learning Platform</div>

      {phase>=1 && (
        <div style={{ width:260 }}>
          <div style={{ height:2, background:`rgba(255,255,255,.06)`, borderRadius:1, overflow:"hidden", marginBottom:10 }}>
            <div style={{ height:"100%", borderRadius:1, width:`${Math.min(progress,100)}%`, background:`linear-gradient(90deg,#ff1a1a,#8b0000)`, boxShadow:`0 0 12px rgba(255,26,26,.9)`, transition:"width .12s ease" }} />
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:C.dim }}>
            <span style={{ color:C.muted }}>{tips[tipIdx]}</span>
            <span style={{ color:C.accent, fontWeight:700 }}>{Math.min(Math.round(progress),100)}%</span>
          </div>
        </div>
      )}
      <div style={{ position:"absolute", bottom:28, fontSize:11, color:C.dim, letterSpacing:"1px" }}>From zero to creative director ✦</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH SCREEN — with persistent account storage
// ═══════════════════════════════════════════════════════════════════════════════
function AuthScreen({ onLogin }) {
  const [mode, setMode]         = useState("login");
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  const getAccounts = async () => {
    try {
      const r = await window.storage.get("graphee_accounts", true);
      return r ? JSON.parse(r.value) : {};
    } catch { return {}; }
  };

  const saveAccounts = async (accounts) => {
    try { await window.storage.set("graphee_accounts", JSON.stringify(accounts), true); } catch {}
  };

  const handleSubmit = async () => {
    setError(""); setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    try {
      const accounts = await getAccounts();
      if (mode === "signup") {
        if (!name.trim())          { setError("Please enter your name."); setLoading(false); return; }
        if (!email.includes("@"))  { setError("Enter a valid email address."); setLoading(false); return; }
        if (password.length < 6)   { setError("Password must be at least 6 characters."); setLoading(false); return; }
        if (accounts[email.toLowerCase()]) { setError("An account with this email already exists. Sign in instead."); setLoading(false); return; }
        const newAccount = { name: name.trim(), email: email.toLowerCase(), password, createdAt: new Date().toISOString() };
        accounts[email.toLowerCase()] = newAccount;
        await saveAccounts(accounts);
        setLoading(false);
        onLogin({ name: name.trim(), email: email.toLowerCase() });
      } else {
        if (!email.includes("@")) { setError("Enter a valid email address."); setLoading(false); return; }
        if (!password)            { setError("Please enter your password."); setLoading(false); return; }
        const acct = accounts[email.toLowerCase()];
        if (!acct)                { setError("No account found with this email. Sign up first."); setLoading(false); return; }
        if (acct.password !== password) { setError("Incorrect password. Please try again."); setLoading(false); return; }
        setLoading(false);
        onLogin({ name: acct.name, email: acct.email });
      }
    } catch { setError("Something went wrong. Please try again."); setLoading(false); }
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", fontFamily:"'Plus Jakarta Sans',sans-serif", background:C.bg }}>
      <style>{GLOBAL_CSS}</style>
      {/* LEFT PANEL */}
      <div style={{ flex:"0 0 460px", position:"relative", overflow:"hidden", background:`linear-gradient(145deg,#1a0000 0%,#2e0000 50%,#1a0000 100%)`, display:"flex", flexDirection:"column", justifyContent:"center", padding:"56px 48px" }}>
        <div style={{ position:"absolute", top:-100, left:-100, width:380, height:380, borderRadius:"50%", background:`radial-gradient(circle,rgba(255,26,26,.18) 0%,transparent 70%)`, animation:"floatY 7s ease-in-out infinite" }} />
        <div style={{ position:"absolute", bottom:-80, right:-60, width:280, height:280, borderRadius:"50%", background:`radial-gradient(circle,rgba(255,77,46,.13) 0%,transparent 70%)`, animation:"floatY 9s ease-in-out infinite reverse" }} />
        <div className="slideRight" style={{ position:"relative" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:52 }}>
            <div style={{ width:38, height:38, borderRadius:10, background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, fontFamily:"'Syne',sans-serif", fontWeight:900, boxShadow:`0 4px 16px rgba(255,77,46,.4)` }}>G</div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:19, letterSpacing:"-0.5px", color:"#ffffff" }}>GRAPHEE</span>
          </div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:40, fontWeight:900, lineHeight:1.08, letterSpacing:"-2px", marginBottom:14, color:"#ffffff" }}>
            Master the art<br />of <em style={{ color:C.accent }}>visual</em><br />design.
          </div>
          <p style={{ fontSize:14, color:C.muted, lineHeight:1.75, marginBottom:44 }}>The complete graphic design curriculum — color theory, typography, branding, UI, and more. From absolute beginner to creative director.</p>
          {[["🎨","Beginner to Advanced Curriculum"],["🎮","Two Interactive Design Mini Games"],["⚡","XP, Streaks & Achievements"],["📐","Real Design Principles, Applied"]].map(([ic,tx],i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
              <div style={{ width:34, height:34, borderRadius:9, background:"rgba(255,255,255,.05)", border:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, flexShrink:0 }}>{ic}</div>
              <span style={{ fontSize:13, color:"rgba(237,233,248,.65)", fontWeight:500 }}>{tx}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT FORM */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:40 }}>
        <div className="slideLeft" style={{ width:"100%", maxWidth:420 }}>
          <div style={{ marginBottom:32 }}>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, letterSpacing:"-1px", marginBottom:6 }}>
              {mode==="login" ? "Welcome back" : "Create your account"}
            </h2>
            <p style={{ color:C.muted, fontSize:14 }}>
              {mode==="login" ? "Sign in to continue your design journey." : "Join thousands of designers learning with GRAPHEE."}
            </p>
          </div>

          {error && <div style={{ padding:"11px 14px", background:"rgba(255,77,46,.1)", border:`1px solid rgba(255,77,46,.28)`, borderRadius:10, fontSize:13, color:C.accent, marginBottom:18 }}>{error}</div>}

          <div style={{ display:"flex", flexDirection:"column", gap:14, marginBottom:20 }}>
            {mode==="signup" && (
              <Field label="Your Name" value={name} onChange={setName} placeholder="Alex Chen" />
            )}
            <Field label="Email Address" value={email} onChange={setEmail} placeholder="hello@yourdesign.com" type="email" />
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"1px", display:"block", marginBottom:7 }}>Password</label>
              <div style={{ position:"relative" }}>
                <input className="inputField" type={showPass?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==="signup"?"Min. 6 characters":"Your password"}
                  style={{ width:"100%", background:"#f8f8f8", border:"1px solid #cccccc", borderRadius:11, padding:"13px 44px 13px 14px", fontSize:14, color:C.text, fontFamily:"inherit" }} />
                <button onClick={()=>setShowPass(v=>!v)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:13, padding:4 }}>{showPass?"●":"○"}</button>
              </div>
            </div>
          </div>

          <button onClick={handleSubmit} disabled={loading} className="authSubmit"
            style={{ width:"100%", padding:"15px", borderRadius:13, border:"none", cursor:loading?"wait":"pointer", fontFamily:"inherit", fontSize:15, fontWeight:700, letterSpacing:"-0.3px", background:loading?C.dim:`linear-gradient(135deg,#ff1a1a 0%,#8b0000 100%)`, color:"#fff", boxShadow:loading?"none":`0 8px 24px rgba(255,77,46,.38)` }}>
            {loading ? "Please wait…" : mode==="login" ? "Sign In →" : "Create Account →"}
          </button>

          <div style={{ textAlign:"center", marginTop:20, fontSize:13, color:C.muted }}>
            {mode==="login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button onClick={() => { setMode(m=>m==="login"?"signup":"login"); setError(""); }} style={{ background:"none", border:"none", color:C.accent, fontFamily:"inherit", fontSize:13, fontWeight:700, cursor:"pointer" }}>
              {mode==="login" ? "Sign up free" : "Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type="text" }) {
  return (
    <div>
      <label style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"1px", display:"block", marginBottom:7 }}>{label}</label>
      <input className="inputField" type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{ width:"100%", background:"#f8f8f8", border:"1px solid #cccccc", borderRadius:11, padding:"13px 14px", fontSize:14, color:C.text, fontFamily:"inherit" }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD TAB
// ═══════════════════════════════════════════════════════════════════════════════
function DashboardTab({ user, xp, streak, overallPct, doneCount, totalLessons, levelStats, setTab, setViewingLevel }) {
  const h = new Date().getHours();
  const greet = h<12?"Good morning":h<17?"Good afternoon":"Good evening";
  return (
    <div className="fadeUp" style={{ padding:"32px 36px", maxWidth:1060, margin:"0 auto" }}>
      <div style={{ marginBottom:32 }}>
        <p style={{ fontSize:12, color:C.muted, fontWeight:500, marginBottom:6 }}>{greet}, {user?.name} 👋</p>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:38, fontWeight:900, letterSpacing:"-2px", lineHeight:1.05, marginBottom:10, color:"#ff1a1a" }}>
          Your Design<br /><em style={{ color:"#8b0000", fontStyle:"italic" }}>Journey</em> Awaits
        </h1>
        <p style={{ color:C.muted, fontSize:14 }}>{doneCount} of {totalLessons} lessons complete · Keep building.</p>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:24 }}>
        {[[doneCount,"Lessons Done","📚",C.green],[xp,"Total XP","⚡",C.yellow],[streak,"Day Streak","🔥",C.accent],[`${overallPct}%`,"Completion","🎯","#ff8888"]].map(([v,l,ic,col],i)=>(
          <div key={i} className="cardHover" style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:"20px" }}>
            <div style={{ fontSize:20, marginBottom:8 }}>{ic}</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:900, color:col, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:11, color:C.muted, marginTop:3, fontWeight:500 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Progress hero */}
      <div style={{ background:`linear-gradient(135deg,#fff8f8 0%,#f5eeee 55%,#eedcdc 100%)`, borderRadius:18, padding:"28px 32px", marginBottom:24, border:`1px solid rgba(255,26,26,.18)`, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:180, height:180, borderRadius:"50%", background:`radial-gradient(circle,rgba(200,0,0,.1) 0%,transparent 70%)` }} />
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:20 }}>
          <div>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:"2px", textTransform:"uppercase", color:"#ff8888", marginBottom:6 }}>Overall Progress</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:64, fontWeight:900, lineHeight:1, color:"#ff1a1a" }}>{overallPct}<span style={{ fontSize:28, color:"#ff8888" }}>%</span></div>
            <p style={{ color:C.muted, marginTop:4, fontSize:13 }}>{doneCount} / {totalLessons} lessons completed</p>
          </div>
          <div style={{ flex:1, maxWidth:340 }}>
            <div style={{ height:5, background:"rgba(255,255,255,.05)", borderRadius:3, marginBottom:18, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${overallPct}%`, background:`linear-gradient(90deg,#ff1a1a,#8b0000)`, borderRadius:3, boxShadow:`0 0 10px rgba(255,77,46,.4)`, transition:"width .8s" }} />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
              {Object.entries(LEVELS).map(([key,lvl])=>{ const s=levelStats(key); return (
                <div key={key} style={{ background:"rgba(255,255,255,.04)", borderRadius:10, padding:"10px" }}>
                  <div style={{ fontSize:10, color:lvl.color, fontWeight:600, marginBottom:2 }}>{lvl.label}</div>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:C.text }}>{s.pct}%</div>
                  <div style={{ fontSize:10, color:C.dim }}>{s.done}/{s.total}</div>
                </div>
              );})}
            </div>
          </div>
        </div>
      </div>

      {/* Level path cards */}
      <div style={{ marginBottom:22 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, letterSpacing:"-0.5px" }}>Learning Paths</h2>
          <button onClick={()=>setTab("learn")} style={{ fontSize:12, color:C.accent, background:"none", border:"none", cursor:"pointer", fontFamily:"inherit", fontWeight:600 }}>View All →</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {Object.entries(LEVELS).map(([key,lvl])=>{ const s=levelStats(key); return (
            <button key={key} onClick={()=>{ setTab("learn"); setViewingLevel(key); }} className="cardHover ripple"
              style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:"20px", cursor:"pointer", textAlign:"left", fontFamily:"inherit", transition:"all .22s", display:"block", width:"100%" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                <div style={{ width:40, height:40, borderRadius:11, background:`${lvl.color}14`, border:`1px solid ${lvl.color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, color:lvl.color }}>{lvl.icon}</div>
                <span style={{ fontSize:11, fontWeight:700, color:lvl.color, background:`${lvl.color}12`, padding:"3px 9px", borderRadius:100 }}>{s.pct}%</span>
              </div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:800, color:C.text, marginBottom:3 }}>{lvl.label}</div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:12 }}>{s.done}/{s.total} lessons · {lvl.modules.length} modules</div>
              <div style={{ height:3, background:C.border, borderRadius:2, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${s.pct}%`, background:lvl.color, borderRadius:2 }} />
              </div>
            </button>
          );})}
        </div>
      </div>

      {/* Tips */}
      <div style={{ background:C.card, borderRadius:14, padding:"20px", border:`1px solid ${C.border}` }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:C.muted, marginBottom:14 }}>💡 Today's Practice Tips</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
          {[["🎨","Study 5 logos today — ask what emotion each one communicates."],["✍️","Sketch 3 layout thumbnails with pen before opening Figma."],["👁️","Zoom out your design to 50%. Is the hierarchy still obvious?"]].map(([ic,tx],i)=>(
            <div key={i} style={{ background:"#f0f0f0", borderRadius:11, padding:"13px", border:"1px solid #e0e0e0" }}>
              <div style={{ fontSize:18, marginBottom:7 }}>{ic}</div>
              <p style={{ fontSize:12, color:C.muted, lineHeight:1.65 }}>{tx}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LEARN TAB
// ═══════════════════════════════════════════════════════════════════════════════
function LearnTab({ completed, levelStats, viewingLevel, setViewingLevel, viewingModule, setViewingModule, expandedMod, setExpandedMod, onLesson }) {
  if (viewingModule && viewingLevel) {
    const lvl = LEVELS[viewingLevel], mod = lvl.modules.find(m=>m.id===viewingModule);
    return <ModuleView mod={mod} level={lvl} levelKey={viewingLevel} completed={completed} onLesson={onLesson} onBack={()=>setViewingModule(null)} />;
  }
  if (viewingLevel) {
    return <LevelView levelKey={viewingLevel} level={LEVELS[viewingLevel]} completed={completed} levelStats={levelStats} expandedMod={expandedMod} setExpandedMod={setExpandedMod} onModule={setViewingModule} onLesson={onLesson} onBack={()=>setViewingLevel(null)} />;
  }
  return (
    <div className="fadeUp" style={{ padding:"32px 36px", maxWidth:860, margin:"0 auto" }}>
      <div style={{ marginBottom:28 }}>
        <p style={{ fontSize:10, fontWeight:700, letterSpacing:"2px", textTransform:"uppercase", color:C.accent, marginBottom:6 }}>All Courses</p>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:900, letterSpacing:"-1.5px", marginBottom:8, color:"#ff1a1a" }}>Choose Your Path</h1>
        <p style={{ color:C.muted, fontSize:13 }}>Three levels, one destination: becoming a sought-after designer.</p>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {Object.entries(LEVELS).map(([key,lvl])=>{ const s=levelStats(key); return (
          <button key={key} onClick={()=>setViewingLevel(key)} className="cardHover ripple"
            style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:18, padding:"24px 28px", cursor:"pointer", textAlign:"left", fontFamily:"inherit", transition:"all .22s", width:"100%" }}>
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:14 }}>
              <div style={{ width:52, height:52, borderRadius:14, background:`${lvl.color}12`, border:`1px solid ${lvl.color}38`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, color:lvl.color, flexShrink:0 }}>{lvl.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:3 }}>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:C.text }}>{lvl.label}</span>
                  <span style={{ fontSize:10, fontWeight:700, color:lvl.color, background:`${lvl.color}12`, padding:"2px 9px", borderRadius:100 }}>{s.pct}% done</span>
                </div>
                <p style={{ fontSize:12, color:C.muted }}>{lvl.desc}</p>
              </div>
              <div style={{ display:"flex", gap:16, fontSize:12, color:C.dim, flexShrink:0 }}>
                <span>📚 {lvl.modules.length} modules</span>
                <span>📝 {s.total} lessons</span>
              </div>
              <span style={{ color:C.dim, fontSize:16, flexShrink:0 }}>›</span>
            </div>
            <div style={{ height:3, background:C.border, borderRadius:2, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${s.pct}%`, background:lvl.color, borderRadius:2 }} />
            </div>
          </button>
        );})}
      </div>
    </div>
  );
}

function LevelView({ levelKey, level, completed, levelStats, expandedMod, setExpandedMod, onModule, onLesson, onBack }) {
  const s = levelStats(levelKey);
  return (
    <div className="fadeUp" style={{ padding:"32px 36px", maxWidth:860, margin:"0 auto" }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:7, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:12, fontFamily:"inherit", marginBottom:22, padding:0, fontWeight:500 }}>‹ All Courses</button>
      <div style={{ background:"rgba(255,26,26,.04)", border:`1px solid ${level.color}22`, borderRadius:16, padding:"24px 28px", marginBottom:24 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
          <div style={{ width:44, height:44, borderRadius:12, background:`${level.color}16`, border:`1px solid ${level.color}38`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, color:level.color }}>{level.icon}</div>
          <div>
            <div style={{ fontSize:10, fontWeight:700, color:level.color, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:2 }}>{level.label} Level</div>
            <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:900, letterSpacing:"-1px", color:"#ff1a1a" }}>{level.label} Graphic Design</h1>
          </div>
        </div>
        <p style={{ color:C.muted, fontSize:13, marginBottom:12 }}>{level.desc}</p>
        <div style={{ display:"flex", gap:18, fontSize:12, color:C.dim }}>
          <span>✓ {s.done}/{s.total} done</span><span>📚 {level.modules.length} modules</span><span>🎯 {s.pct}%</span>
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
        {level.modules.map((mod,idx)=>{
          const md = mod.lessons.filter(l=>completed[l.id]).length;
          const mp = Math.round((md/mod.lessons.length)*100);
          const exp = expandedMod===mod.id;
          return (
            <div key={mod.id} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
              <button onClick={()=>setExpandedMod(exp?null:mod.id)} className="ripple"
                style={{ width:"100%", padding:"16px 20px", display:"flex", alignItems:"center", gap:12, cursor:"pointer", background:"transparent", border:"none", textAlign:"left", fontFamily:"inherit" }}>
                <div style={{ width:38, height:38, borderRadius:10, background:`${level.color}12`, border:`1px solid ${level.color}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:level.color, flexShrink:0 }}>{mod.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:10, color:C.dim, fontWeight:600, marginBottom:2 }}>MODULE {String(idx+1).padStart(2,"0")} · {mod.time}</div>
                  <div style={{ fontSize:14, fontWeight:600, color:C.text }}>{mod.title}</div>
                  <div style={{ fontSize:11, color:C.dim, marginTop:1 }}>{md}/{mod.lessons.length} done · {mp}%</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
                  {mp===100 && <span style={{ fontSize:10, fontWeight:700, color:C.green, background:"rgba(0,232,143,.08)", padding:"2px 8px", borderRadius:100 }}>✓ Done</span>}
                  <span style={{ color:C.dim, fontSize:14, transition:"transform .2s", display:"block", transform:exp?"rotate(90deg)":"none" }}>›</span>
                </div>
              </button>
              {exp && (
                <div style={{ borderTop:`1px solid ${C.border}`, padding:"12px 20px" }}>
                  {mod.lessons.map((lesson,li)=>{ const done=completed[lesson.id]; return (
                    <div key={lesson.id} className="lessonRow" onClick={()=>onLesson(lesson,levelKey,mod)}
                      style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 10px", borderRadius:9, cursor:"pointer", transition:"background .18s", marginBottom:2, background:"transparent" }}>
                      <div style={{ width:24, height:24, borderRadius:"50%", background:done?"rgba(0,232,143,.1)":C.surface, border:`1.5px solid ${done?C.green:C.border2}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:done?C.green:C.dim }}>
                        {done ? <span style={{fontSize:11}}>✓</span> : <span style={{fontSize:10,fontWeight:700}}>{li+1}</span>}
                      </div>
                      <span style={{ fontSize:13, fontWeight:500, color:done?C.muted:C.text, flex:1 }}>{lesson.title}</span>
                      <span style={{ color:C.dim, fontSize:12 }}>▶</span>
                    </div>
                  );})}
                  <button onClick={()=>onModule(mod.id)} style={{ marginTop:10, width:"100%", padding:"10px", borderRadius:10, border:`1px solid ${level.color}30`, background:"rgba(255,26,26,.04)", color:level.color, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>Open Module →</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ModuleView({ mod, level, levelKey, completed, onLesson, onBack }) {
  const done = mod.lessons.filter(l=>completed[l.id]).length;
  return (
    <div className="fadeUp" style={{ padding:"32px 36px", maxWidth:820, margin:"0 auto" }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:7, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:12, fontFamily:"inherit", marginBottom:22, padding:0, fontWeight:500 }}>‹ Back to {level.label}</button>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
        <div style={{ width:48, height:48, borderRadius:13, background:`${level.color}14`, border:`1px solid ${level.color}38`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, color:level.color }}>{mod.icon}</div>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:level.color, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:2 }}>{level.label}</div>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:900, letterSpacing:"-0.8px", color:"#ff1a1a" }}>{mod.title}</h1>
          <div style={{ fontSize:11, color:C.dim, marginTop:2 }}>📝 {mod.lessons.length} lessons · ⏱ {mod.time} · ✓ {done} done</div>
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
        {mod.lessons.map((lesson,idx)=>{ const isDone=completed[lesson.id]; return (
          <button key={lesson.id} onClick={()=>onLesson(lesson,levelKey,mod)} className="cardHover ripple"
            style={{ background:C.card, border:`1px solid ${isDone?"rgba(0,232,143,.14)":C.border}`, borderRadius:14, padding:"18px 22px", display:"flex", alignItems:"center", gap:14, cursor:"pointer", textAlign:"left", fontFamily:"inherit", transition:"all .2s", width:"100%" }}>
            <div style={{ width:40, height:40, borderRadius:"50%", background:isDone?"rgba(0,232,143,.09)":C.surface, border:`2px solid ${isDone?C.green:C.border2}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              {isDone?<span style={{color:C.green,fontSize:13}}>✓</span>:<span style={{fontSize:13,fontWeight:700,color:C.muted}}>{idx+1}</span>}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:600, color:isDone?C.muted:C.text, marginBottom:3, textDecoration:isDone?"line-through":"none" }}>{lesson.title}</div>
              <div style={{ fontSize:11, color:C.dim }}>{lesson.content.slice(0,80).replace(/\*\*/g,"")}…</div>
            </div>
            <div style={{ width:34, height:34, borderRadius:"50%", background:isDone?"rgba(0,232,143,.1)":`${level.color}12`, border:`1px solid ${isDone?C.green:level.color}38`, display:"flex", alignItems:"center", justifyContent:"center", color:isDone?C.green:level.color, flexShrink:0, fontSize:12 }}>▶</div>
          </button>
        );})}
      </div>
    </div>
  );
}

// ─── LESSON MODAL ─────────────────────────────────────────────────────────────
function LessonModal({ lesson, levelKey, mod, completed, onMark, onClose }) {
  const level  = LEVELS[levelKey];
  const isDone = completed[lesson.id];
  const li     = mod?.lessons.findIndex(l=>l.id===lesson.id) ?? 0;
  const [cur, setCur] = useState(lesson);
  const curIdx = mod?.lessons.findIndex(l=>l.id===cur.id) ?? 0;
  const hasNext = mod && curIdx < mod.lessons.length-1;
  const hasPrev = curIdx > 0;

  const renderMd = (text) => text.split('\n\n').map((para,i) => {
    const lines = para.split('\n');
    if (lines.some(l=>l.startsWith('• '))) return (
      <ul key={i} style={{ listStyle:"none", padding:0, marginBottom:14 }}>
        {lines.filter(l=>l.startsWith('• ')).map((l,j)=>(
          <li key={j} style={{ display:"flex", gap:9, marginBottom:7, alignItems:"flex-start" }}>
            <span style={{ color:level?.color||C.accent, flexShrink:0, marginTop:5, fontSize:9 }}>▸</span>
            <span style={{ color:"#bbb8d0", lineHeight:1.75, fontSize:14 }} dangerouslySetInnerHTML={{ __html:l.replace(/^• /,'').replace(/\*\*(.*?)\*\*/g,'<strong style="color:#ede9f8;font-weight:600">$1</strong>') }} />
          </li>
        ))}
      </ul>
    );
    return <p key={i} style={{ color:"#bbb8d0", lineHeight:1.8, fontSize:14, marginBottom:14 }}
      dangerouslySetInnerHTML={{ __html:para.replace(/\*\*(.*?)\*\*/g,'<strong style="color:#ede9f8;font-weight:600">$1</strong>').replace(/\*(.*?)\*/g,`<em style="color:${level?.color||C.accent};font-style:italic">$1</em>`) }} />;
  });

  return (
    <div style={{ position:"fixed", inset:0, zIndex:50, background:"rgba(0,0,0,.78)", backdropFilter:"blur(14px)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} className="scaleIn" style={{ background:"#ffffff", border:"1px solid #e0e0e0", borderRadius:20, width:"100%", maxWidth:700, maxHeight:"88vh", display:"flex", flexDirection:"column", overflow:"hidden", boxShadow:"0 40px 80px rgba(0,0,0,.7)" }}>
        <div style={{ padding:"20px 24px", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"flex-start", gap:12, flexShrink:0 }}>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6 }}>
              <span style={{ fontSize:10, fontWeight:700, color:level?.color, background:`${level?.color}12`, padding:"2px 9px", borderRadius:100, textTransform:"uppercase", letterSpacing:"1px" }}>{level?.label}</span>
              <span style={{ color:C.dim, fontSize:11 }}>{mod?.title}</span>
              <span style={{ color:C.dim, fontSize:10 }}>{curIdx+1}/{mod?.lessons.length}</span>
            </div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:900, letterSpacing:"-0.6px", lineHeight:1.2, color:"#ff1a1a" }}>{cur.title}</h2>
          </div>
          <button onClick={onClose} style={{ width:32, height:32, borderRadius:"50%", background:C.card, border:`1px solid ${C.border2}`, color:C.muted, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, flexShrink:0 }}>×</button>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"22px 24px" }}>
          {renderMd(cur.content)}
          {cur.tip && (
            <div style={{ marginTop:20, padding:"14px 16px", background:"rgba(255,77,46,.06)", border:`1px solid rgba(255,77,46,.16)`, borderRadius:12, borderLeft:`3px solid ${C.accent}` }}>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase", color:C.accent, marginBottom:6 }}>💡 Practice Tip</div>
              <p style={{ fontSize:13, color:"#c0a090", lineHeight:1.7 }}>{cur.tip}</p>
            </div>
          )}
        </div>
        <div style={{ padding:"16px 24px", borderTop:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", gap:10, flexShrink:0, flexWrap:"wrap" }}>
          <button onClick={()=>onMark(cur.id)} style={{ padding:"9px 18px", borderRadius:10, border:`1.5px solid ${isDone?C.green:C.border2}`, background:isDone?"rgba(0,232,143,.07)":"transparent", color:isDone?C.green:C.muted, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", gap:6, transition:"all .2s" }}>
            {isDone?"✓ Completed!":"○ Mark Done"}
          </button>
          <div style={{ display:"flex", gap:7 }}>
            <button onClick={()=>hasPrev&&setCur(mod.lessons[curIdx-1])} disabled={!hasPrev} style={{ padding:"9px 14px", borderRadius:10, border:`1px solid ${C.border2}`, background:C.card, color:hasPrev?C.text:C.dim, cursor:hasPrev?"pointer":"not-allowed", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>‹ Prev</button>
            <button onClick={()=>hasNext&&setCur(mod.lessons[curIdx+1])} disabled={!hasNext} style={{ padding:"9px 18px", borderRadius:10, border:"none", background:hasNext?`linear-gradient(135deg,#ff1a1a,#8b0000)`:C.card, color:hasNext?"#fff":C.dim, cursor:hasNext?"pointer":"not-allowed", fontSize:12, fontWeight:600, fontFamily:"inherit", boxShadow:hasNext?`0 4px 12px rgba(255,77,46,.32)`:"none" }}>Next ›</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// GAMES TAB — Hub for both games
// ═══════════════════════════════════════════════════════════════════════════════
function GamesTab({ onXp }) {
  const [activeGame, setActiveGame] = useState(null); // null | "quiz" | "studio"

  if (activeGame==="quiz")   return <QuizGame   onXp={onXp} onBack={()=>setActiveGame(null)} />;
  if (activeGame==="studio") return <StudioGame onXp={onXp} onBack={()=>setActiveGame(null)} />;

  return (
    <div className="fadeUp" style={{ padding:"36px 40px", maxWidth:860, margin:"0 auto" }}>
      <div style={{ marginBottom:32 }}>
        <p style={{ fontSize:10, fontWeight:700, letterSpacing:"2px", textTransform:"uppercase", color:C.accent, marginBottom:7 }}>Play & Learn</p>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:34, fontWeight:900, letterSpacing:"-1.5px", marginBottom:10, color:"#ff1a1a" }}>Design Games</h1>
        <p style={{ color:C.muted, fontSize:14 }}>Earn XP while mastering real design concepts through play.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        {/* Quiz Game */}
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, overflow:"hidden" }}>
          <div style={{ height:140, background:`linear-gradient(135deg,#fff0f0,#ffe8e8)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:56, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-20, right:-20, width:120, height:120, borderRadius:"50%", background:`radial-gradient(circle,rgba(255,26,26,.2) 0%,transparent 70%)` }} />
            🎯
          </div>
          <div style={{ padding:"22px 24px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, letterSpacing:"-0.5px", color:"#ff1a1a" }}>Quiz Arena</h2>
              <span style={{ fontSize:10, fontWeight:700, color:"#ff8888", background:"rgba(176,159,255,.1)", padding:"2px 9px", borderRadius:100 }}>KNOWLEDGE</span>
            </div>
            <p style={{ color:C.muted, fontSize:13, lineHeight:1.65, marginBottom:18 }}>20 questions across Color Theory, Typography, UI/UX, Design Principles, and History. Timed rounds, combo bonuses, and XP rewards.</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
              {["Color Theory","Typography","UI/UX","Layout","History"].map(t=>(
                <span key={t} style={{ fontSize:10, fontWeight:600, color:C.muted, background:C.surface, border:`1px solid ${C.border}`, borderRadius:100, padding:"3px 9px" }}>{t}</span>
              ))}
            </div>
            <button onClick={()=>setActiveGame("quiz")} className="btnHover"
              style={{ width:"100%", padding:"13px", borderRadius:12, border:"none", background:`linear-gradient(135deg,#8b0000,#ff1a1a)`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 6px 20px rgba(200,0,0,.35)`, transition:"all .25s" }}>
              Play Quiz Arena →
            </button>
          </div>
        </div>

        {/* Studio Game */}
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, overflow:"hidden" }}>
          <div style={{ height:140, background:`linear-gradient(135deg,#fff0f0,#ffe8e8)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:56, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-20, right:-20, width:120, height:120, borderRadius:"50%", background:`radial-gradient(circle,rgba(255,77,46,.18) 0%,transparent 70%)` }} />
            🎨
          </div>
          <div style={{ padding:"22px 24px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, letterSpacing:"-0.5px", color:"#ff1a1a" }}>Brand Studio</h2>
              <span style={{ fontSize:10, fontWeight:700, color:C.accent, background:"rgba(255,77,46,.1)", padding:"2px 9px", borderRadius:100 }}>DESIGNING</span>
            </div>
            <p style={{ color:C.muted, fontSize:13, lineHeight:1.65, marginBottom:18 }}>Given a real client brief, make actual design decisions — choose palettes, typography, layouts, and spot design errors. Think like a working designer.</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
              {["Brand Strategy","Color Choice","Typography","Layout","Problem Solving"].map(t=>(
                <span key={t} style={{ fontSize:10, fontWeight:600, color:C.muted, background:C.surface, border:`1px solid ${C.border}`, borderRadius:100, padding:"3px 9px" }}>{t}</span>
              ))}
            </div>
            <button onClick={()=>setActiveGame("studio")} className="btnHover"
              style={{ width:"100%", padding:"13px", borderRadius:12, border:"none", background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 6px 20px rgba(255,77,46,.35)`, transition:"all .25s" }}>
              Open Brand Studio →
            </button>
          </div>
        </div>
      </div>

      {/* How to earn XP */}
      <div style={{ marginTop:24, background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:"18px 22px" }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:C.muted, marginBottom:14 }}>⚡ How to Earn XP</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
          {[["📚","Complete a Lesson","+50 XP"],["✓","Correct Quiz Answer","+10-30 XP"],["🔥","Quiz Combo Bonus","+5/combo"],["🎨","Studio Round Correct","+25 XP"]].map(([ic,lb,xp],i)=>(
            <div key={i} style={{ background:C.surface, borderRadius:10, padding:"12px", textAlign:"center" }}>
              <div style={{ fontSize:20, marginBottom:6 }}>{ic}</div>
              <div style={{ fontSize:11, fontWeight:600, color:C.text, marginBottom:3 }}>{lb}</div>
              <div style={{ fontSize:12, fontWeight:700, color:C.yellow }}>{xp}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// QUIZ GAME
// ═══════════════════════════════════════════════════════════════════════════════
function QuizGame({ onXp, onBack }) {
  const [phase, setPhase]   = useState("menu"); // menu | playing | results
  const [qs, setQs]         = useState([]);
  const [idx, setIdx]       = useState(0);
  const [selected, setSel]  = useState(null);
  const [score, setScore]   = useState(0);
  const [time, setTime]     = useState(15);
  const [answers, setAns]   = useState([]);
  const [combo, setCombo]   = useState(0);
  const [feedback, setFb]   = useState(false);
  const timerRef            = useRef(null);

  const start = () => {
    const q = [...QUIZ_Q].sort(()=>Math.random()-.5).slice(0,10);
    setQs(q); setIdx(0); setSel(null); setScore(0); setAns([]); setCombo(0); setTime(15); setFb(false); setPhase("playing");
  };

  useEffect(()=>{
    if(phase!=="playing"||feedback) return;
    timerRef.current = setInterval(()=>setTime(t=>{ if(t<=1){answer(-1);return 15;} return t-1; }),1000);
    return ()=>clearInterval(timerRef.current);
  },[phase,idx,feedback]);

  const answer = (i) => {
    clearInterval(timerRef.current);
    const q=qs[idx], correct=i===q.ans;
    const nc=correct?combo+1:0, pts=correct?(10+(nc>1?(nc-1)*5:0)+Math.max(0,time)):0;
    setSel(i); setCombo(nc); if(correct)setScore(s=>s+pts);
    setAns(p=>[...p,{correct,pts,combo:nc}]); setFb(true);
    setTimeout(()=>{ setFb(false);setSel(null);setTime(15); if(idx+1>=qs.length){setPhase("results");if(pts>0)onXp(pts);}else{setIdx(i=>i+1);} },1600);
  };

  if(phase==="menu") return (
    <div className="fadeUp" style={{ padding:"48px 40px", maxWidth:680, margin:"0 auto", textAlign:"center" }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:7, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:12, fontFamily:"inherit", marginBottom:28, padding:0 }}>‹ Back to Games</button>
      <div style={{ fontSize:64, marginBottom:16 }}>🎯</div>
      <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:40, fontWeight:900, letterSpacing:"-2px", marginBottom:12, color:"#ff1a1a" }}>Quiz <em style={{color:"#8b0000"}}>Arena</em></h1>
      <p style={{ color:C.muted, fontSize:14, marginBottom:36, maxWidth:420, margin:"0 auto 36px", lineHeight:1.7 }}>10 randomized design questions. 15 seconds each. Build combos for bonus XP. How deep does your knowledge go?</p>
      <button onClick={start} className="btnHover" style={{ padding:"17px 48px", borderRadius:14, border:"none", background:`linear-gradient(135deg,#8b0000,#ff1a1a)`, color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 8px 28px rgba(255,26,26,.4)`, transition:"all .25s" }}>Start Quiz ▶</button>
    </div>
  );

  if(phase==="results") {
    const correct=answers.filter(a=>a.correct).length;
    const grade=correct>=9?"S":correct>=7?"A":correct>=5?"B":correct>=3?"C":"D";
    const gc=grade==="S"?C.yellow:grade==="A"?C.green:grade==="B"?C.blue:grade==="C"?"#ff8888":C.muted;
    return (
      <div className="fadeUp" style={{ padding:"48px 40px", maxWidth:620, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"'Syne',sans-serif", fontSize:88, fontWeight:900, color:gc, lineHeight:1, marginBottom:6 }}>{grade}</div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:900, letterSpacing:"-1.5px", marginBottom:8, color:"#ff1a1a" }}>Quiz Complete!</h2>
        <p style={{ color:C.muted, fontSize:14, marginBottom:30 }}>{correct>=8?"Exceptional! You think like a real designer.":correct>=5?"Great work! Keep studying to master every topic.":"Good effort! Review the modules and level up."}</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:28 }}>
          {[[score,"Score","⚡",C.yellow],[`${correct}/10`,"Correct","✓",C.green],[`x${Math.max(...answers.map(a=>a.combo))}`,"Best Combo","🔥",C.accent],[grade,"Grade","🏆",gc]].map(([v,l,ic,col],i)=>(
            <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"16px 10px" }}>
              <div style={{ fontSize:18, marginBottom:5 }}>{ic}</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:900, color:col }}>{v}</div>
              <div style={{ fontSize:10, color:C.dim, marginTop:2 }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          <button onClick={start} style={{ padding:"14px 32px", borderRadius:12, border:"none", background:`linear-gradient(135deg,#8b0000,#ff1a1a)`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Play Again ↺</button>
          <button onClick={onBack} style={{ padding:"14px 24px", borderRadius:12, border:`1px solid ${C.border2}`, background:"transparent", color:C.muted, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>← Back</button>
        </div>
      </div>
    );
  }

  const q=qs[idx]; if(!q) return null;
  const tPct=(time/15)*100, tCol=time>8?C.green:time>4?C.yellow:C.accent;
  const lastAns=answers[answers.length-1];

  return (
    <div className="fadeUp" style={{ padding:"28px 36px", maxWidth:660, margin:"0 auto" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20, gap:12 }}>
        <div style={{ display:"flex", gap:3 }}>
          {qs.map((_,i)=>(
            <div key={i} style={{ width:i<idx?22:i===idx?26:18, height:4, borderRadius:2, background:i<idx?(answers[i]?.correct?C.green:C.accent):i===idx?C.accent:C.border, transition:"all .3s" }} />
          ))}
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {combo>=2 && <div style={{ background:"rgba(255,77,46,.1)", border:`1px solid rgba(255,77,46,.25)`, borderRadius:100, padding:"3px 10px", fontSize:11, fontWeight:700, color:C.accent }}>🔥 x{combo}</div>}
          <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:100, padding:"4px 12px", fontSize:12, fontWeight:700, color:C.yellow }}>⚡{score}</div>
        </div>
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
        <span style={{ fontSize:11, color:C.muted, fontWeight:600 }}>Q{idx+1} of {qs.length}</span>
        <span style={{ fontSize:13, fontWeight:700, color:tCol, fontFamily:"'Syne',sans-serif" }}>{time}s</span>
      </div>
      <div style={{ height:3, background:C.border, borderRadius:2, overflow:"hidden", marginBottom:20 }}>
        <div style={{ height:"100%", width:`${tPct}%`, background:tCol, borderRadius:2, transition:"width 1s linear", boxShadow:`0 0 7px ${tCol}` }} />
      </div>
      <span style={{ fontSize:10, fontWeight:700, color:"#ff8888", background:"rgba(176,159,255,.1)", padding:"3px 10px", borderRadius:100, textTransform:"uppercase", letterSpacing:"1px", marginBottom:14, display:"inline-block" }}>{q.cat}</span>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:18, padding:"24px 28px", marginBottom:20 }}>
        <p style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, lineHeight:1.45, letterSpacing:"-0.4px", color:C.text }}>{q.q}</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9 }}>
        {q.opts.map((opt,i)=>{
          let bc=C.border,bg=C.card,tc=C.text;
          if(selected!==null){ if(i===q.ans){bc=C.green;bg="rgba(0,232,143,.07)";tc=C.green;}else if(i===selected&&i!==q.ans){bc=C.accent;bg="rgba(255,77,46,.07)";tc=C.accent;}else{tc=C.dim;} }
          return (
            <button key={i} onClick={()=>!feedback&&answer(i)} disabled={feedback} className="optBtn"
              style={{ padding:"14px 18px", borderRadius:12, border:`2px solid ${bc}`, background:bg, color:tc, fontSize:13, fontWeight:600, cursor:feedback?"default":"pointer", fontFamily:"inherit", textAlign:"left", display:"flex", alignItems:"center", gap:9, lineHeight:1.4 }}>
              <span style={{ width:24,height:24,borderRadius:"50%",background:"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,flexShrink:0,color:"inherit" }}>{["A","B","C","D"][i]}</span>
              {opt}
              {selected!==null&&i===q.ans&&<span style={{marginLeft:"auto"}}>✓</span>}
              {selected!==null&&i===selected&&i!==q.ans&&<span style={{marginLeft:"auto"}}>✗</span>}
            </button>
          );
        })}
      </div>
      {feedback && (
        <div style={{ marginTop:16, padding:"12px 18px", borderRadius:12, background:lastAns?.correct?"rgba(0,232,143,.07)":"rgba(255,77,46,.07)", border:`1px solid ${lastAns?.correct?C.green:C.accent}`, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:14, fontWeight:700, color:lastAns?.correct?C.green:C.accent }}>{lastAns?.correct?`+${lastAns.pts} XP · Correct! ${combo>=3?"🔥":""}`:!selected?"⏱ Time's up!":"✗ Incorrect — keep going!"}</span>
          <span style={{ fontSize:11, color:C.dim }}>Next in 1.5s…</span>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// BRAND STUDIO GAME — Make actual design decisions from a client brief
// ═══════════════════════════════════════════════════════════════════════════════
function StudioGame({ onXp, onBack }) {
  const [phase, setPhase]     = useState("menu");  // menu | brief | round | result | final
  const [briefIdx, setBriefIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [selected, setSel]    = useState(null);
  const [confirmed, setConf]  = useState(false);
  const [score, setScore]     = useState(0);
  const [roundResults, setRR] = useState([]);

  const brief = BRAND_BRIEFS[briefIdx];
  const round = brief?.rounds[roundIdx];

  const startBrief = (i) => { setBriefIdx(i); setRoundIdx(0); setSel(null); setConf(false); setScore(0); setRR([]); setPhase("brief"); };
  const startRounds = () => setPhase("round");

  const confirmChoice = () => {
    if (selected === null) return;
    const opt = round.options[selected];
    const pts = opt.correct ? 25 : 0;
    if (opt.correct) { setScore(s=>s+pts); onXp(pts); }
    setConf(true);
    setRR(p=>[...p,{ round:roundIdx, correct:opt.correct, pts, label:opt.label, reasoning:opt.reasoning }]);
  };

  const nextRound = () => {
    setSel(null); setConf(false);
    if (roundIdx+1 >= brief.rounds.length) { setPhase("final"); }
    else { setRoundIdx(i=>i+1); }
  };

  const TYPE_META = {
    color:     { label:"Color Palette",    icon:"◉", desc:"Choose the palette that best fits the brand brief." },
    font:      { label:"Typography",       icon:"Aa", desc:"Pick the font pairing that matches the brand personality." },
    hierarchy: { label:"Layout & Hierarchy", icon:"▤", desc:"Select the best layout approach for this brand." },
    identify:  { label:"Spot the Problem", icon:"🔍", desc:"Identify which design principle is being violated." },
  };

  if (phase==="menu") return (
    <div className="fadeUp" style={{ padding:"40px", maxWidth:860, margin:"0 auto" }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:7, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:12, fontFamily:"inherit", marginBottom:24, padding:0 }}>‹ Back to Games</button>
      <div style={{ marginBottom:32 }}>
        <div style={{ fontSize:44, marginBottom:14 }}>🎨</div>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:36, fontWeight:900, letterSpacing:"-1.5px", marginBottom:10, color:"#ff1a1a" }}>Brand <em style={{color:"#8b0000"}}>Studio</em></h1>
        <p style={{ color:C.muted, fontSize:14, lineHeight:1.7, maxWidth:520 }}>You're the designer. Read the client brief, then make real design decisions: choose color palettes, typography, layouts, and spot design mistakes. Each brief has 4 rounds of design challenges.</p>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {BRAND_BRIEFS.map((b,i)=>(
          <button key={i} onClick={()=>startBrief(i)} className="cardHover ripple"
            style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:18, padding:"22px 26px", cursor:"pointer", textAlign:"left", fontFamily:"inherit", width:"100%", transition:"all .22s" }}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:16 }}>
              <div>
                <div style={{ fontSize:11, fontWeight:700, color:C.accent, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:6 }}>{b.industry}</div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, letterSpacing:"-0.5px", color:C.text, marginBottom:6 }}>{b.brand}</div>
                <p style={{ fontSize:13, color:C.muted, lineHeight:1.6, maxWidth:480 }}>{b.brief.slice(0,110)}…</p>
              </div>
              <div style={{ flexShrink:0, textAlign:"right" }}>
                <div style={{ fontSize:12, fontWeight:700, color:C.yellow, marginBottom:4 }}>+{b.rounds.length*25} XP max</div>
                <div style={{ fontSize:11, color:C.dim }}>{b.rounds.length} rounds</div>
                <div style={{ marginTop:8, display:"flex", gap:4, justifyContent:"flex-end" }}>
                  {b.rounds.map(r=>(
                    <div key={r.type} style={{ width:24, height:24, borderRadius:"50%", background:C.surface, border:`1px solid ${C.border2}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10 }} title={TYPE_META[r.type].label}>{TYPE_META[r.type].icon}</div>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  if (phase==="brief") return (
    <div className="fadeUp" style={{ padding:"40px", maxWidth:760, margin:"0 auto" }}>
      <button onClick={()=>setPhase("menu")} style={{ display:"flex", alignItems:"center", gap:7, color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:12, fontFamily:"inherit", marginBottom:24, padding:0 }}>‹ Choose Brief</button>
      <div style={{ background:`linear-gradient(135deg,#1a0808,#0a140a,#080c1a)`, border:`1px solid rgba(255,77,46,.2)`, borderRadius:20, padding:"32px", marginBottom:28 }}>
        <div style={{ fontSize:11, fontWeight:700, color:C.accent, letterSpacing:"2px", textTransform:"uppercase", marginBottom:8 }}>{brief.industry} · Client Brief</div>
        <div style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:900, letterSpacing:"-1.5px", marginBottom:16, color:C.text }}>{brief.brand}</div>
        <p style={{ fontSize:15, color:"#c0b8d8", lineHeight:1.8 }}>{brief.brief}</p>
      </div>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:"20px 24px", marginBottom:24 }}>
        <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"1.5px", marginBottom:14 }}>Your 4 Design Challenges</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {brief.rounds.map((r,i)=>{ const m=TYPE_META[r.type]; return (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:C.surface, borderRadius:11, border:`1px solid ${C.border}` }}>
              <div style={{ width:36, height:36, borderRadius:9, background:"rgba(255,77,46,.1)", border:`1px solid rgba(255,77,46,.2)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>{m.icon}</div>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:C.text }}>{m.label}</div>
                <div style={{ fontSize:11, color:C.dim }}>{m.desc.slice(0,42)}…</div>
              </div>
            </div>
          );})}
        </div>
      </div>
      <button onClick={startRounds} className="btnHover"
        style={{ width:"100%", padding:"15px", borderRadius:14, border:"none", background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 8px 24px rgba(255,77,46,.35)`, transition:"all .25s" }}>
        Start Designing →
      </button>
    </div>
  );

  if (phase==="round" && round) {
    const meta = TYPE_META[round.type];
    const sel  = selected !== null ? round.options[selected] : null;
    return (
      <div className="fadeUp" style={{ padding:"32px 40px", maxWidth:760, margin:"0 auto" }}>
        {/* Progress */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <button onClick={()=>setPhase("brief")} style={{ color:C.muted, background:"none", border:"none", cursor:"pointer", fontSize:12, fontFamily:"inherit", padding:0 }}>‹</button>
            <span style={{ fontSize:11, color:C.muted, fontWeight:600 }}>{brief.brand}</span>
          </div>
          <div style={{ display:"flex", gap:4 }}>
            {brief.rounds.map((_,i)=>(
              <div key={i} style={{ width:28, height:4, borderRadius:2, background:i<roundIdx?C.green:i===roundIdx?C.accent:C.border }} />
            ))}
          </div>
          <div style={{ fontSize:12, fontWeight:700, color:C.yellow }}>⚡{score} XP</div>
        </div>

        {/* Round header */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
          <div style={{ width:42, height:42, borderRadius:11, background:"rgba(255,77,46,.1)", border:`1px solid rgba(255,77,46,.2)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>{meta.icon}</div>
          <div>
            <div style={{ fontSize:10, fontWeight:700, color:C.accent, textTransform:"uppercase", letterSpacing:"1.5px", marginBottom:2 }}>Round {roundIdx+1} · {meta.label}</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11, color:C.muted }}>Brief: <em style={{color:C.text}}>{brief.brand}</em> — {brief.industry}</div>
          </div>
        </div>

        {/* Question */}
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:"22px 26px", marginBottom:20 }}>
          <p style={{ fontFamily:"'Syne',sans-serif", fontSize:17, fontWeight:800, lineHeight:1.45, letterSpacing:"-0.4px", color:C.text }}>
            {round.type==="identify" ? (
              <><span style={{color:C.yellow}}>🔍 Scenario: </span>{round.problem}<br/><br/><span style={{color:C.text}}>{round.question}</span></>
            ) : round.question}
          </p>
        </div>

        {/* Options */}
        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:20 }}>
          {round.options.map((opt,i)=>{
            let bc=C.border, bg=C.card, tc=C.text;
            if (confirmed) { if(opt.correct){bc=C.green;bg="rgba(0,232,143,.07)";tc=C.green;} else if(i===selected&&!opt.correct){bc=C.accent;bg="rgba(255,77,46,.07)";tc=C.accent;} else{tc=C.dim;bc=C.dim+"40";} }
            else if(i===selected){bc="#ff8888";bg="rgba(176,159,255,.07)";}
            return (
              <button key={i} onClick={()=>!confirmed&&setSel(i)} className={confirmed?"":"optBtn"}
                style={{ padding:"16px 20px", borderRadius:14, border:`2px solid ${bc}`, background:bg, color:tc, cursor:confirmed?"default":"pointer", fontFamily:"inherit", textAlign:"left", transition:"all .22s" }}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background:"rgba(255,255,255,.05)", border:`1px solid ${bc}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, flexShrink:0, color:i===selected?"#ff8888":"inherit", marginTop:1 }}>{["A","B","C","D"][i]}</div>
                  <div style={{ flex:1 }}>
                    {/* Color swatches */}
                    {round.type==="color" && opt.colors && (
                      <div style={{ display:"flex", gap:6, marginBottom:8 }}>
                        {opt.colors.map((col,ci)=>(
                          <div key={ci} style={{ width:36, height:36, borderRadius:8, background:col, border:`1px solid rgba(255,255,255,.12)`, boxShadow:`0 2px 8px rgba(0,0,0,.3)` }} />
                        ))}
                      </div>
                    )}
                    {/* Font preview */}
                    {round.type==="font" && (
                      <div style={{ fontFamily:opt.font||"serif", fontWeight:opt.weight||"400", fontSize:18, marginBottom:6, color:tc!==C.dim?C.text:C.dim }}>{opt.example}</div>
                    )}
                    <div style={{ fontSize:14, fontWeight:600, color:tc }}>{opt.label}</div>
                    {/* Feedback reasoning */}
                    {confirmed && (
                      <div style={{ marginTop:7, fontSize:12, color:opt.correct?C.green:tc===C.accent?C.accent2:C.dim, lineHeight:1.6 }}>{opt.correct?"✓ ":i===selected?"✗ ":"  "}{opt.reasoning}</div>
                    )}
                  </div>
                  {confirmed && opt.correct && <span style={{ color:C.green, flexShrink:0, fontSize:16 }}>✓</span>}
                  {confirmed && i===selected && !opt.correct && <span style={{ color:C.accent, flexShrink:0, fontSize:16 }}>✗</span>}
                </div>
              </button>
            );
          })}
        </div>

        {!confirmed ? (
          <button onClick={confirmChoice} disabled={selected===null} className="btnHover"
            style={{ width:"100%", padding:"14px", borderRadius:14, border:"none", background:selected!==null?`linear-gradient(135deg,#ff1a1a,#8b0000)`:C.dim, color:"#fff", fontSize:14, fontWeight:700, cursor:selected!==null?"pointer":"not-allowed", fontFamily:"inherit", boxShadow:selected!==null?`0 6px 20px rgba(255,77,46,.32)`:"none", transition:"all .25s" }}>
            Lock In My Choice →
          </button>
        ) : (
          <button onClick={nextRound} className="btnHover"
            style={{ width:"100%", padding:"14px", borderRadius:14, border:"none", background:`linear-gradient(135deg,#8b0000,#ff1a1a)`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 6px 20px rgba(200,0,0,.35)`, transition:"all .25s" }}>
            {roundIdx+1 < brief.rounds.length ? "Next Round →" : "See Final Results →"}
          </button>
        )}
      </div>
    );
  }

  if (phase==="final") {
    const totalPossible = brief.rounds.length * 25;
    const pct = Math.round((score/totalPossible)*100);
    const grade = pct>=100?"S":pct>=75?"A":pct>=50?"B":pct>=25?"C":"D";
    const gc = grade==="S"?C.yellow:grade==="A"?C.green:grade==="B"?C.blue:grade==="C"?"#ff8888":C.muted;
    return (
      <div className="fadeUp" style={{ padding:"40px", maxWidth:700, margin:"0 auto", textAlign:"center" }}>
        <div style={{ fontFamily:"'Syne',sans-serif", fontSize:88, fontWeight:900, color:gc, lineHeight:1, marginBottom:8 }}>{grade}</div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:900, letterSpacing:"-1.5px", marginBottom:8, color:"#ff1a1a" }}>Studio Session Complete!</h2>
        <p style={{ color:C.muted, fontSize:14, marginBottom:28 }}>
          {pct>=100?"Perfect score! You think exactly like a professional designer.":pct>=75?"Strong design instincts. Study the feedback on your misses.":pct>=50?"Decent foundation. Review color theory and brand principles.":"Keep studying! Review the course modules for each topic you missed."}
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
          {[[`${score}/${totalPossible}`,`XP Earned`,"⚡",C.yellow],[`${roundResults.filter(r=>r.correct).length}/${brief.rounds.length}`,"Correct","✓",C.green],[grade,"Final Grade","🏆",gc]].map(([v,l,ic,col],i)=>(
            <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"18px 12px" }}>
              <div style={{ fontSize:18, marginBottom:6 }}>{ic}</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:900, color:col }}>{v}</div>
              <div style={{ fontSize:11, color:C.dim, marginTop:3 }}>{l}</div>
            </div>
          ))}
        </div>
        {/* Round breakdown */}
        <div style={{ background:C.card, borderRadius:16, padding:"20px", marginBottom:22, border:`1px solid ${C.border}`, textAlign:"left" }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:C.muted, marginBottom:14 }}>Round Breakdown</div>
          {roundResults.map((r,i)=>{
            const m = TYPE_META[brief.rounds[r.round].type];
            return (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:i<roundResults.length-1?`1px solid ${C.border}`:"none" }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:r.correct?"rgba(0,232,143,.1)":"rgba(255,77,46,.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, color:r.correct?C.green:C.accent, flexShrink:0 }}>{r.correct?"✓":"✗"}</div>
                <div style={{ flex:1, textAlign:"left" }}>
                  <div style={{ fontSize:12, fontWeight:600, color:r.correct?C.text:C.muted }}>{m.label}</div>
                  <div style={{ fontSize:11, color:C.dim }}>{r.label.slice(0,50)}{r.label.length>50?"…":""}</div>
                </div>
                <span style={{ fontSize:12, fontWeight:700, color:C.yellow }}>+{r.pts} XP</span>
              </div>
            );
          })}
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          <button onClick={()=>setPhase("menu")} className="btnHover" style={{ padding:"14px 28px", borderRadius:12, border:"none", background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>Try Another Brief ↺</button>
          <button onClick={onBack} style={{ padding:"14px 22px", borderRadius:12, border:`1px solid ${C.border2}`, background:"transparent", color:C.muted, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>← Back</button>
        </div>
      </div>
    );
  }
  return null;
}

// ═══════════════════════════════════════════════════════════════════════════════
// PROFILE TAB
// ═══════════════════════════════════════════════════════════════════════════════
function ProfileTab({ user, xp, streak, doneCount, totalLessons, levelStats, onLogout }) {
  const pct = Math.round((doneCount/totalLessons)*100);
  const rank = xp<200?"Novice":xp<500?"Designer":xp<1000?"Practitioner":xp<2000?"Expert":"Master";
  const rankColor = xp<200?C.muted:xp<500?C.blue:xp<1000?C.green:xp<2000?"#ffaaaa":"#ff1a1a";
  const nextXp = xp<200?200:xp<500?500:xp<1000?1000:xp<2000?2000:5000;
  const xpPct = Math.min(100,Math.round((xp/nextXp)*100));

  const achievements = [
    {icon:"🌱",title:"First Step",     desc:"Complete your first lesson",       earned:doneCount>=1},
    {icon:"🔥",title:"On Fire",        desc:"Complete 5 lessons",              earned:doneCount>=5},
    {icon:"📚",title:"Scholar",        desc:"Complete 10 lessons",             earned:doneCount>=10},
    {icon:"⚡",title:"Level Up",       desc:"Earn 200 XP",                    earned:xp>=200},
    {icon:"🏆",title:"Beginner Grad",  desc:"Complete the Beginner path",      earned:levelStats("beginner").pct===100},
    {icon:"💼",title:"Intermediate",   desc:"Complete Intermediate path",      earned:levelStats("intermediate").pct===100},
    {icon:"👑",title:"Design Master",  desc:"Complete all 3 paths",            earned:pct===100},
    {icon:"🎮",title:"Game On",        desc:"Earn 100 XP from games",          earned:xp>=100},
  ];

  return (
    <div className="fadeUp" style={{ padding:"32px 36px", maxWidth:860, margin:"0 auto" }}>
      {/* Header */}
      <div style={{ background:`linear-gradient(135deg,#fff8f8,#f5eeee,#eedddd)`, borderRadius:18, padding:"28px 32px", marginBottom:20, border:`1px solid rgba(255,26,26,.18)`, display:"flex", alignItems:"center", gap:20 }}>
        <div style={{ width:64, height:64, borderRadius:"50%", background:`linear-gradient(135deg,#ff1a1a,#8b0000)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, fontWeight:700, fontFamily:"'Syne',sans-serif", flexShrink:0, boxShadow:`0 6px 20px rgba(255,77,46,.3)` }}>
          {user?.name?.[0]?.toUpperCase()||"U"}
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:900, letterSpacing:"-0.8px", marginBottom:3 }}>{user?.name||"Designer"}</div>
          <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>{user?.email||""}</div>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            {[[rank,"Rank",rankColor],[xp,"Total XP",C.yellow],[`${streak}d`,"Streak",C.accent],[`${doneCount}/${totalLessons}`,"Lessons",C.green]].map(([v,l,col],i)=>(
              <div key={i}>
                <div style={{ fontSize:10, color:C.dim, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.8px" }}>{l}</div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:800, color:col }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* XP Rank */}
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:"20px 24px", marginBottom:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
          <div><div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:3 }}>Rank</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:900, color:rankColor }}>{rank}</div></div>
          <div style={{ textAlign:"right" }}><div style={{ fontSize:11, color:C.dim }}>Next rank at</div><div style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:C.yellow }}>{nextXp} XP</div></div>
        </div>
        <div style={{ height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${xpPct}%`, background:`linear-gradient(90deg,#8b0000,#ff4444)`, borderRadius:3, boxShadow:`0 0 8px rgba(255,26,26,.4)`, transition:"width .6s" }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:7, fontSize:11, color:C.dim }}>
          <span>{xp} XP earned</span><span>{nextXp-xp} XP to next rank</span>
        </div>
      </div>

      {/* Level stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
        {Object.entries(LEVELS).map(([key,lvl])=>{ const s=levelStats(key); return (
          <div key={key} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:13, padding:"18px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:12 }}>
              <span style={{ color:lvl.color, fontSize:14 }}>{lvl.icon}</span>
              <span style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:C.text }}>{lvl.label}</span>
            </div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:900, color:lvl.color, lineHeight:1, marginBottom:3 }}>{s.pct}%</div>
            <div style={{ fontSize:11, color:C.dim, marginBottom:10 }}>{s.done}/{s.total} lessons</div>
            <div style={{ height:3, background:C.border, borderRadius:2, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${s.pct}%`, background:lvl.color, borderRadius:2 }} />
            </div>
          </div>
        );})}
      </div>

      {/* Achievements */}
      <div style={{ marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, letterSpacing:"-0.5px", marginBottom:12 }}>Achievements</h2>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9 }}>
          {achievements.map((a,i)=>(
            <div key={i} style={{ background:C.card, borderRadius:13, padding:"14px 16px", border:`1px solid ${a.earned?"rgba(255,26,26,.22)":C.border}`, display:"flex", alignItems:"center", gap:12, opacity:a.earned?1:.4 }}>
              <div style={{ width:40, height:40, borderRadius:11, background:a.earned?"rgba(200,0,0,.1)":C.surface, border:`1px solid ${a.earned?"rgba(255,26,26,.28)":C.border2}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{a.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600, color:a.earned?C.text:C.muted }}>{a.title}</div>
                <div style={{ fontSize:11, color:C.dim }}>{a.desc}</div>
              </div>
              {a.earned && <span style={{ color:C.green, fontSize:14, flexShrink:0 }}>✓</span>}
            </div>
          ))}
        </div>
      </div>

      <button onClick={onLogout} style={{ width:"100%", padding:"13px", borderRadius:13, border:`1px solid ${C.border2}`, background:"transparent", color:C.muted, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit", transition:"all .2s" }}>Sign Out</button>
    </div>
  );
}

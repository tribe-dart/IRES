"""Generate the IRES redesign pages.

Usage:  python3 _build.py            (run from the site folder)
Reads SEO tags, legal copy and the enquiry form from _orig/ (a copy of the live site).
"""
import re, os

SITE = os.path.dirname(os.path.abspath(__file__))
ORIG = os.path.join(SITE, "_orig")

NAV = [
    ("why-ires.html", "Why IRES?"),
    ("how-we-create-value.html", "How we create value"),
    ("what-we-build.html", "What we build"),
    ("financing.html", "Financing"),
    ("about.html", "About"),
    ("contact.html", "Contact"),
]
PHONE = "+233 20 966 9000"
WA = "https://wa.me/233209669000"
EMAIL = "contact@iresglobal.com"
CUR = ' aria-current="page"'
O_CLS = ' class="o"'
NOW_CLS = ' class="now"'
ARROW = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>'


def seo_head(orig_name, rename=None):
    html = open(os.path.join(ORIG, orig_name), encoding="utf-8").read()
    head = html.split("<head>", 1)[1].split("</head>", 1)[0]
    m = re.search(r"(<meta\s+name=\"description\".*?)<link rel=\"icon\"", head, re.S)
    meta = m.group(1).strip() if m else ""
    ld = "\n".join(re.findall(r"<script type=\"application/ld\+json\">.*?</script>", head, re.S))
    block = meta + "\n" + ld
    for a, b in (rename or []):
        block = block.replace(a, b)
    return block


def pic(name, alt="", eager=False, lazy=True):
    load = 'fetchpriority="high"' if eager else ('loading="lazy" decoding="async"' if lazy else 'decoding="async"')
    return (f'<picture><source srcset="assets/img/{name}.webp" type="image/webp" />'
            f'<img src="assets/img/{name}.jpg" alt="{alt}" {load} /></picture>')


def strata(top, bottom):
    """Animated layered-earth divider: from colour `top` down into `bottom`."""
    def wave(y, amp):
        d = f"M0,{y}"
        for i in range(8):
            x = i * 300
            d += f" Q{x + 75},{y - amp} {x + 150},{y} T{x + 300},{y}"
        return d + " L2400,100 L0,100 Z"
    bands = [("#4a3220", 30, 10, "s1"), ("#8a5a33", 52, 9, "s2"), ("#b98a58", 70, 7, "s3"), (bottom, 86, 6, "s1")]
    paths = "".join(
        f'<svg class="{c}" viewBox="0 0 2400 100" preserveAspectRatio="none"><path d="{wave(y, a)}" fill="{col}"/></svg>'
        for col, y, a, c in bands)
    return f'    <div class="strata" style="background:{top}" aria-hidden="true">{paths}</div>'


LOADER = '''  <div class="loader" aria-hidden="true">
    <div class="layer"></div><div class="layer"></div><div class="layer"></div><div class="layer"></div><div class="layer"></div>
    <div class="mark"><span><img src="assets/logo/ires-icon.svg" alt="" />Earth becomes home.</span></div>
  </div>'''


def header(active):
    links = "\n".join(f'          <li><a href="{h}"{CUR if h == active else ""}>{t}</a></li>' for h, t in NAV)
    mlinks = "\n".join(f'        <li style="--i:{i}"><a href="{h}">{t} <small>0{i+1}</small></a></li>' for i, (h, t) in enumerate(NAV))
    return f'''  <a class="skip-link" href="#main">Skip to content</a>
  <div class="progress" aria-hidden="true"></div>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="index.html" aria-label="IRES home">
        <span class="brand-mark"><img src="assets/logo/ires-icon.svg" alt="" width="24" height="24" /></span>
        <span class="brand-name"><b>IRES</b><small>Innovative Rammed Earth Solutions</small></span>
      </a>
      <nav class="nav" aria-label="Main">
        <ul class="nav-links">
{links}
        </ul>
        <a class="btn btn-primary btn-sm" href="contact.html">Let’s build your home</a>
      </nav>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span></button>
    </div>
  </header>
  <div class="mobile-menu" id="mobile-menu">
    <ul>
{mlinks}
    </ul>
    <a class="btn btn-primary" href="contact.html">Let’s build your home</a>
    <p class="mono">Accra, Ghana · <a href="{WA}">{PHONE}</a></p>
  </div>'''


CTA = f'''    <section class="cta" aria-labelledby="cta-title">
      <div class="cta-media" aria-hidden="true">{pic("earth-glowing-dusk")}</div>
      <div class="shell">
        <div>
          <p class="eyebrow" data-reveal>Begin your home</p>
          <h2 id="cta-title" data-split><span class="dim">Let’s build</span> your home.</h2>
          <p data-reveal>Tell us about your land, your family and your dream. We’ll handle the rest.</p>
        </div>
        <div class="btn-row on-dark" data-reveal>
          <a class="btn btn-primary" href="contact.html">Let’s build your home <span class="arr">{ARROW}</span></a>
          <a class="btn btn-ghost" href="{WA}" target="_blank" rel="noopener">WhatsApp {PHONE}</a>
        </div>
      </div>
    </section>'''


def footer():
    links = "\n".join(f'          <li><a href="{h}">{t}</a></li>' for h, t in NAV)
    return f'''  <footer class="site-footer">
    <div class="shell">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" aria-label="IRES home">
            <span class="brand-mark"><img src="assets/logo/ires-icon.svg" alt="" width="24" height="24" /></span>
            <span class="brand-name"><b>IRES</b><small>Innovative Rammed Earth Solutions</small></span>
          </a>
          <p class="display" style="margin-top:1.6rem;font-size:clamp(1.4rem,1.1rem + 1vw,1.9rem);color:var(--cream)"><span style="color:rgba(244,234,219,.45)">Earth becomes</span> home.</p>
        </div>
        <ul class="footer-links">
{links}
        </ul>
        <address class="footer-contact">
          <span>Accra, Ghana</span>
          <a href="{WA}">{PHONE}</a>
          <a href="mailto:{EMAIL}">{EMAIL}</a>
        </address>
      </div>
      <p class="footer-word" aria-hidden="true">EARTH·HOME</p>
      <div class="footer-base">
        <p class="mono">Innovative Rammed Earth Solutions. Earth becomes home.</p>
        <nav class="mono" aria-label="Legal"><a href="privacy.html">Privacy</a><a href="cookie-policy.html">Cookie policy</a></nav>
      </div>
    </div>
  </footer>'''


HEAD_SCRIPT = """<script>(function(d){var h=d.documentElement;h.classList.add("js");if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.classList.add("anim");try{if(!sessionStorage.getItem("ires-seen")){h.classList.add("first-visit");sessionStorage.setItem("ires-seen","1")}}catch(e){}setTimeout(function(){if(!window.gsap)h.classList.remove("anim","first-visit")},3000)})(document)</script>"""


def page(fname, active, seo, body_html, title, cta=True, dark_top=True):
    out = f'''<!doctype html>
<html lang="en-GH">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#21160e" />
    <title>{title}</title>
    {HEAD_SCRIPT}
    {seo}
    <link rel="icon" href="assets/logo/ires-icon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="styles.css?v=3.0" />
  </head>
  <body{' class="hero-dark-top"' if dark_top else ''}>
{LOADER}
{header(active)}
  <main id="main">
{body_html}
{CTA if cta else ""}
  </main>
{footer()}
  <script src="assets/vendor/gsap.min.js" defer></script>
  <script src="assets/vendor/ScrollTrigger.min.js" defer></script>
  <script src="assets/vendor/lenis.min.js" defer></script>
  <script src="enquiry.js?v=3.0" defer></script>
  <script src="script.js?v=3.0" defer></script>
  </body>
</html>
'''
    out = "\n".join(line.rstrip() for line in out.splitlines()) + "\n"
    open(os.path.join(SITE, fname), "w", encoding="utf-8").write(out)


# ------------------------------------------------------------------ content
def hero(eyebrow, h1, lede, img, alt=""):
    return f'''    <section class="hero">
      <div class="hero-media" aria-hidden="true">{pic(img, alt, eager=True)}</div>
      <div class="shell">
        <p class="eyebrow" data-intro>{eyebrow}</p>
        <h1 data-split>{h1}</h1>
        <p class="lede" data-intro>{lede}</p>
      </div>
    </section>
{strata("#21160e", "var(--crust)")}'''


def head(eyebrow, h2, lede=None, link=None, hid=None):
    l = f'\n            <p class="lede" data-reveal>{lede}</p>' if lede else ""
    a = f'\n          <a class="text-link" href="{link[0]}" data-reveal>{link[1]} <span class="arr">{ARROW}</span></a>' if link else ""
    i = f' id="{hid}"' if hid else ""
    return f'''        <div class="section-head">
          <div>
            <p class="eyebrow" data-reveal>{eyebrow}</p>
            <h2{i} data-split>{h2}</h2>{l}
          </div>{a}
        </div>'''


def num_cards(items, cols=3):
    cards = "\n".join(f'          <article class="card"><span class="num">{i+1:02d}</span><h3>{t}</h3><p>{d}</p></article>'
                      for i, (t, d) in enumerate(items))
    return f'        <div class="grid grid-{cols}" data-stagger>\n{cards}\n        </div>'


BENEFITS = [
    ("Naturally cool", "Thick earth walls absorb the day’s heat and release it slowly, so rooms stay comfortable with less air-conditioning."),
    ("Low carbon", "Built mostly from soil on or near the site. Nothing is fired, and only a small amount of cement is used to stabilise the mix."),
    ("Built for generations", "Dense, solid walls that grow more beautiful with age. Some earth buildings have stood for centuries."),
    ("Fire &amp; pest resistant", "Earth doesn’t burn, and solid walls give termites and pests nothing to eat."),
    ("Mould resistant &amp; healthy", "Breathable earth walls balance indoor humidity, so damp and mould struggle to take hold. Their mass also blocks outside noise."),
    ("Low maintenance", "Unlike concrete and block, there’s no endless cycle of patching cracks, re-plastering and repainting. The natural earth strata are the finish."),
]
SERVICES = [
    ("Construction", "Stabilised rammed-earth walls, structure and roofing, tested and engineered.", "how-we-create-value.html", "earthen-arch"),
    ("Energy", "Solar as primary power or backup. No dumsor, no generator fumes.", "how-we-create-value.html#energy", "earth-glowing-dusk"),
    ("Water", "Borehole drilling, storage and pumping for steady supply.", "how-we-create-value.html#water", "sahel-village"),
    ("Sanitation", "Biodegradable biodigester septic systems.", "how-we-create-value.html#sanitation", "ochre-compound"),
    ("Design", "Architecture, engineering and master planning.", "how-we-create-value.html#design", "oculus-courtyard"),
    ("Décor &amp; botanicals", "Interiors, finishes, furnishing and landscaping.", "how-we-create-value.html#decor", "arch-interior"),
    ("Financing", "Developer finance, interest-free payment plans, milestone billing, and mortgages with banking partners.", "financing.html", "african-facade"),
    ("Developments", "Eco-friendly, sustainable communities ready for move-in.", "what-we-build.html", "hero-earthcity"),
]
AUDIENCES = [
    ("oculus-courtyard", "Curved rammed earth courtyard walls opening to a large circular oculus above planted beds", "Residential",
     "Private homes and villas, designed around you and built to last generations. Ideal for families building a home in Ghana. We build across Ghana and Africa."),
    ("african-facade", "Mud brick building with a relief-patterned entrance facade and turret forms", "Commercial &amp; institutional",
     "Schools, apartments, hospitality, wellness retreats and offices, where cool interiors, low running costs and lasting walls pay back every year."),
    ("sahel-village", "Domed earthen structures standing in a dry valley below rocky hills", "Developments",
     "Gated communities with eco-friendly, sustainable amenities. We turn communities into thriving neighbourhoods."),
]
FINANCE = [
    ("Up to 15 years", "Developer finance", "Spread the cost of your IRES home over up to 15 years, financed directly with us."),
    ("Interest-free", "Interest-free payment plans", "Pay in instalments over a shorter term, with no interest."),
    ("Construction financing", "Milestone billing", "Building on your own land? Pay in stages as each phase of work is completed and signed off."),
    ("With banking partners", "Mortgage with banking partners", "We streamline the process with our banking partners, so getting a mortgage is effortless."),
]
STEPS = [
    ("Tell us about your land", "Your land, your family and your dream."),
    ("We design the whole", "Architecture, energy, water and sanitation planned together, with clear estimates up front."),
    ("We build in stages", "Milestone payments tied to finished work, with regular progress reports."),
    ("You move in", "A finished home, not a shell."),
]
ICONS = {
    "layers": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    "sun": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
    "check": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12.5 9.5 18 20 6"/></svg>',
}


def audience_cards():
    cards = "\n".join(f'''          <article class="card img-card">
            <div class="media" data-cursor="view">{pic(img, alt)}</div>
            <div class="body"><span class="kicker">Audience</span><h3>{t}</h3><p>{d}</p></div>
          </article>''' for img, alt, t, d in AUDIENCES)
    return f'        <div class="grid grid-3" data-stagger>\n{cards}\n        </div>'


def finance_cards():
    cards = "\n".join(f'          <article class="finance-card card"><span class="kicker">{k}</span><h3>{t}</h3><p>{d}</p></article>' for k, t, d in FINANCE)
    return f'        <div class="grid grid-4" data-stagger>\n{cards}\n        </div>'


def how_works(cls="section-alt"):
    return f'''    <section class="section {cls}" aria-labelledby="how-title">
      <div class="shell">
{head("How IRES works", '<span class="dim">Clear stages,</span> connected decisions.', "From first conversation to moving in, every step is coordinated by one accountable team.", hid="how-title")}
{num_cards(STEPS, 4)}
      </div>
    </section>'''


# ================================================================== HOME
glass = "\n".join(f'''            <a class="glass-card" href="what-we-build.html" data-intro>
              <div><span class="num">0{i+1} / 03</span><h3>{t}</h3><span class="open">Open →</span></div>
              <span class="thumb">{pic(img)}</span>
            </a>''' for i, (img, alt, t, d) in enumerate(AUDIENCES))

svc_rows = "\n".join(f'''          <li><a href="{href}"><span class="thumb">{pic(img)}</span><span class="n">{i+1:02d}</span><h3>{t}</h3><p>{d}</p><span class="go">{ARROW}</span></a></li>'''
                     for i, (t, d, href, img) in enumerate(SERVICES))
svc_float = "".join(f'<img src="assets/img/{img}.jpg" alt="" loading="lazy" />' for t, d, h, img in SERVICES)

benefits = "\n".join(f'          <li><span class="num">{i+1:02d}</span><div><h3>{t}</h3><p>{d}</p></div></li>' for i, (t, d) in enumerate(BENEFITS))

panels = "\n".join(f'''          <article class="hpanel" data-cursor="view">{pic(img, alt, lazy=False)}<div class="cap"><span class="mono">Audience · 0{i+1}</span><h3>{t}</h3><p>{d}</p></div></article>'''
                   for i, (img, alt, t, d) in enumerate(AUDIENCES))

marquee_words = ["Engineered", "Eco-friendly", "Complete", "Solar powered", "Borehole water", "Biodigester sanitation", "Built to last generations"]
marquee = "".join(f'<span{O_CLS if i % 2 else ""}>{w}</span><img src="assets/logo/ires-icon.svg" alt="" />' for i, w in enumerate(marquee_words))

home = f'''    <section class="hero hero-home">
      <div class="hero-media" aria-hidden="true">{pic("hero-earthcity", "Atmospheric view of an earth-built environment", eager=True)}</div>
      <div class="shell">
        <p class="eyebrow" data-intro>IRES · Residential · Commercial · Developments</p>
        <h1 data-split><span class="dim">Earth becomes</span> home.</h1>
        <div class="hero-row">
          <div>
            <p class="lede" data-intro><strong>We build complete environments from the earth beneath them.</strong> Imagine a home that stays cool without blasting the AC, keeps its lights on through every outage, draws its own water, and grows more beautiful every year. That’s an IRES home: built from rammed earth, local soil compacted layer by layer into solid, beautiful walls.</p>
            <ul class="checks" data-intro><li>Engineered</li><li>Eco-friendly</li><li>Complete</li></ul>
            <div class="btn-row on-dark" data-intro>
              <a class="btn btn-primary" href="contact.html">Let’s build your home <span class="arr">{ARROW}</span></a>
              <a class="btn btn-ghost" href="what-we-build.html">See what we build</a>
            </div>
          </div>
          <div class="hero-cards">
            <p class="eyebrow" data-intro>What we build</p>
{glass}
          </div>
        </div>
      </div>
      <div class="hero-foot" style="position:absolute;left:0;right:0;bottom:0">
      </div>
    </section>
    <div class="hero-foot dark" style="background:var(--earth-900)">
      <div class="shell">
        <p class="mono">Accra, Ghana · <a class="mono" href="{WA}">{PHONE}</a> · <a class="mono accent" href="{WA}" target="_blank" rel="noopener">WhatsApp ↗</a></p>
        <span class="mono scroll-cue"><i></i>Scroll to explore</span>
        <a class="mono" href="contact.html">Start your enquiry ↗</a>
      </div>
    </div>

    <div class="marquee" aria-hidden="true"><div class="marquee-track"><div class="marquee-group">{marquee}</div></div></div>

    <section class="section" aria-labelledby="deeper-title">
      <div class="shell">
        <div class="statement-wrap">
          <div>
            <p class="eyebrow" data-reveal>One partner. One home.</p>
            <h2 id="deeper-title" class="statement" data-fill>IRES takes it deeper, and a step further.</h2>
          </div>
          <div class="grid" data-stagger>
            <article class="card"><span class="icon">{ICONS["layers"]}</span><span class="tag">Engineered</span><h3>Tested Soil Mixes</h3><p>Tested soil mixes and structural design, built to last.</p></article>
            <article class="card"><span class="icon">{ICONS["sun"]}</span><span class="tag">Eco-friendly</span><h3>Local Earth &amp; Solar</h3><p>Local earth, solar power and biodigester sanitation.</p></article>
            <article class="card"><span class="icon">{ICONS["check"]}</span><span class="tag">Complete</span><h3>All In One</h3><p>Energy, water, design, décor and finance in one.</p></article>
          </div>
        </div>
        <figure class="statement-media" data-img data-cursor="view">{pic("arch-interior", "Interior of an earth-walled gallery with a tall curved arch and soft daylight")}<figcaption>Rammed earth · local soil, layer by layer</figcaption></figure>
        <div class="stats" data-stagger style="margin-top:clamp(3rem,2rem + 3vw,5rem)">
          <div class="stat"><b><span data-count="4000">4,000</span><sup>+</sup></b><span>Years of building with earth</span></div>
          <div class="stat"><b><span data-count="15">15</span></b><span>Years of developer finance</span></div>
          <div class="stat"><b><span data-count="8">8</span></b><span>Services, one team</span></div>
          <div class="stat"><b><span data-count="1">1</span></b><span>Contract, one point of contact</span></div>
        </div>
      </div>
    </section>

    <section class="section section-alt" aria-labelledby="why-title">
      <div class="shell">
{head("Why rammed earth", '<span class="dim">Cooler, stronger,</span> kinder to the planet.', link=("why-ires.html", "Why IRES?"), hid="why-title")}
        <div class="sticky-split">
          <div class="sticky-media" data-cursor="view">
            <figure>{pic("earthen-arch", "Tall rammed earth wall with a deep arch opening catching low sunlight")}</figure>
            <figure>{pic("ochre-compound", "Ochre earthen compound with crenellated parapet walls under a clear blue sky")}</figure>
            <span class="badge">Natural earth strata are the finish</span>
          </div>
          <ul class="benefits" data-stagger>
{benefits}
          </ul>
        </div>
      </div>
    </section>

{strata("var(--crust-2)", "#21160e")}
    <section class="section dark" aria-labelledby="value-title" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell">
{head("How we create value", '<span class="dim">More than walls. Everything a home needs to</span> live well.', "Choose a single service or the full package. Either way, it’s one team, one contract and one point of contact.", link=("how-we-create-value.html", "All services"), hid="value-title")}
        <ul class="svc-list" data-stagger>
{svc_rows}
        </ul>
      </div>
      <div class="svc-float" aria-hidden="true">{svc_float}</div>
    </section>

    <section class="dark" aria-labelledby="build-title" style="padding:clamp(2rem,1rem + 3vw,4rem) 0 clamp(5rem,3rem + 5vw,8rem)">
      <div class="hgallery">
        <div class="hgallery-track">
          <div class="hpanel intro">
            <p class="eyebrow">What we build</p>
            <h2 id="build-title" data-split style="font-size:clamp(1.9rem,1rem + 2.6vw,3rem)"><span class="dim">One way of building, from one home to a</span> whole town.</h2>
            <p style="margin:1.4rem 0 1.6rem">Whether for an individual family or an institutional master plan, IRES delivers end-to-end design and construction with unified accountability.</p>
            <a class="text-link" href="what-we-build.html">What we build <span class="arr">{ARROW}</span></a>
          </div>
{panels}
          <article class="hpanel wide" data-cursor="view">{pic("ochre-compound", "Ochre earthen compound with crenellated parapet walls under a clear blue sky", lazy=False)}<div class="cap"><span class="mono">Material tradition</span><h3>Compound wall and parapet</h3><p>Enclosure, shade, and defence in one line</p></div></article>
          <article class="hpanel" data-cursor="view">{pic("earth-glowing-dusk", "Earth-sheltered building glowing with warm light against a blue dusk hillside", lazy=False)}<div class="cap"><span class="mono">Material tradition</span><h3>Earth-sheltered form</h3><p>The ground itself used as insulation</p></div></article>
        </div>
      </div>
      <div class="hgallery-bar"><i></i></div>
    </section>
{strata("#21160e", "var(--crust)")}

    <section class="section" aria-labelledby="fin-title" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell">
{head("Financing", '<span class="dim">Four ways to own your</span> piece of earth.', "We work with you to make funding straightforward, transparent and structured around real project milestones.", link=("financing.html", "Financing"), hid="fin-title")}
{finance_cards()}
      </div>
    </section>

    <section class="section section-light" aria-labelledby="who-title">
      <div class="shell split">
        <figure class="split-media" data-img data-cursor="view" style="margin:0">{pic("oculus-courtyard", "Curved rammed earth courtyard walls opening to a large circular oculus above planted beds")}
          <span class="stamp" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs><text><textPath href="#c">Innovative · Rammed · Earth · Solutions ·</textPath></text></svg><img src="assets/logo/ires-icon.svg" alt="" /></span>
        </figure>
        <div>
          <p class="eyebrow" data-reveal>Who we are</p>
          <h2 id="who-title" data-split><span class="dim">Ancient earth,</span> engineered for the future.</h2>
          <p class="big" data-reveal style="margin-top:1.6rem;color:var(--ink)">Traditional earth building, brought up to date with modern engineering, testing and design.</p>
          <p data-reveal style="color:var(--muted)">And we don’t stop at the walls. Solar power, borehole water, biodigester sanitation, architecture, interiors, landscaping and flexible finance all come from one accountable team. Homes, schools, apartments and whole communities, complete from day one.</p>
          <p data-reveal style="margin-top:1.6rem"><a class="text-link" href="about.html">About IRES <span class="arr">{ARROW}</span></a></p>
        </div>
      </div>
    </section>'''
# the empty absolute hero-foot inside the hero is unused; strip it
home = home.replace('''      <div class="hero-foot" style="position:absolute;left:0;right:0;bottom:0">
      </div>
''', "")
# Old one-page links (iresglobal.com/#finance etc.) keep working: send them to the new pages.
LEGACY = """<script id="legacy-navigation">(function(){var location=window.location,history=window.history;function redirect(){var p={"#why-ires":"why-ires.html","#how-we-create-value":"how-we-create-value.html","#what-we-build":"what-we-build.html","#ways-to-own":"financing.html","#about-ires":"about.html","#start":"contact.html","#why-rammed-earth":"why-ires.html","#solutions":"how-we-create-value.html","#who-we-build-for":"what-we-build.html","#finance":"financing.html","#about":"about.html","#our-philosophy":"about.html","#contact":"contact.html","#heritage":"about.html#heritage-title","#ghana":"about.html#ghana-title","#work":"what-we-build.html#trad-title","#process":"how-we-create-value.html#how-title","#problems":"why-ires.html#ghana-title","#closing-summary":"why-ires.html#partner-title"};var h=location.hash;if(h==="#top"){history.replaceState(null,"",location.pathname+location.search);return}if(!Object.prototype.hasOwnProperty.call(p,h))return;var d=new URL(p[h],location.href);d.search=location.search;location.replace(d.href)}redirect();window.addEventListener("hashchange",redirect)})()</script>"""
page("index.html", "index.html", LEGACY + "\n" + seo_head("index.html"), home, "Rammed Earth Homes &amp; Construction in Ghana | IRES")

# ================================================================== WHY IRES
PROBLEMS = [
    ("Hot homes, high cooling bills", "Thick rammed-earth walls keep interiors naturally cool."),
    ("Dumsor and noisy generators", "Solar with battery storage, as your main power or as backup. No more fumes, noise or fuel runs."),
    ("Irregular water supply", "Your own borehole and storage, so taps keep running."),
    ("Septic tanks that fill and smell", "Biodigester sanitation that breaks waste down naturally."),
    ("Building from abroad", "One accountable team, milestone payments and regular progress reports, so diaspora clients always know where their money is."),
    ("Too many contractors", "Design, build, energy, water, interiors and landscaping, all under one contract."),
    ("Cost overruns and delays", "Clear estimates up front and a fixed payment schedule tied to finished work."),
    ("Paying for it all at once", "Flexible payment plans on IRES homes, plus developer finance and our banking partners."),
]
PARTNER = [
    ("Walls that last generations", "Cool, mould-resistant, low-maintenance rammed earth."),
    ("Power from the sun", "No dumsor, no generator noise or fumes."),
    ("Your own water", "Borehole supply and clean biodigester sanitation."),
    ("Designed and finished", "Architecture, interiors and landscaping in one contract."),
    ("Finance that fits", "Up to 15 years, interest-free plans or a mortgage."),
    ("Kinder to the planet", "Local earth, clean energy, lower emissions."),
]
probs = "\n".join(f'          <article class="card"><span class="tag">The problem</span><h3>{t}</h3><p><strong>The IRES answer:</strong> {d}</p></article>' for t, d in PROBLEMS)
partner = "\n".join(f'            <li><span class="num">{i+1:02d}</span><h3>{t}</h3><p>{d}</p></li>' for i, (t, d) in enumerate(PARTNER))

why = f'''{hero("Why rammed earth", '<span class="dim">Cooler, stronger,</span> kinder to the planet.', "Rammed earth is made by compacting damp soil, layer by layer, inside a formwork. The natural earth strata are the finish. We test and stabilise the mix with modern structural engineering to deliver lasting performance across West Africa.", "earthen-arch")}

    <section class="section" aria-label="Benefits of rammed earth" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell">
{num_cards(BENEFITS, 3)}
      </div>
    </section>

    <section class="section section-alt" aria-label="Rammed earth architecture">
      <div class="shell pair">
        <figure data-img data-cursor="view">{pic("arch-interior", "Interior of an earth-walled gallery with a tall curved arch and soft daylight")}</figure>
        <figure data-img data-cursor="view" data-speed="1.4">{pic("earthen-arch", "Tall rammed earth wall with a deep arch opening catching low sunlight")}</figure>
      </div>
    </section>

    <section class="section" aria-labelledby="ghana-title">
      <div class="shell">
{head("Building in Ghana today", '<span class="dim">We know what keeps you</span> up at night.', "Building in West Africa comes with clear challenges. IRES brings one accountable team and engineered solutions so you never have to navigate them alone.", hid="ghana-title")}
        <div class="grid grid-4" data-stagger>
{probs}
        </div>
      </div>
    </section>

    <section class="section section-alt" aria-labelledby="partner-title">
      <div class="shell">
{head("One partner. One home.", '<span class="dim">Built from the earth,</span> powered by the sun.', "One accountable team, milestone payments, solar power, your own water, and walls built to last generations across Ghana and West Africa.", hid="partner-title")}
        <div class="card partner-card" data-reveal>
          <ul class="partner-list">
{partner}
          </ul>
        </div>
      </div>
    </section>'''
page("why-ires.html", "why-ires.html", seo_head("why-ires.html"), why, "Why IRES? | Rammed Earth Homes in Ghana")

# ================================================================== HOW WE CREATE VALUE
def dmedia(img, alt):
    return f'<figure class="detail-media" data-img data-cursor="view">{pic(img, alt)}</figure>'

svc_cards = num_cards([(t, d) for t, d, h, i in SERVICES], 4)
hwcv = f'''{hero("How we create value", '<span class="dim">More than walls. Everything a home needs to</span> live well.', "Choose a single service or the full package. Either way, it’s one team, one contract and one point of contact.", "earth-texture")}

    <section class="section" aria-label="Services" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell">
{svc_cards}
      </div>
    </section>

    <section class="section section-alt" aria-label="Services in detail">
      <div class="shell detail">
        <aside class="detail-index" aria-label="In detail">
          <p class="eyebrow">In detail</p>
          <ul>
            <li><a href="#energy">02 Energy</a></li>
            <li><a href="#water">03 Water</a></li>
            <li><a href="#sanitation">04 Sanitation</a></li>
            <li><a href="#design">05 Design</a></li>
            <li><a href="#decor">06 Décor &amp; botanicals</a></li>
          </ul>
        </aside>
        <div class="detail-body">
          <article id="energy">
            <p class="eyebrow" data-reveal>02 · Energy</p>
            <h2 data-split><span class="dim">Powered by the sun.</span> Free from dumsor.</h2>
            {dmedia("earth-glowing-dusk", "Earth-sheltered building glowing with warm light against a blue dusk hillside")}
            <p data-reveal>Every IRES home runs on solar: panels, battery storage and a hybrid inverter that keep the lights, fans and fridge running day and night. Choose solar as your main power source or as backup to the grid. Either way, you can retire the petrol or diesel generator, along with its fumes, noise and fuel bills.</p>
            <div class="points" data-stagger>
              <div><b>Solar as primary</b>Run fully off-grid on your own clean power. No monthly electricity bill.</div>
              <div><b>Solar as backup</b>Stay on the grid and switch to stored solar power whenever the lights go off.</div>
              <div><b>Lower emissions</b>Clean sunshine replaces burning petrol and diesel.</div>
              <div><b>Peace and quiet</b>No roaring generator and no exhaust in your compound.</div>
              <div><b>Lower bills</b>Cool earth walls need less cooling, so the sun goes further.</div>
            </div>
          </article>
          <article id="water">
            <p class="eyebrow" data-reveal>03 · Water</p>
            <h2 data-split><span class="dim">Your own</span> water.</h2>
            {dmedia("sahel-village", "Domed earthen structures standing in a dry valley below rocky hills")}
            <p data-reveal><strong>Borehole water systems:</strong> We drill, equip and connect a borehole for your home or community, with storage and solar pumping, so you’re never waiting for the mains.</p>
            <ul class="ticks" data-stagger><li>Site survey and drilling</li><li>Water storage tank and plumbing</li><li>Powered by your clean solar system</li></ul>
          </article>
          <article id="sanitation">
            <p class="eyebrow" data-reveal>04 · Sanitation</p>
            <h2 data-split><span class="dim">A cleaner way to</span> handle waste.</h2>
            {dmedia("ochre-compound", "Ochre earthen compound with crenellated parapet walls under a clear blue sky")}
            <p data-reveal><strong>Biodegradable septic:</strong> Instead of a conventional septic tank, we install biodigester systems that break waste down naturally, with far less emptying and no bad smells.</p>
            <ul class="ticks" data-stagger><li>Natural, bacteria-driven treatment</li><li>Protects groundwater and soil</li><li>Low maintenance for years</li></ul>
          </article>
          <article id="design">
            <p class="eyebrow" data-reveal>05 · Design</p>
            <h2 data-split><span class="dim">Designed for the climate, the site and</span> the way you live.</h2>
            {dmedia("oculus-courtyard", "Curved rammed earth courtyard walls opening to a large circular oculus above planted beds")}
            <p data-reveal>Our designers start with how you want to live, then shape the building around sun, breeze and views. Walls are placed for shade and airflow, and every plan is engineered for rammed earth from day one. Already have an architect? We can build fully in rammed earth, or add rammed-earth façades and feature walls to a concrete frame.</p>
            <ul class="ticks" data-stagger><li>Architecture &amp; 3D visualisation</li><li>Structural &amp; civil engineering</li><li>Soil testing &amp; wall sample trials</li><li>Master planning for estates</li><li>Mechanical, electrical &amp; plumbing</li><li>Costing &amp; construction drawings</li></ul>
          </article>
          <article id="decor">
            <p class="eyebrow" data-reveal>06 · Décor &amp; botanicals</p>
            <h2 data-split><span class="dim">Move in to a finished home,</span> not a shell.</h2>
            {dmedia("arch-interior", "Interior of an earth-walled gallery with a tall curved arch and soft daylight")}
            <p data-reveal><strong>Décor &amp; interiors:</strong> Feature walls in the natural colours of local soils, signature details like clay-pot ceilings and hardwood roofs, plus fixtures, finishes and furniture. Homes in our developments come fully furnished.</p>
            <p data-reveal><strong>Botanicals &amp; landscape:</strong> Native planting, shaded courtyards, food gardens and greenhouse farms that cool the site, feed the household and finish the picture.</p>
          </article>
        </div>
      </div>
    </section>

{how_works("")}'''
page("how-we-create-value.html", "how-we-create-value.html", seo_head("how-we-create-value.html", [("ways-to-own.html", "financing.html")]), hwcv, "How We Create Value | IRES")

# ================================================================== WHAT WE BUILD
def tile(img, alt, t, d, cls=""):
    return f'<figure class="tile {cls}" data-img data-cursor="view">{pic(img, alt)}<figcaption><b>{t}</b><span>{d}</span></figcaption></figure>'

wwb = f'''{hero("What we build", '<span class="dim">One way of building, from one home to a</span> whole town.', "Whether for an individual family or an institutional master plan, IRES delivers end-to-end design and construction with unified accountability.", "oculus-courtyard")}

    <section class="section" aria-label="Audiences" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell">
{audience_cards()}
      </div>
    </section>

    <section class="section section-alt" aria-labelledby="trad-title">
      <div class="shell">
{head("Material tradition", '<span class="dim">Earth is a building practice,</span> not a trend.', "Across the Sahel, the savannah, and the modern courtyard, earth has been built in layers from what the ground already gives. IRES works inside that tradition and brings current engineering to it.", hid="trad-title")}
        <div class="mosaic">
          {tile("oculus-courtyard", "Curved rammed earth courtyard walls opening to a large circular oculus above planted beds", "Courtyard and oculus", "Daylight treated as a structural element", "tall")}
          <div class="stack">
            {tile("african-facade", "Mud brick building with a relief-patterned entrance facade and turret forms", "Relief-patterned facade", "Surface depth used for shade and cooling")}
            {tile("sahel-village", "Domed earthen structures standing in a dry valley below rocky hills", "Domed earth cluster", "Geometry that sheds heat and rain")}
          </div>
          <div class="row2">
            {tile("ochre-compound", "Ochre earthen compound with crenellated parapet walls under a clear blue sky", "Compound wall and parapet", "Enclosure, shade, and defence in one line")}
            {tile("earth-glowing-dusk", "Earth-sheltered building glowing with warm light against a blue dusk hillside", "Earth-sheltered form", "The ground itself used as insulation")}
          </div>
        </div>
        <p class="note" data-reveal>Reference photography of earth architecture.</p>
      </div>
    </section>'''
page("what-we-build.html", "what-we-build.html", seo_head("what-we-build.html"), wwb, "What We Build | IRES")

# ================================================================== FINANCING
fin = f'''{hero("Financing", '<span class="dim">Four ways to own your</span> piece of earth.', "We work with you to make funding straightforward, transparent and structured around real project milestones.", "ochre-compound")}

    <section class="section" aria-label="Financing options" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell">
{finance_cards()}
      </div>
    </section>

{how_works()}'''
page("financing.html", "financing.html",
     seo_head("ways-to-own.html", [("ways-to-own.html", "financing.html"), ("Ways to Own | IRES", "Financing | IRES"), ("Ways to own", "Financing")]),
     fin, "Financing | IRES")

open(os.path.join(SITE, "ways-to-own.html"), "w").write('''<!doctype html>
<html lang="en-GH"><head><meta charset="utf-8" /><title>Financing | IRES</title>
<link rel="canonical" href="https://iresglobal.com/financing.html" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<script id="finance-redirect">window.location.replace("financing.html" + window.location.search + window.location.hash)</script>
<noscript><meta http-equiv="refresh" content="0; url=financing.html" /></noscript></head>
<body><p>This page has moved to <a href="financing.html">Financing</a>.</p></body></html>
''')

# ================================================================== ABOUT
VALUES = ["Sustainability", "Innovation", "Completeness", "Durability", "Craftsmanship", "Future-mindedness"]
TIMELINE = [
    ("4,000+ years ago", "China", "Neolithic towns protect themselves with hāngtǔ, walls of rammed earth."),
    ("3rd century BCE on", "The Great Wall", "Early and western sections are built from rammed earth."),
    ("Centuries", "Africa", "Earthen architecture shapes the continent, from the Ksar of Aït-Ben-Haddou in Morocco to the Asante traditional buildings of Ghana."),
    ("12th to 20th century", "Fujian Tulou, China", "Great round communal homes of earth, now a UNESCO World Heritage Site."),
    ("13th to 14th century", "The Alhambra, Spain", "Granada’s palace-fortress is built largely of tapial, rammed earth."),
    ("1970s to today", "The modern revival", "Engineers in Australia and North America refine stabilised rammed earth: tested mixes, steel-reinforced where needed, built to code."),
    ("2020s", "A Ghanaian resurgence", "From Prampram to Tamale, rammed earth is rising again all over Ghana."),
    ("Now", "IRES, a step further", "IRES takes rammed earth deeper: engineered, solar-powered and complete, for homes, schools, apartments and whole communities across West Africa."),
]
PLACES = [("Prampram", "Greater Accra coast"), ("Aburi", "Eastern Region"), ("Komenda", "Central Region"),
          ("Kumasi", "Ashanti Region"), ("Accra", "Greater Accra"), ("Tamale", "Northern Region")]
chips = "\n".join(f'            <div class="chip">{v}</div>' for v in VALUES)
tl = "\n".join(f'            <li{NOW_CLS if w == "Now" else ""} data-reveal><span class="dot"></span><span class="when">{w}</span><div><h3>{t}</h3><p>{d}</p></div></li>' for w, t, d in TIMELINE)
places = "\n".join(f'            <div class="chip place">{p}<small>{r}</small></div>' for p, r in PLACES)

about = f'''{hero("Who we are", '<span class="dim">Ancient Earth,</span> Engineered for the Future.', "Traditional earth building, brought up to date with modern engineering, testing and design.", "african-facade")}

    <section class="section" aria-label="Our values" style="padding-top:clamp(3rem,2rem + 3vw,5rem)">
      <div class="shell split">
        <p class="big" data-reveal style="font-size:1.2rem">And we don’t stop at the walls. Solar power, borehole water, biodigester sanitation, architecture, interiors, landscaping and flexible finance all come from one accountable team. Homes, schools, apartments and whole communities, complete from day one.</p>
        <div>
          <p class="eyebrow" data-reveal>Our values</p>
          <div class="chips" data-stagger>
{chips}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" aria-labelledby="heritage-title">
      <div class="shell">
{head("Heritage", '<span class="dim">The oldest</span> modern building material.', "Rammed earth is made by compacting damp soil, layer by layer, inside a formwork. Each layer leaves a visible stripe, the strata you see in our logo. People have built this way for thousands of years, and some of those buildings are still standing.", hid="heritage-title")}
        <div class="timeline">
          <span class="timeline-fill" aria-hidden="true"></span>
          <ol>
{tl}
          </ol>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="ghana-title">
      <div class="shell split top">
        <div>
          <p class="eyebrow" data-reveal>A Ghanaian resurgence</p>
          <h2 id="ghana-title" data-split><span class="dim">Ghana is building with</span> earth again.</h2>
        </div>
        <div>
          <p class="big" data-reveal>All over the country, rammed earth is making a powerful comeback. Homeowners, architects and builders are rediscovering what our ancestors always knew: earth keeps you cool, lasts for generations and belongs to the land.</p>
          <div class="chips" data-stagger style="margin-top:1.6rem">
{places}
          </div>
        </div>
      </div>
    </section>'''
page("about.html", "about.html", seo_head("about.html"), about, "About IRES | Innovative Rammed Earth Solutions")

# ================================================================== CONTACT
orig_contact = open(os.path.join(ORIG, "contact.html"), encoding="utf-8").read()
form = re.search(r"<form.*?</form>", orig_contact, re.S).group(0)
form = form.replace('class="contact-form reveal"', 'class="contact-form"')
form = form.replace(">Tell us about your project</button>", ">Let’s build your home</button>")
form = form.replace('<button type="submit"', '<button class="btn btn-primary btn-block" type="submit"')
for field in ["name", "country", "phone", "plan", "location", "message", "consent"]:
    form = form.replace(f'data-error-for="{field}"', f'id="error-{field}" data-error-for="{field}"')
    form = form.replace(f'id="f-{field}"', f'id="f-{field}" aria-describedby="error-{field}"')

contact = f'''    <section class="contact-hero">
      <div class="shell contact-grid">
        <div>
          <p class="eyebrow" data-intro>Begin your home</p>
          <h1 data-split><span class="dim">Let’s build</span> your home.</h1>
          <p class="lede" data-intro>Tell us about your land, your family and your dream. We’ll handle the rest.</p>
          <ol class="steps" data-stagger>
            <li><span class="n">1</span>We read your note and study the site.</li>
            <li><span class="n">2</span>We come back with the questions that matter.</li>
            <li><span class="n">3</span>You get a first view of the systems that fit.</li>
          </ol>
          <dl class="facts" data-reveal>
            <div><dt>Location</dt><dd>Accra, Ghana</dd></div>
            <div><dt>Phone / WhatsApp</dt><dd><a href="{WA}">{PHONE}</a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div>
          </dl>
          <a class="btn btn-ghost" data-reveal href="{WA}?text=Hello%20IRES%2C%20I%20would%20like%20to%20talk%20about%20building%20a%20home." target="_blank" rel="noopener">Message us on WhatsApp</a>
        </div>
        <div class="form-card" data-intro>
          <h2>Tell us about your project</h2>
          {form}
        </div>
      </div>
    </section>'''
page("contact.html", "contact.html", seo_head("contact.html"), contact, "Contact IRES | Start Your Build", cta=False, dark_top=False)


# ================================================================== LEGAL
def legal(orig):
    html = open(os.path.join(ORIG, orig), encoding="utf-8").read()
    main = re.search(r"<main[^>]*>(.*?)</main>", html, re.S).group(1)
    main = re.sub(r'<a href="/cdn-cgi/l/email-protection[^"]*"[^>]*>.*?</a>', f'<a href="mailto:{EMAIL}">{EMAIL}</a>', main, flags=re.S)
    main = re.sub(r'<span class="__cf_email__".*?</span>', EMAIL, main, flags=re.S)
    text = re.sub(r"\s+", " ", main)
    eyebrow = re.search(r'<p class="eyebrow">(.*?)</p>', text).group(1)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", text).group(1)
    rest = text.split("</h1>", 1)[1]
    rest = re.sub(r' class="[^"]*"', "", rest)
    rest = re.sub(r"</?(section|div|article|header)[^>]*>", "", rest)
    rest = rest.replace("<h3", "<h2").replace("</h3>", "</h2>")
    return eyebrow, h1, rest

for orig, title in [("privacy.html", "Privacy Policy | IRES"), ("cookie-policy.html", "Cookie Policy | IRES")]:
    eb, h1, rest = legal(orig)
    body = f'''    <section class="hero" style="min-height:52vh">
      <div class="hero-media" aria-hidden="true">{pic("earth-texture", eager=True)}</div>
      <div class="shell">
        <p class="eyebrow" data-intro>{eb}</p>
        <h1 data-split>{h1}</h1>
      </div>
    </section>
{strata("#21160e", "var(--crust)")}
    <section class="section" style="padding-top:3rem">
      <div class="shell legal" data-reveal>
        {rest}
      </div>
    </section>'''
    raw = open(os.path.join(ORIG, orig), encoding="utf-8").read()
    canon = re.search(r'<link rel="canonical"[^>]*>', raw)
    page(orig, "", canon.group(0) if canon else "", body, title, cta=False)

# Utility pages use the same design and navigation.
for filename, title, heading, message in [
    ("404.html", "Page Not Found | IRES", "This path ends here.", "We could not find that page. Explore what we build, or talk to our team about your project."),
    ("thank-you.html", "Thank You | IRES", "We have your note.", "Thank you for contacting IRES. Our team will review your enquiry and reply within one business day.")
]:
    body = f'''<section class="section utility-page"><div class="shell legal">
      <p class="eyebrow">{"Page not found" if filename == "404.html" else "Enquiry received"}</p>
      <h1>{heading}</h1><p class="lede">{message}</p>
      <div class="btn-row"><a class="btn btn-primary" href="index.html">Return home</a>
      <a class="btn btn-ghost" href="contact.html">Contact IRES</a></div>
    </div></section>'''
    page(filename, "", '<meta name="robots" content="noindex, follow" />', body, title, cta=False, dark_top=False)
print("built")

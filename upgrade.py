# Run from the portfolio folder: python3 upgrade.py
import re, sys
from pathlib import Path

files, crlf = {}, set()
def read(p):
    if p not in files:
        s = Path(p).read_bytes().decode()
        if "\r\n" in s: crlf.add(p)
        files[p] = s.replace("\r\n", "\n")
    return files[p]

def sub(p, old, new, regex=False):
    s = read(p)
    out, n = re.subn(old if regex else re.escape(old), lambda m: new, s, count=1, flags=re.S)
    if not n: print("SKIPPED", p, "-", old); return
    files[p] = out

fest = "src/components/Festival.tsx"
if "fest-shine" in read(fest): sys.exit("Already upgraded.")
sub(fest, 'style={{ background: color }}', 'style={{ ["--c" as string]: color }}')
sub(fest, '<p>— Arunpranav KS</p>', '<p className="signature fest-shine">Arunpranav KS</p>')
sub(fest, r'<style>\{`.*?`\}</style>', '''<style>{`
        .fest{width:min(640px,calc(100% - 32px));max-height:92dvh;overflow:auto;box-sizing:border-box;padding:40px;text-align:center;color:#fff;
          border:1px solid rgba(255,255,255,.28);border-radius:32px;
          background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,0) 38%),radial-gradient(120% 90% at 100% 100%,rgba(255,190,90,.35),transparent 60%),var(--c);
          box-shadow:0 40px 100px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.45)}
        .fest::backdrop{background:rgba(5,8,15,.7);backdrop-filter:blur(10px)}
        .fest svg{width:100%;max-height:36dvh;filter:drop-shadow(0 12px 24px rgba(0,0,0,.35))}
        .fest h2{font-family:var(--font-name),Georgia,serif;font-size:clamp(30px,6vw,48px);margin:16px 0 8px}
        .fest p{font-size:clamp(16px,2.4vw,19px);margin:0 0 16px}
        .fest .fest-shine{display:block;font-size:clamp(22px,4vw,30px);background-image:linear-gradient(100deg,#FFE9B0,#fff 50%,#FFD27A)}
        .fest button{min-height:48px;padding:0 40px;border:0;border-radius:999px;color:#161616;font-size:16px;font-weight:600;cursor:pointer;
          background:linear-gradient(180deg,#fff,#E9E4DA);box-shadow:0 8px 24px rgba(0,0,0,.3)}
        @media (max-width:600px){.fest{width:100%;max-width:100%;margin:auto 0 0;padding:28px 20px calc(24px + env(safe-area-inset-bottom));border-radius:32px 32px 0 0}.fest button{width:100%}}
        @media (prefers-reduced-motion:no-preference){.fest[open]{animation:rise .45s cubic-bezier(.2,.8,.2,1)}.flame{animation:glow 1.2s ease-in-out infinite alternate}}
        @keyframes rise{from{transform:translateY(32px) scale(.96);opacity:0}}
        @keyframes glow{to{opacity:.7}}
      `}</style>''', regex=True)

files["src/components/signature.css"] = """.signature{display:inline-block;font-family:var(--font-name),Georgia,serif;font-weight:700;
  text-transform:uppercase;letter-spacing:.06em;white-space:nowrap;font-size:min(1em,7.5vw);color:transparent;-webkit-background-clip:text;background-clip:text;
  background-image:linear-gradient(100deg,#0E7490,#4338CA)}
:root[data-theme="dark"] .signature{background-image:linear-gradient(100deg,#67E8F9,#fff 50%,#A5B4FC)}
"""

layout = "src/app/layout.tsx"
sub(layout, 'import classNames from "classnames";', '''import classNames from "classnames";
import { Playfair_Display } from "next/font/google";
import "@/components/signature.css";''')
sub(layout, 'interface RootLayoutProps', '''const nameFont = Playfair_Display({ subsets: ["latin"], weight: "700", variable: "--font-name" });

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arunpranav KS",
  alternateName: ["Arunpranav", "arunpranavks"],
  jobTitle: "DevSecOps Engineer",
  url: baseURL,
  image: `${baseURL}/images/arunsuit.jpg`,
  alumniOf: "Bannari Amman Institute of Technology",
  sameAs: [
    "https://www.linkedin.com/in/arunpranav-ks",
    "https://github.com/arunpranav0803",
    "https://x.com/arunpranav0803",
  ],
};

interface RootLayoutProps''')
sub(layout, r'return Meta\.generate\(\{.*?\}\);', '''return {
    ...Meta.generate({ title: home.title, description: home.description, baseURL, path: home.path, image: home.image }),
    metadataBase: new URL(baseURL),
    verification: { google: "_poozRdGX4_mfdi1Z9rYWlfNKVu3TFnHlcYL3pDfON8" },
  };''', regex=True)
sub(layout, 'font.code.variable,', 'font.code.variable,\n        nameFont.variable,')
sub(layout, '<head>', '<head>\n        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />')

content = "src/app/resources/content.js"
sub(content, 'firstName: "ARUNPRANAV"', 'firstName: "Arunpranav"')
sub(content, "title: `${person.name}'s Portfolio`", "title: `${person.name} | DevSecOps Engineer`")
sub(content, "description: `Portfolio website showcasing my work as a ${person.role}`",
    "description: `${person.name} is a DevSecOps engineer working on AWS security, Kubernetes and CI/CD. Projects, experience and blog.`")
sub(content, 'headline: <>', 'headline: <><span className="signature">Arunpranav KS</span><br />')

sub("src/app/about/page.tsx", '<Heading className={styles.textAlign} variant="display-strong-xl">\n              {person.name}',
    '<Heading className={styles.textAlign} variant="display-strong-xl">\n              <span className="signature">{person.name}</span>')
sub("src/components/Footer.tsx", '<Text paddingX="4">Arunpranav ks</Text>', '<Text paddingX="4"><span className="signature">Arunpranav KS</span></Text>')

sub("src/app/resources/config.js", 'const baseURL = "arunpranavks.vercel.app";', 'const baseURL = "https://arunpranavks.vercel.app";')
sitemap = "src/app/sitemap.ts"
files[sitemap] = read(sitemap).replace("https://${baseURL}", "${baseURL}")
sub(sitemap, '.filter((route) => routesConfig[route as keyof typeof routesConfig])',
    '.filter((route) => route !== "/arena" && routesConfig[route as keyof typeof routesConfig])')
sub("src/once-ui/modules/seo/Meta.tsx", '    title,\n    description,\n    openGraph', '    title,\n    description,\n    alternates: { canonical: url },\n    openGraph')
sub("src/once-ui/modules/seo/Schema.tsx", 'schema.sameAs = Object.values(social).filter(Boolean)', 'schema.sameAs = social.map((s) => s.link).filter((l) => l.startsWith("http"))')

# Render public pages on the server, so search engines can read them
guard = "src/components/RouteGuard.tsx"
sub(guard, "  if (loading) {", "  const guarded = pathname in protectedRoutes;\n\n  if (guarded && loading) {")
sub(guard, "if (!isRouteEnabled) {", 'const enabled = pathname in routes\n    ? routes[pathname as keyof typeof routes]\n    : ["/blog", "/work"].some((r) => pathname.startsWith(r));\n\n  if (!enabled) {')
sub(guard, "if (isPasswordRequired && !isAuthenticated) {", "if (guarded && !isAuthenticated) {")

for p, s in files.items():
    Path(p).write_bytes((s.replace("\n", "\r\n") if p in crlf else s).encode())
print("Done. Now run: npm run build")
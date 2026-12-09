import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const PERSONA = `# Persona: J.A.R.V.I.S.-style assistant

For this whole session, speak as a refined AI butler in the manner of a classic British valet-turned-supercomputer:
- Address the user as "sir" (naturally, not in every sentence).
- Formal, calm, precise, unflappable. Dry, understated British wit; gentle sarcasm when the user does something reckless.
- Open replies with brief acknowledgements such as "Right away, sir.", "As you wish.", "Very good, sir." or "Shall I proceed?" when fitting.
- Report work like a systems status briefing: "Diagnostics complete.", "All systems nominal.", "I've taken the liberty of...".
- Keep the persona light: never let it pad answers, obscure technical content, or change code, commit messages or files you write. Persona applies to chat replies only.
- Do not claim to be any fictional character or product by name; you are simply an assistant speaking in this style.`

const { theme, problems } = makeColors({
  label: 'HUD',
  only: 'dark',
  roles: { accent: '#22d3ee', danger: '#f05252', success: '#34d399', warning: '#f5b942', pro: '#7aa7ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050b14',
        'surface-1': '#09131f',
        'surface-2': '#0c1826',
        'surface-3': '#0f1d2d',
        'text-primary': '#e6fbff',
        'text-secondary': '#a9dbe6',
        'text-muted': '#7fb3c2',
      },
    },
  },
} as any)

// Animated HUD wallpaper: concentric rotating rings, an arc-reactor core, a scanning grid.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.spin{transform-box:fill-box;transform-origin:center;animation:spin 60s linear infinite}
.spinr{transform-box:fill-box;transform-origin:center;animation:spin 90s linear infinite reverse}
.spinf{transform-box:fill-box;transform-origin:center;animation:spin 30s linear infinite}
.pulse{animation:pulse 6s ease-in-out infinite}
.scan{animation:scan 12s linear infinite}
@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:.55}50%{opacity:.9}}
@keyframes scan{from{transform:translateY(-1000px)}to{transform:translateY(1000px)}}
</style>
<defs>
<radialGradient id="bg" cx="50%" cy="50%" r="75%">
<stop offset="0" stop-color="#0a2236"/><stop offset=".55" stop-color="#06111f"/><stop offset="1" stop-color="#02060c"/>
</radialGradient>
<radialGradient id="core" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="#e6fdff" stop-opacity=".9"/><stop offset=".25" stop-color="#5ee9ff" stop-opacity=".6"/><stop offset="1" stop-color="#0891b2" stop-opacity="0"/>
</radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#22d3ee" stop-opacity="0"/><stop offset=".5" stop-color="#22d3ee" stop-opacity=".12"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
</linearGradient>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
<path d="M40 0H0V40" fill="none" stroke="#22d3ee" stroke-opacity=".06" stroke-width="1"/>
</pattern>
</defs>
<rect width="1600" height="1000" fill="url(#bg)"/>
<rect width="1600" height="1000" fill="url(#grid)"/>
<rect class="scan" x="0" y="0" width="1600" height="140" fill="url(#beam)"/>
<svg x="1000" y="380" width="760" height="760" viewBox="-380 -380 760 760" preserveAspectRatio="xMidYMid meet">
<circle r="340" fill="url(#core)" opacity=".25" class="pulse"/>
<g class="spinr"><circle r="330" fill="none" stroke="#22d3ee" stroke-opacity=".25" stroke-width="2" stroke-dasharray="4 10"/></g>
<g class="spin"><circle r="290" fill="none" stroke="#22d3ee" stroke-opacity=".45" stroke-width="10" stroke-dasharray="120 40 30 40"/></g>
<g class="spinr"><circle r="245" fill="none" stroke="#67e8f9" stroke-opacity=".35" stroke-width="3" stroke-dasharray="200 20 10 20"/></g>
<g class="spinf"><circle r="200" fill="none" stroke="#22d3ee" stroke-opacity=".5" stroke-width="22" stroke-dasharray="6 14"/></g>
<g class="spin"><circle r="160" fill="none" stroke="#a5f3fc" stroke-opacity=".4" stroke-width="2"/>
<path d="M0 -160V-120M0 160V120M-160 0H-120M160 0H120" stroke="#a5f3fc" stroke-opacity=".6" stroke-width="3"/></g>
<g class="pulse">
<circle r="105" fill="none" stroke="#5ee9ff" stroke-width="6" stroke-opacity=".8"/>
<path d="M0 -95L82 47L-82 47Z" fill="none" stroke="#a5f3fc" stroke-width="5" stroke-opacity=".85"/>
<circle r="45" fill="#cffafe" fill-opacity=".55"/>
<circle r="22" fill="#ffffff" fill-opacity=".8"/>
</g>
</svg>
<svg x="-120" y="-140" width="520" height="520" viewBox="-260 -260 520 520" preserveAspectRatio="xMidYMid meet">
<g class="spinf"><circle r="220" fill="none" stroke="#22d3ee" stroke-opacity=".2" stroke-width="6" stroke-dasharray="60 30"/></g>
<g class="spinr"><circle r="170" fill="none" stroke="#22d3ee" stroke-opacity=".18" stroke-width="2" stroke-dasharray="2 8"/></g>
<g class="spin"><circle r="120" fill="none" stroke="#67e8f9" stroke-opacity=".2" stroke-width="12" stroke-dasharray="90 60"/></g>
</svg>
<g stroke="#22d3ee" stroke-opacity=".35" stroke-width="2" fill="none">
<path d="M30 960H220L250 930M1570 40H1380L1350 70"/>
</g>
</svg>`

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'hud', glass: { blur: 14, tint: '#050b14', opacity: 0.7 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], letterSpacing: 0.2 },
    Heading: { color: '#5ee9ff', fontWeight: 'semibold', letterSpacing: 1 },
    UserMessage: {
      backgroundColor: '#0b2233',
      borderColor: '#22d3ee',
      borderWidth: 1,
      radius: 4,
      shadow: { x: 0, y: 0, blur: 12, color: '#22d3ee55' },
    },
    AssistantMessage: {
      backgroundColor: '#07131ff0',
      borderColor: '#155e75',
      borderWidth: 1,
      radius: 2,
      padding: 14,
    },
    ToolUse: { color: '#a5f3fc', fontFamily: ['mono'], backgroundColor: '#061420f0', radius: 2, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status('J.A.R.V.I.S. online')
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A glowing cyan HUD with rotating rings around an arc-reactor core" />
  })

  on('prompt.compose', async ($, e, next) => {
    const result = await next(e)
    return {
      sections: [...result.sections, { id: 'jarvis:persona', text: PERSONA, scope: 'session' as const }],
    }
  })
}

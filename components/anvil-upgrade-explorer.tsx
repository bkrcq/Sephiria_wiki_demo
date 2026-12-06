'use client'

import { useMemo, useState } from 'react'

type BranchKey = 'greatsword' | 'crossbow'

type Tier2Path = {
  id: string
  baseTree: string
  tier2: string
  tag: string
  tier2Summary: string
  tier3Options: { name: string; note: string; badge: 'Official Patch Note' | '1.0 Community Record' }[]
  evidenceNote: string
}

const GREATSWORD_PATHS: Tier2Path[] = [
  {
    id: 'gs-bone-gearblade',
    baseTree: 'Steel Greatsword',
    tier2: 'Bone Gearblade',
    tag: 'Whirlwind / Special',
    tier2Summary: 'Converts Special Attack (Whirlwind) into Reassemble mode for extended-reach swings at an MP cost.',
    tier3Options: [
      {
        name: 'Bloodletting Gearblade',
        note: 'Added in update 1.0.31 (Sep 2026): replaces Special Attack "Reassemble" with "Bloodletting."',
        badge: 'Official Patch Note',
      },
      {
        name: 'Creaking Spine',
        note: 'Community-mapped Tier III branch expanding Reassemble reach and attack-speed scaling (exact roll values unconfirmed in patch notes).',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Bloodletting Gearblade is explicitly named in TEAM HORAY Steam update 1.0.31.',
  },
  {
    id: 'gs-crimson-thorn',
    baseTree: 'Steel Greatsword',
    tier2: 'Crimson Thorn',
    tag: 'Wound',
    tier2Summary: 'Shifts Greatsword swings into a Wound status-application route for sustained boss bleed pressure.',
    tier3Options: [
      {
        name: 'Black Iron Halberd',
        note: 'Named in official patch 0.7.32 (outer-edge Whirlwind focus; earlier HP recovery tuning documented in patch history).',
        badge: 'Official Patch Note',
      },
      {
        name: 'Crimson Vortex',
        note: 'Multi-hit Normal/Dash combo conversion for faster Wound stacking (exact per-hit multipliers unconfirmed officially).',
        badge: '1.0 Community Record',
      },
      {
        name: 'The Inquisitor',
        note: 'Dedicated Wound-amplification Tier III evolution reported in 1.0 Anvil trees.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Black Iron Halberd is confirmed in official Steam patch 0.7.32; sibling Tier III nodes come from 1.0 run logs.',
  },
  {
    id: 'gs-hypersensitivity',
    baseTree: 'Steel Greatsword',
    tier2: 'Hypersensitivity',
    tag: 'Whirlwind / Special',
    tier2Summary: 'Accelerates Whirlwind charge tempo for spin-focused room clearing.',
    tier3Options: [
      {
        name: 'Loving Gaze',
        note: 'Reduces Whirlwind activation cost for higher spin uptime (community-recorded 1.0 Anvil node).',
        badge: '1.0 Community Record',
      },
      {
        name: 'Negligence',
        note: 'Trades slower animation cadence for instant Whirlwind readiness.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Black Iron Halberd',
        note: 'Shared outer-edge Whirlwind Tier III endpoint also reachable from Whirlwind routes.',
        badge: 'Official Patch Note',
      },
    ],
    evidenceNote: 'Verify Whirlwind MP/stamina interactions on your current patch after selecting.',
  },
  {
    id: 'gs-frostbound',
    baseTree: 'Steel Greatsword',
    tier2: 'Frostbound Greatsword',
    tag: 'Cold / Frostbite',
    tier2Summary: 'Couples heavy melee hits with Cold scaling and crowd-control slow/freeze setups.',
    tier3Options: [
      {
        name: 'Eternal Frost Greatsword',
        note: 'Expands Cold AoE reach and Cold scaling bonus on heavy swings.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Icicle Sword',
        note: 'Adds Frostbite proc focus for Cold artifact/tablet inventories.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Greatsword of Blessing',
        note: 'Defensive/charge hybrid Cold Tier III evolution.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Pair with Cold tablets/artifacts in the inventory grid; exact proc percentages remain unconfirmed in official notes.',
  },
  {
    id: 'gs-lightning',
    baseTree: 'Steel Greatsword',
    tier2: 'Lightning Greatsword "E2G"',
    tag: 'Lightning',
    tier2Summary: 'Converts direct heavy slashes to scale with Lightning stats and Electromancer Miracle setups.',
    tier3Options: [
      {
        name: 'Lightning Greatsword "S3G"',
        note: 'Focuses on Shock status application on direct melee hits.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Lightning Greatsword "E3G"',
        note: 'Builds Storm Cloud stacks across repeated attack cycles.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Synergizes with the Electromancer Miracle added in Sephiria 1.0 (Jul 31, 2026).',
  },
  {
    id: 'gs-troubling-delight',
    baseTree: 'Steel Greatsword',
    tier2: 'Troubling Delight',
    tag: 'Laser',
    tier2Summary: 'Replaces standard steel cleaves with beam/laser attacks for mid-range line clearing.',
    tier3Options: [
      {
        name: 'Pristine Form',
        note: 'Enlarges laser beam width and direct beam damage.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Legacy of the Illusionist',
        note: 'Cooldown-speed oriented Tier III laser variant.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Lazarion',
        note: 'Transforms Whirlwind into Amethyst Conjuration.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Community-recorded 1.0 Anvil path; confirm interaction with melee-only artifacts in Training Grounds.',
  },
  {
    id: 'gs-emberforged',
    baseTree: 'The Emberforged (2nd Tree)',
    tier2: 'Minimalism / Emberforged Core',
    tag: 'Whirlwind / Special',
    tier2Summary: 'Alternate Greatsword base tree featuring reworked spacing/fire evolutions.',
    tier3Options: [
      {
        name: 'The Second',
        note: 'Named alongside Minimalism in patch 0.9.6 when both were temporarily pulled for effect reworks before returning.',
        badge: 'Official Patch Note',
      },
      {
        name: 'Solis Cineris / Red Snake Crush',
        note: '1.0 fire-aligned Emberforged evolutions reported in community weapon explorers.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Minimalism and The Second are explicitly documented in TEAM HORAY patch 0.9.6.',
  },
]

const CROSSBOW_PATHS: Tier2Path[] = [
  {
    id: 'cb-reload-device',
    baseTree: 'Colossal Crossbow',
    tier2: 'Reload Device',
    tag: 'Reload / Speed',
    tier2Summary: 'Addresses the Crossbow branch’s core reload bottleneck (10-bolt magazine cycle) for smoother sustained DPS.',
    tier3Options: [
      {
        name: 'Acceleration Core',
        note: 'High-tempo reload and fire-rate Tier III upgrade (Tier 2/3 crossbows added in update 0.10.0, Dec 2025).',
        badge: '1.0 Community Record',
      },
      {
        name: 'Crossbow: Twin',
        note: 'Dual-bolt volley evolution trading per-shot precision for multi-bolt volume.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Bounty Hunter',
        note: 'Single-target/pick-off Tier III evolution off the Reload Device branch.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Official patch notes confirm Crossbow reload mechanics (0.7.35) and Tier 2/3 crossbow additions (0.10.0).',
  },
  {
    id: 'cb-special-bolts',
    baseTree: 'Colossal Crossbow',
    tier2: 'Enhanced Special Bolts',
    tag: 'Whirlwind / Special',
    tier2Summary: 'Scales the Crossbow Special Attack (Power Arrow — piercing MP shot that does not spend magazine bolts).',
    tier3Options: [
      {
        name: 'Rapid-Fire Device',
        note: 'Chains faster Special Attack follow-ups for MP-regen builds.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Equipped with Guidance Module',
        note: 'Adds tracking/homing consistency against mobile bosses.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Fire Mine / Mini Cannon / Solis Iubar',
        note: 'Specialized elemental or heavy ordnance Tier III endpoints off Special Attack upgrades (0.10.15 added a Special Attack crossbow upgrade).',
        badge: 'Official Patch Note',
      },
    ],
    evidenceNote: 'Update 0.10.15 (Feb 2026) explicitly documents a dedicated Crossbow Special Attack upgrade.',
  },
  {
    id: 'cb-scattershot',
    baseTree: 'Colossal Crossbow',
    tier2: 'Scattershot Shooter',
    tag: 'Mines / Explosive',
    tier2Summary: 'Turns ranged single-bolt spacing into cone/explosive area control pairing well with Dash proximity mines.',
    tier3Options: [
      {
        name: 'Gunpowder Synthesis',
        note: 'Amplifies blast/powder synergy across wide packs.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Explosive Device',
        note: 'AoE detonation Tier III branch for dense multi-wave rooms.',
        badge: '1.0 Community Record',
      },
      {
        name: 'The Barnacle',
        note: 'Named Tier III unique evolution off Scattershot Shooter.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Official notes confirm mine upgrades alongside fire-rate and ammo mechanics for Crossbow.',
  },
  {
    id: 'cb-lightning-mark',
    baseTree: 'Colossal Crossbow',
    tier2: 'Unstable Lightning Mark',
    tag: 'Lightning',
    tier2Summary: 'Applies conductive marks on ranged hits for Lightning/Shock proc chains.',
    tier3Options: [
      {
        name: 'Mark Stabilization',
        note: 'Improves mark reliability on single-target boss fights.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Cloud Gatherer',
        note: 'AoE storm-cloud trigger route for Electromancer Miracle runs.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Minigun',
        note: 'Extreme fire-rate Tier III conversion for on-hit proc builds.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Update 0.10.15 (Feb 2026) added a debuff-related upgrade to the Crossbow branch.',
  },
  {
    id: 'cb-frost-veil',
    baseTree: 'Colossal Crossbow',
    tier2: 'Frost Veil',
    tag: 'Cold / Frostbite',
    tier2Summary: 'Safe kiting branch layering Cold slow/freeze safety onto ranged bolts and Dash retreats.',
    tier3Options: [
      {
        name: 'Rapid Freeze Crystal',
        note: 'Faster crowd-control freeze buildup for solo kiting.',
        badge: '1.0 Community Record',
      },
      {
        name: 'Expansion Device / Kagumede',
        note: 'Zone-control Cold Tier III endpoints recorded in 1.0 Anvil explorers.',
        badge: '1.0 Community Record',
      },
    ],
    evidenceNote: 'Strongest defensive synergy when run bottlenecks are fast gap-closing elites; exact freeze thresholds remain unconfirmed.',
  },
]

export function AnvilUpgradeExplorer({ defaultBranch = 'greatsword' }: { defaultBranch?: BranchKey }) {
  const [branch, setBranch] = useState<BranchKey>(defaultBranch)
  const [tagFilter, setTagFilter] = useState<string>('All')
  const [selectedT2, setSelectedT2] = useState<string>(defaultBranch === 'greatsword' ? GREATSWORD_PATHS[0].id : CROSSBOW_PATHS[0].id)
  const [selectedT3, setSelectedT3] = useState<string>('')
  const [copied, setCopied] = useState(false)

  const dataset = branch === 'greatsword' ? GREATSWORD_PATHS : CROSSBOW_PATHS
  const tags = useMemo(() => ['All', ...Array.from(new Set(dataset.map((d) => d.tag)))], [dataset])
  const filtered = useMemo(
    () => (tagFilter === 'All' ? dataset : dataset.filter((d) => d.tag === tagFilter)),
    [dataset, tagFilter]
  )

  const activePath = filtered.find((d) => d.id === selectedT2) || filtered[0] || dataset[0]
  const chosenT3 = selectedT3 && activePath.tier3Options.some((o) => o.name === selectedT3)
    ? selectedT3
    : activePath.tier3Options[0]?.name || ''

  const runSummary = `[Sephiria 1.0 Anvil Plan] Branch: ${activePath.baseTree} -> Tier II: ${activePath.tier2} -> Tier III: ${chosenT3} (${activePath.tag})`

  function switchBranch(next: BranchKey) {
    setBranch(next)
    setTagFilter('All')
    const first = next === 'greatsword' ? GREATSWORD_PATHS[0] : CROSSBOW_PATHS[0]
    setSelectedT2(first.id)
    setSelectedT3(first.tier3Options[0]?.name || '')
    setCopied(false)
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(runSummary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      aria-label="Interactive Anvil Upgrade Path Explorer"
      style={{
        margin: '32px 0',
        padding: '24px',
        background: 'linear-gradient(145deg, hsl(216 28% 15% / .92), hsl(218 34% 9% / .95))',
        border: '1px solid hsl(42 78% 68% / .32)',
        borderRadius: '6px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div>
          <div style={{ color: 'var(--gold)', fontSize: '11px', fontWeight: 700, letterSpacing: '.24em', textTransform: 'uppercase' }}>
            Interactive Anvil Planner · Tier I → II → III
          </div>
          <h3 style={{ margin: '6px 0 0', font: '700 22px/1.2 var(--serif)', color: 'var(--ink)' }}>
            {branch === 'greatsword' ? 'Greatsword Anvil Upgrade Explorer' : 'Crossbow Anvil Upgrade Explorer'}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={() => switchBranch('greatsword')}
            style={{
              padding: '8px 14px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              borderRadius: '3px',
              border: branch === 'greatsword' ? '1px solid var(--nav)' : '1px solid var(--line)',
              background: branch === 'greatsword' ? 'var(--nav)' : 'transparent',
              color: branch === 'greatsword' ? '#071a1d' : 'var(--muted)',
            }}
          >
            Greatsword (2 Trees)
          </button>
          <button
            type="button"
            onClick={() => switchBranch('crossbow')}
            style={{
              padding: '8px 14px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
              borderRadius: '3px',
              border: branch === 'crossbow' ? '1px solid var(--nav)' : '1px solid var(--line)',
              background: branch === 'crossbow' ? 'var(--nav)' : 'transparent',
              color: branch === 'crossbow' ? '#071a1d' : 'var(--muted)',
            }}
          >
            Crossbow (Colossal)
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setTagFilter(tag)
              const nextList = tag === 'All' ? dataset : dataset.filter((d) => d.tag === tag)
              if (nextList[0]) {
                setSelectedT2(nextList[0].id)
                setSelectedT3(nextList[0].tier3Options[0]?.name || '')
              }
            }}
            style={{
              padding: '5px 11px',
              fontSize: '11px',
              letterSpacing: '.06em',
              cursor: 'pointer',
              borderRadius: '999px',
              border: tagFilter === tag ? '1px solid var(--gold)' : '1px solid var(--line)',
              background: tagFilter === tag ? 'hsl(42 78% 68% / .16)' : 'hsl(218 34% 8% / .6)',
              color: tagFilter === tag ? 'var(--gold)' : 'var(--muted)',
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
        <div style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
          <div style={{ fontSize: '11px', color: 'var(--muted-2)', textTransform: 'uppercase', letterSpacing: '.12em' }}>
            1. Select Tier II Anvil Branch
          </div>
          {filtered.map((item) => {
            const isSel = item.id === activePath.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedT2(item.id)
                  setSelectedT3(item.tier3Options[0]?.name || '')
                }}
                style={{
                  textAlign: 'left',
                  padding: '12px 14px',
                  cursor: 'pointer',
                  background: isSel ? 'hsl(174 68% 48% / .13)' : 'hsl(218 34% 7% / .55)',
                  border: isSel ? '1px solid var(--nav)' : '1px solid var(--line)',
                  borderRadius: '4px',
                  color: 'var(--ink)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: '14px', color: isSel ? 'var(--nav-light)' : 'var(--ink)' }}>{item.tier2}</strong>
                  <span style={{ fontSize: '11px', color: 'var(--gold)' }}>{item.tag}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--muted-2)', marginTop: '4px' }}>Base: {item.baseTree}</div>
              </button>
            )
          })}
        </div>

        <div style={{ padding: '16px', background: 'hsl(218 34% 7% / .6)', border: '1px solid var(--line)', borderRadius: '4px' }}>
          <div style={{ fontSize: '11px', color: 'var(--muted-2)', textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: '8px' }}>
            2. Inspect Tier III Evolutions & Evidence
          </div>
          <p style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.6, color: 'var(--muted)' }}>
            {activePath.tier2Summary}
          </p>
          <div style={{ display: 'grid', gap: '10px' }}>
            {activePath.tier3Options.map((opt) => {
              const activeOpt = opt.name === chosenT3
              return (
                <div
                  key={opt.name}
                  onClick={() => setSelectedT3(opt.name)}
                  style={{
                    padding: '11px 12px',
                    cursor: 'pointer',
                    border: activeOpt ? '1px solid var(--gold)' : '1px solid var(--line)',
                    background: activeOpt ? 'hsl(42 78% 68% / .09)' : 'hsl(216 28% 13% / .5)',
                    borderRadius: '4px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <strong style={{ fontSize: '14px', color: 'var(--ink)' }}>→ {opt.name}</strong>
                    <span
                      style={{
                        fontSize: '10px',
                        padding: '2px 7px',
                        borderRadius: '999px',
                        background: opt.badge === 'Official Patch Note' ? 'hsl(174 68% 48% / .2)' : 'hsl(30 92% 58% / .18)',
                        color: opt.badge === 'Official Patch Note' ? 'var(--nav-light)' : 'var(--gold)',
                      }}
                    >
                      {opt.badge}
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '6px', lineHeight: 1.55 }}>{opt.note}</div>
                </div>
              )
            })}
          </div>
          <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'var(--muted-2)', lineHeight: 1.5 }}>
            Source status: {activePath.evidenceNote}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: '16px',
          padding: '12px 14px',
          background: 'hsl(218 34% 6% / .8)',
          border: '1px solid var(--line)',
          borderRadius: '4px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <code style={{ fontSize: '12px', color: 'var(--gold)', wordBreak: 'break-word' }}>{runSummary}</code>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            padding: '7px 14px',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            borderRadius: '3px',
            border: '1px solid var(--gold)',
            background: copied ? 'var(--nav)' : 'transparent',
            color: copied ? '#071a1d' : 'var(--gold)',
          }}
        >
          {copied ? 'Copied Run Plan' : 'Copy Anvil Plan'}
        </button>
      </div>
    </section>
  )
}

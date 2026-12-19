'use client'

import { useState } from 'react'
import Link from 'next/link'

const plans = [
  ['Chapter progress', 'Reach the selected chapter without changing your weapon branch.'],
  ['Boss practice', 'Reach the same boss and survive the phase you are learning.'],
  ['Co-op', 'Finish the target room together. Record who covered recovery.'],
  ['Learning', 'Repeat the same activation and describe what caused it.'],
]

export function RunPlanner({ party = false }: { party?: boolean }) {
  const [plan, setPlan] = useState(party ? 2 : 0)
  const [notes, setNotes] = useState(['', '', ''])
  const [passed, setPassed] = useState([false, false, false])
  const [setup, setSetup] = useState('')
  const [message, setMessage] = useState('')
  const total = passed.filter(Boolean).length

  async function copy() {
    const summary = [
      'Sephiria / ' + plans[plan][0], setup, plans[plan][1],
      ...notes.map((note, i) => (i + 1) + '. ' + (passed[i] ? 'Goal met' : 'Open') + ' — ' + note),
    ].join('\n')
    try {
      await navigator.clipboard.writeText(summary)
      setMessage('Copied to clipboard.')
    } catch {
      setMessage('Clipboard unavailable. Select and copy the notes below.')
      const area = document.querySelector<HTMLTextAreaElement>('#trial-copy')
      if (area) { area.hidden = false; area.value = summary; area.select() }
    }
  }
  return (
    <section className="trial" id="run-planner" aria-labelledby="trial-title">
      <h2 id="trial-title">{party ? 'Plan three co-op runs' : 'Test a Grimoire build in three runs'}</h2>
      <p>Set one goal for all three attempts. Keep the difficulty and party size fixed. Note the patch, your weapon and any changes in drops.</p>
      <label>Run goal
        <select value={plan} onChange={event => { setPlan(Number(event.target.value)); setPassed([false,false,false]); setMessage('') }}>
          {plans.map(([goal], i) => <option key={goal} value={i}>{goal}</option>)}
        </select>
      </label>
      <p>{plans[plan][1]}</p>
      <label>{party ? 'Team and roles' : 'Build and patch'}
        <input type="text" placeholder={party ? 'Player A handles recovery, B calls targets…' : 'Weapon, difficulty, version…'} value={setup} onChange={e => setSetup(e.target.value)} />
      </label>
      {notes.map((note, index) => (
        <div className="trial-row" key={index}>
          <label>Run {index + 1}
            <input type="text" value={note} placeholder="Outcome, key drop or missed timing" onChange={e => setNotes(notes.map((v, i) => i === index ? e.target.value : v))} />
          </label>
          <label><input type="checkbox" checked={passed[index]} onChange={e => setPassed(passed.map((v, i) => i === index ? e.target.checked : v))} /> Goal met</label>
        </div>
      ))}
      <p role="status">{total} of 3 goals met. {total === 3 ? 'Repeat on a different seed before drawing a conclusion.' : 'Log the first point of failure before your next change.'}</p>
      <button type="button" onClick={copy}>Copy run notes</button>
      <span role="status"> {message}</span>
      <textarea aria-label="Run notes" hidden readOnly id="trial-copy" />
      <p>Copy before leaving. Notes stay in this tab until you navigate away. {party ? <Link href="/weapons/grimoire">Grimoire build guide</Link> : <Link href="/coop">Co-op roles and limits</Link>}</p>
      <details lang="zh-CN"><summary>中文说明 · 三局对照记录</summary><p>先选通关、首领、联机或练习目标。保持难度和人数不变，写下版本、装备与分工。每局只调整一个因素，记录首次失误及关键掉落。完成目标后勾选，离开页面前复制记录。</p></details>
    </section>
  )
}

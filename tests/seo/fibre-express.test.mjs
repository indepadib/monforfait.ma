import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
const page=readFileSync('app/eligibilite/EligibilityContent.tsx','utf8')
const wizard=readFileSync('components/EligibilityChecker.tsx','utf8')
test('fibre express requiert une action explicite et conserve le chemin générique',()=>{
  assert.match(page,/useState\(false\)/)
  assert.ok(page.indexOf('setQuickFibre(true)')<page.indexOf('href="tel:124"'))
  assert.match(page,/onClick=\{\(\) => setQuickFibre\(false\)\}/)
  assert.match(wizard,/quickFibre \? 'LOCATION' : 'NEED'/)
  assert.match(wizard,/quickFibre \? 'Fibre Optique' : ''/)
  assert.match(page,/window.location.hash === '#demande-fibre'/)
  assert.match(wizard,/const \[reasonCode, setReasonCode\] = useState\(''\)/)
  assert.match(wizard,/Votre raison \(facultatif\)/)
  assert.match(wizard,/onClick=\{\(\) => setStep\('REASON'\)\}/)
})
test('la mesure ne contient pas de données personnelles et la confirmation suit le stockage réussi',()=>{
  const telemetry=wizard.slice(wizard.indexOf('function trackFunnel'),wizard.indexOf('export function EligibilityChecker'))
  assert.match(telemetry,/trackEvent\('eligibility_' \+ stage, \{ entry: quickFibre \? 'fibre_express' : 'guided' \}\)/)
  assert.match(wizard,/consent_to_share:consentShare,consent_voice:consentVoice/)
  assert.ok(wizard.indexOf("trackFunnel(duplicate ? 'duplicate' : 'submitted'")>wizard.indexOf('await captureLead'))
  assert.match(wizard,/trackFunnel\('submit_error', quickFibre\)/)
})

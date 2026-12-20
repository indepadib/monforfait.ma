import test from 'node:test'
import assert from 'node:assert/strict'
import {acquisitionLabel,landingGroup,sessionAcquisition} from '../../lib/lead-acquisition.ts'
import {qualificationLabel} from '../../lib/lead-qualification.ts'
const request={city:'Casablanca',consent_to_share:true,consent_at:'2026-12-20',needs_details:{need:'Fibre',installation_timing:'asap'}}
test('a declared deadline prioritises verification without confirming the lead',()=>{
 assert.equal(qualificationLabel(request),'Prioritaire · à confirmer')
 assert.equal(qualificationLabel({...request,city:null}),'Infos manquantes')
 assert.equal(qualificationLabel({...request,sales_status:'qualified'}),'Revu par l’équipe')
 assert.equal(qualificationLabel({...request,sales_status:'qualified',consent_to_share:false}),'Partage interdit')
 assert.equal(qualificationLabel({...request,sales_status:'invalid'}),'Dossier invalide')
})
test('no browser or no known acquisition means no attribution claim',()=>{
 assert.deepEqual(sessionAcquisition(),{lead_source:'not_measured',landing_group:'non_mesure'})
 assert.equal(landingGroup('/blog/possiblement-prive'),'guide')
 assert.equal(acquisitionLabel('not-a-known-value'),'Non mesuré')
})

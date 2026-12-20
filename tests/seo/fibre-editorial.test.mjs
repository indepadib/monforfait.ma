import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { REVIEWED_TELECOM_GUIDES } from '../../lib/reviewed-telecom-guides.ts'
const read = path => readFileSync(path,'utf8')
const slugs = ['eligibilite-fibre-orange-maroc','installer-fibre-immeuble-ancien']
test('les deux guides sont uniques et relient les sources officielles au parcours fibre',()=>{
  for(const slug of slugs) {
    const guides=REVIEWED_TELECOM_GUIDES.filter(item=>item.slug===slug)
    assert.equal(guides.length,1)
    assert.match(guides[0].content,/https:\/\/www\.orange\.ma\//)
    assert.match(guides[0].content,/href="\/eligibilite#demande-fibre"/)
    assert.match(guides[0].content,/href="\/fibre-optique-maroc#cout-fibre"/)
    assert.ok(guides[0].excerpt.length<170)
  }
  assert.match(read('app/sitemap.ts'),/REVIEWED_TELECOM_GUIDES\.map/)
  assert.match(read('app/blog/[slug]/page.tsx'),/canonical: `\/blog\/\$\{resolvedParams.slug\}`/)
  assert.match(read('app/operateurs/[slug]/page.tsx'),/href="\/blog\/eligibilite-fibre-orange-maroc"/)
})
test('le partage utilise une URL canonique et ne déclenche aucune publication automatique',()=>{
  const source=read('components/ShareArticle.tsx')
  assert.match(source,/new URL\('\/blog\/' \+ encodeURIComponent\(slug\), 'https:\/\/monforfait\.ma'\)/)
  assert.match(source,/onClick=\{share\}/)
  assert.match(source,/navigator\.clipboard\.writeText\(url\)/)
  assert.match(source,/name === 'AbortError'/)
  assert.doesNotMatch(source,/fetch\(/)
})

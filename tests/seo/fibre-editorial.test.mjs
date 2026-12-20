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

test('le guide migration IAM réutilise son URL historique et ouvre le formulaire fibre',()=>{
 const slug='migration-adsl-fibre-iam'
 const guides=REVIEWED_TELECOM_GUIDES.filter(guide=>guide.slug===slug)
 assert.equal(guides.length,1)
 assert.equal(guides[0].date,'2026-03-01')
 assert.match(guides[0].content,/www\.iam\.ma\/fibre-optique/)
 assert.match(guides[0].content,/href="\/eligibilite#demande-fibre"/)
 assert.match(read('app/blog/[slug]/page.tsx'),/fibreGuide = \[.*'migration-adsl-fibre-iam'/)
 assert.match(read('app/eligibilite/EligibilityContent.tsx'),/href="\/blog\/migration-adsl-fibre-iam"/)
})

test('le guide débit conserve le slug, relie outil réel et diagnostic sans forcer le formulaire',()=>{
 const guide=REVIEWED_TELECOM_GUIDES.find(x=>x.slug==='test-debit-internet-maroc-outils')
 assert.equal(guide.date,'2026-03-03')
 assert.match(guide.content,/href="\/speedtest"/)
 assert.match(guide.content,/href="\/eligibilite#demande-fibre"/)
 assert.match(read('app/speedtest/SpeedTestClient.tsx'),/https:\/\/speed.cloudflare.com\//)
 assert.match(read('app/speedtest/SpeedTestClient.tsx'),/href="\/blog\/test-debit-internet-maroc-outils"/)
 assert.doesNotMatch(read('app/speedtest/page.tsx'),/Speedtest AI/)
})

test('le guide gaming conserve son URL et distingue ping de jeu et mesure Cloudflare',()=>{
 const slug='fibre-gaming-maroc-optimisation'
 const guides=REVIEWED_TELECOM_GUIDES.filter(guide=>guide.slug===slug)
 assert.equal(guides.length,1)
 const [guide]=guides
 assert.equal(guide.date,'2026-03-21')
 assert.match(guide.content,/statistiques réseau affichées dans le jeu/)
 assert.match(guide.content,/\/fibre-optique-maroc#cout-fibre/)
 assert.doesNotMatch(guide.content,/30\s*ms|DNS/i)
 assert.match(REVIEWED_TELECOM_GUIDES.find(x=>x.slug==='test-debit-internet-maroc-outils').content,new RegExp(slug))
})

test('le guide inwi sépare le nouveau raccordement de la migration officielle',()=>{
 const slug='eligibilite-fibre-inwi-maroc'
 const [guide]=REVIEWED_TELECOM_GUIDES.filter(x=>x.slug===slug)
 assert.ok(guide.excerpt.length<170)
 assert.match(guide.content,/https:\/\/inwi\.ma\/fr\/particuliers\/migration\/eligibilite-fibre/)
 assert.match(guide.content,/frais remboursables/)
 assert.match(guide.content,/\/eligibilite#demande-fibre/)
 for(const file of ['app/eligibilite/EligibilityContent.tsx','app/operateurs/[slug]/page.tsx'])
  assert.ok(read(file).includes('/blog/'+slug))
})

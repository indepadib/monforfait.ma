import type { BlogPost } from './blog-data'

const reviewedOn = '2026-12-13'
const author = { name: 'Rédaction MonForfait', role: '', avatar: '/icon.png' }
const coverImage = 'https://images.unsplash.com/photo-1510511459019-5dee995ad35c?auto=format&fit=crop&q=80'

export const REVIEWED_TELECOM_GUIDES: BlogPost[] = [
    {
        slug: 'comparatif-forfait-99dh-maroc',
        title: 'Forfait mobile à 99 DH au Maroc : data et appels comparés',
        excerpt: 'À 99 DH par mois, comparez les Go et les heures annoncés par Orange, inwi et Maroc Telecom avant de choisir.',
        date: '2026-03-12', reviewedOn, author, coverImage, category: 'Comparatif', tags: ['Mobile', '99 DH', 'Maroc'],
        content: `
<p>À 99 DH par mois, Orange et inwi affichent chacun une variante à <strong>30 Go + 1 h</strong>. Pour les appels, Orange propose aussi <strong>12 Go + 12 h nationales</strong> et Maroc Telecom affiche <strong>13 Go + 4 h</strong> sur une fiche Liberté. Ce sont des exemples vérifiés sur les pages officielles le 13 décembre 2026, pas un classement de toutes les offres du marché.</p>
<h2>Ce que vous obtenez à 99 DH par mois</h2>
<div class="overflow-x-auto"><table class="w-full min-w-[25rem] text-left"><caption>Volumes annoncés, hors bonus</caption>
<thead><tr><th scope="col">Offre</th><th scope="col">Data</th><th scope="col">Appels</th><th scope="col">Source officielle</th></tr></thead>
<tbody>
<tr><th scope="row">Orange YO</th><td>30 Go</td><td>1 h</td><td><a href="https://boutique.orange.ma/produit/forfait-yo-30go-1h-99dh">Fiche YO 30 Go</a></td></tr>
<tr><th scope="row">Orange YO</th><td>12 Go</td><td>12 h nationales</td><td><a href="https://boutique.orange.ma/produit/forfait-yo-99-dh">Fiche YO 12 Go</a></td></tr>
<tr><th scope="row">inwi Max Internet</th><td>30 Go</td><td>1 h nationale</td><td><a href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">Catalogue inwi</a></td></tr>
<tr><th scope="row">inwi Max Internet</th><td>18 Go</td><td>5 h nationales</td><td><a href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">Catalogue inwi</a></td></tr>
<tr><th scope="row">inwi offre annoncée « 25 Go »</th><td>24 Go au Maroc</td><td>1 h nationale</td><td><a href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">Détail inwi : 1 Go séparé en roaming</a></td></tr>
<tr><th scope="row">Maroc Telecom Liberté</th><td>13 Go</td><td>4 h</td><td><a href="https://www.iam.ma/offerpurchase?param=13428427">Fiche de commande Liberté</a></td></tr>
</tbody></table></div>
<p>Une durée seule ne précise pas les destinations incluses. Les appels illimités vers le même opérateur, les Go réservés aux réseaux sociaux et le roaming ne sont pas comptés comme de la data générale ou des appels tous réseaux. Pour Maroc Telecom, la ligne décrit précisément la fiche de commande citée, pas toutes les variantes Liberté.</p>
<h2>Comment trancher</h2>
<ul><li><strong>Vous dépassez souvent 20 Go ?</strong> Comparez les variantes à 30 Go chez Orange et inwi.</li><li><strong>Vous appelez plusieurs heures ?</strong> Comparez les destinations incluses avant de regarder le nombre de Go.</li><li><strong>Vous payez votre SIM ou des options ?</strong> 99 DH sur 12 mois font 1 188 DH de mensualités, hors mise en service et options éventuelles. Si la mise en service est facturée 99 DH, le total sur 12 mois passe à 1 287 DH, hors options.</li></ul>
<p><a href="/offers?category=mobile&amp;budget=99">Voir les forfaits mobiles du catalogue jusqu’à 99 DH</a> · <a href="/blog/top-forfaits-sans-engagement-maroc-2026">Comparer les conditions sans engagement</a></p>`,
    },
    {
        slug: 'top-forfaits-sans-engagement-maroc-2026',
        title: 'Forfait mobile sans engagement au Maroc : quoi vérifier avant de signer',
        excerpt: 'Exemples Orange et Maroc Telecom, différence avec une recharge et points à vérifier : SIM, préavis, frais et portabilité.',
        date: '2026-03-21', reviewedOn, author, coverImage, category: 'Comparatif', tags: ['Mobile', 'Sans engagement', 'Maroc'],
        content: `
<p><strong>Sans engagement ne veut pas dire sans abonnement.</strong> Un forfait peut être facturé tous les mois sans durée minimale, tandis qu’une recharge prépayée a ses propres règles de paiement et de validité.</p>
<h2>Deux pistes vérifiées, pas un faux top 5</h2>
<ul>
<li><strong>Orange YO :</strong> la <a href="https://boutique.orange.ma/offres-mobile">boutique officielle Orange</a> présente des forfaits sans engagement. Deux variantes affichées à 99 DH le 13 décembre 2026 : 30 Go + 1 h ou 12 Go + 12 h.</li>
<li><strong>Maroc Telecom :</strong> la <a href="https://www.iam.ma/fr/forfaits-mobile">page officielle des forfaits</a> présente des formules sans engagement. Le <a href="https://www.iam.ma/documents/66341/0/Catalogue%2Bdes%2Boffres%2BMobile%2BB2C%2B-%2BJuin%2B22-2026.pdf/2b18ea63-7178-51bf-ea4e-3df27b76bfa6#page=25">catalogue Liberté</a> indique une mise en service équivalente à un mois de forfait. Vérifiez ce montant dans le récapitulatif de votre variante.</li>
</ul>
<p>Chez inwi, vérifiez la formule précise dans le <a href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">catalogue officiel inwi</a>. Une offre voisine, une promo ou une recharge ne prouvent pas que votre contrat n’a pas de durée minimale.</p>
<h2>Quatre vérifications utiles au moment de commander</h2>
<ol><li>La durée minimale et les conditions de résiliation figurent-elles clairement dans le récapitulatif ?</li><li>Combien coûteront la mise en service, la SIM ou l’eSIM et les options ? Une case vide n’est pas un montant nul.</li><li>Les Go annoncés sont-ils utilisables sur tout Internet ? Vers quels réseaux correspondent les minutes ?</li><li>Si vous gardez votre numéro, votre ancienne offre ou un téléphone financé laissent-ils des sommes à régler ?</li></ol>
<p><a href="/forfait-mobile-pas-cher">Voir les forfaits par prix</a> · <a href="/blog/comparatif-forfait-99dh-maroc">Comparer des offres à 99 DH</a> · <a href="/blog/portabilite-mobile-maroc">Garder son numéro mobile</a></p>`,
    },
    {
        slug: 'portabilite-mobile-maroc',
        title: 'Portabilité mobile au Maroc : garder son numéro avec le code RIO',
        excerpt: 'Comment obtenir le RIO au 1234, demander le transfert au nouvel opérateur et distinguer le portage des frais de l’abonnement.',
        date: reviewedOn, reviewedOn, author, coverImage, category: 'Guide', tags: ['Mobile', 'Portabilité', 'RIO', 'Maroc'],
        content: `
<p>Pour changer d’opérateur sans changer de numéro mobile, récupérez d’abord votre <strong>RIO</strong>, le relevé d’identité opérateur. C’est un code alphanumérique de 12 caractères, fourni gratuitement pour une ligne identifiée. Ne communiquez ce code qu’au nouvel opérateur pour votre demande.</p>
<h2>Les démarches, dans l’ordre</h2>
<ol><li><strong>Depuis le numéro à conserver</strong>, composez le <strong>1234</strong> ou demandez le RIO par SMS au même numéro. <a href="https://inwi.ma/fr/particuliers/offres-mobile/portabilite/rio">inwi indique d’envoyer « RIO » au 1234</a>.</li>
<li>Donnez le code au nouvel opérateur, signez le mandat et gardez l’accusé de votre demande.</li>
<li>Laissez l’ancienne ligne active jusqu’au transfert : ne résiliez pas vous-même avant le portage.</li></ol>
<h2>Quel délai et quels frais ?</h2>
<p>L’<a href="https://anrt.ma/a-propos/communiques/les-delais-de-la-portabilite-des-numeros-passent-un-jour">ANRT indique un jour pour le portage</a>, hors délai de rétractation d’un jour ouvrable. Comptez séparément ce délai ; ce n’est pas une promesse de transfert en 24 h, notamment si le dossier doit être corrigé. Vérifiez la date effective avec l’opérateur qui reçoit votre numéro.</p>
<p>La demande de transfert et son annulation sont gratuites selon l’<a href="https://www.anrt.ma/sites/default/files/2022-03/portabilite_-_version_consolidee-_francais-_.pdf">article 4 de la décision de l’ANRT</a>. Cela n’efface ni les sommes dues à l’ancien opérateur ni les éventuels frais du nouvel abonnement.</p>
<p>Source du code : <a href="https://www.anrt.ma/sites/default/files/2024-11/CP-RIO-fr_0.pdf">communiqué RIO de l’ANRT</a>. <a href="/offers?category=mobile">Comparer les forfaits avant de transférer le numéro</a>.</p>`,
    },
]

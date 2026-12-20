import type { BlogPost } from './blog-data'

const reviewedOn = '2026-12-13'
const author = { name: 'Rédaction MonForfait', role: '', avatar: '/icon.png' }
const coverImage = 'https://images.unsplash.com/photo-1510511459019-5dee995ad35c?auto=format&fit=crop&q=80'

export const REVIEWED_TELECOM_GUIDES: BlogPost[] = [
    {
        slug: 'eligibilite-fibre-orange-maroc',
        title: 'Éligibilité fibre Orange Maroc : comment vérifier votre adresse',
        excerpt: 'Où vérifier votre adresse auprès d’Orange, quoi demander pour un premier raccordement et quels frais contrôler avant de signer.',
        date: '2026-12-20', reviewedOn: '2026-12-20', author, coverImage: '/branding/forfait.png', category: 'Guide',
        tags: ['Fibre optique', 'Orange Maroc', 'Éligibilité'],
        content: `
<p><strong>Commencez par faire vérifier votre adresse exacte auprès d’Orange Maroc.</strong> Une offre disponible dans votre ville ne garantit pas que votre immeuble ou votre appartement puisse être raccordé. MonForfait ne teste pas la couverture en direct.</p>
<h2>Où faire vérifier l’éligibilité fibre Orange ?</h2>
<ol><li>Ouvrez la <a href="https://www.orange.ma/WiFi-a-la-Maison/Fibre-d-Orange/Offres-Fibre-d-Orange">page Fibre Orange Maroc</a>. Dans « Comment souscrire à la Fibre ? », suivez le lien de vérification en ligne.</li><li>Si l’adresse n’est pas reconnue, Orange indique le <strong>05 2000 2000</strong> et ses agences comme autres points de contact. Préparez la ville, la rue, le numéro, l’entrée, l’étage et un repère utile.</li><li>Précisez si une prise optique existe et si vous souhaitez un premier raccordement ou un changement d’opérateur. Demandez ensuite le créneau proposé et ce qui est inclus dans la pose.</li></ol>
<h2>Adresse non reconnue, zone non couverte ou raccordement confirmé ?</h2>
<ul><li><strong>Adresse non reconnue :</strong> faites vérifier l’immeuble par Orange avant de conclure que la fibre est indisponible.</li><li><strong>Zone non couverte :</strong> Orange indique proposer une solution de partage d’infrastructure dans certains cas. Demandez si elle est proposée à votre adresse ; ce n’est pas une garantie.</li><li><strong>Raccordement confirmé :</strong> comparez le coût de pose, la box, le prix mensuel et la durée d’engagement dans le récapitulatif de l’offre. Une vérification positive n’est pas une activation.</li></ul>
<h2>Avant de signer</h2>
<p>Demandez le montant de la première facture et le total sur douze mois. Les deux ne se lisent pas de la même manière : Orange indique que la première facture tient compte du prorata depuis l’activation. Consultez l’<a href="https://www.orange.ma/Assistance/Equipement-internet/la-fibre">assistance fibre Orange</a> et vérifiez les frais propres à votre dossier.</p>
<p><a href="/eligibilite#demande-fibre">Demander de l’aide à MonForfait sans souscrire</a> · <a href="/fibre-optique-maroc#cout-fibre">Comparer les coûts fibre sur 12 mois</a> · <a href="/blog/installer-fibre-immeuble-ancien">Préparer le raccordement dans un immeuble ancien</a>.</p>`,
    },
    {
        slug: 'eligibilite-fibre-inwi-maroc',
        title: 'Éligibilité fibre inwi : vérifier votre adresse au Maroc',
        excerpt: 'Ouvrez le test officiel inwi, trouvez votre résidence sur la carte et vérifiez les frais de box avant un premier raccordement ou une migration.',
        date: '2026-12-20', reviewedOn: '2026-12-20', author, coverImage: '/branding/forfait.png', category: 'Guide',
        tags: ['Fibre optique', 'inwi', 'Éligibilité', 'Maroc'],
        content: `
<p><strong>Vérifiez votre immeuble, pas seulement votre quartier.</strong> Sur la <a href="https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/fibre-optique">page Fibre inwi</a>, choisissez une offre puis « Je teste mon éligibilité ». Vous serez orienté vers le parcours de vérification de l’opérateur. MonForfait ne réalise pas le test à sa place.</p>
<h2>Comment utiliser la carte inwi ?</h2>
<ol><li>Placez l’immeuble au centre de la carte, puis sélectionnez votre résidence si elle apparaît.</li><li>Si l’immeuble est absent, choisissez l’option prévue pour une résidence introuvable ou demandez une vérification en <a href="https://inwi.ma/fr/particuliers/assistance/nos-agences">agence inwi</a>. Préparez l’adresse, l’entrée et un repère : une adresse non reconnue n’est pas à elle seule un refus définitif.</li><li>Si la carte indique que le logement est éligible, faites confirmer le raccordement, le délai et le montant à payer avant toute souscription.</li></ol>
<h2>Installation gratuite : faut-il quand même payer la box ?</h2>
<p>Pour ses offres résidentielles, inwi affiche l’installation offerte et distingue des frais remboursables de mise à disposition de l’équipement. Demandez le montant exact, ce qui est dû sur la première facture et les conditions de restitution du matériel.</p>
<h2>Vous avez déjà i-dar ou ADSL chez inwi ?</h2>
<p>Utilisez le <a href="https://inwi.ma/fr/particuliers/migration/eligibilite-fibre">test officiel du parcours de migration</a>. Les conditions de migration ne sont pas celles d’un nouveau raccordement : consultez <a href="https://inwi.ma/fr/la-fibre-optique">l’offre de migration inwi</a> et faites confirmer les avantages applicables à votre ligne avant de résilier.</p>
<p><a href="/fibre-optique-maroc#cout-fibre">Comparer les coûts sur 12 mois</a> · <a href="/eligibilite#demande-fibre">Demander de l’aide à MonForfait</a> · <a href="/box-5g-maroc">Voir les box 5G si la fibre n’est pas disponible</a>.</p>`,
    },
    {
        slug: 'installer-fibre-immeuble-ancien',
        title: 'Installer la fibre dans un immeuble ancien au Maroc : que vérifier ?',
        excerpt: 'Vérifiez si votre appartement peut être raccordé, préparez le passage du technicien et demandez le coût total avant de signer.',
        date: '2026-02-20', reviewedOn: '2026-12-20', author, coverImage: '/branding/forfait.png', category: 'Guide',
        tags: ['Fibre optique', 'Installation', 'Éligibilité', 'Maroc'],
        content: `
<p><strong>Un quartier couvert ne suffit pas.</strong> Avant de choisir une offre fibre, demandez à l’opérateur de vérifier le raccordement de votre appartement, avec le numéro d’immeuble, l’entrée et l’étage. Même si un voisin est raccordé, vérifiez votre logement avec l’opérateur que vous envisagez.</p>
<h2>Votre appartement n’a pas encore la fibre ?</h2>
<ol><li><strong>Repérez une prise optique existante.</strong> Si vous en avez une, signalez-la et demandez si elle peut être réutilisée. Sinon, précisez qu’il s’agit d’un premier raccordement.</li><li><strong>Préparez l’accès à l’immeuble.</strong> Demandez au gardien ou au syndic comment accéder au local technique. En location, vérifiez avec le propriétaire avant d’accepter un perçage ou un câble apparent.</li><li><strong>Validez le trajet et la position de la box.</strong> Montrez au technicien l’emplacement souhaité, près d’une prise électrique. <a href="https://www.orange.ma/WiFi-a-la-Maison/Fibre-d-Orange/Offres-Fibre-d-Orange">Orange précise</a> que le point d’arrivée dépend des contraintes du logement. Vérifiez que la pose proposée couvre le parcours.</li></ol>
<h2>Quel montant prévoir ?</h2>
<p>Demandez ce qui est à payer à l’installation, puis le total sur douze mois : mensualités réellement applicables, frais obligatoires et options choisies. Notez séparément les frais remboursables et leurs conditions. Ne supposez pas que des frais non précisés sont nuls.</p>
<ul><li><a href="https://www.orange.ma/Assistance/Equipement-internet/la-fibre">Orange</a> indique que l’abonnement de la première facture peut être au prorata de l’activation.</li><li><a href="https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/fibre-optique">inwi</a> distingue des frais remboursables de mise à disposition du Wi-Fi ; confirmez le montant sur l’offre exacte.</li><li><a href="https://www.iam.ma/fibre-optique">Maroc Telecom</a> précise les conditions de restitution de l’équipement mis à disposition dans son catalogue fibre.</li></ul>
<h2>La demande à envoyer à l’opérateur</h2>
<blockquote><p>Mon appartement est au [étage], entrée [entrée], à [adresse]. Pouvez-vous confirmer le raccordement, préciser le montant à payer au départ et le total sur douze mois, puis indiquer le délai, l’engagement et les conditions de restitution de la box ?</p></blockquote>
<p>Si vous avez déjà une connexion, attendez que la nouvelle fonctionne avant de couper l’ancienne, sauf si la procédure de transfert de votre opérateur vous indique autrement.</p>
<p><a href="/eligibilite#demande-fibre">Préparer la vérification de mon adresse</a> · <a href="/fibre-optique-maroc#cout-fibre">Comparer le coût fibre sur 12 mois</a>.</p>`,
    },
    {
        slug: 'migration-adsl-fibre-iam',
        title: 'Passer de l’ADSL à la fibre Maroc Telecom : démarches et frais',
        excerpt: 'Vérifiez votre adresse avant de migrer, conservez votre numéro fixe et comparez les frais de pose, de routeur et d’abonnement IAM.',
        date: '2026-03-01', reviewedOn: '2026-12-20', author, coverImage: '/branding/forfait.png', category: 'Guide',
        tags: ['Maroc Telecom', 'IAM', 'ADSL', 'Fibre optique'],
        content: `
<p>Vous avez déjà l’ADSL chez Maroc Telecom ? Demandez une <strong>migration</strong>, pas l’ouverture d’une ligne indépendante, si vous voulez conserver votre fixe. Le catalogue résidentiel IAM prévoit la conservation du numéro pour la migration ADSL vers fibre. La faisabilité dépend de votre adresse.</p>
<h2>Les démarches dans le bon ordre</h2>
<ol>
<li><strong>Vérifiez votre adresse exacte.</strong> Préparez ville, rue, entrée et étage, ainsi que votre numéro fixe IAM. En cas de doute ou pour faire confirmer le numéro, appelez le <a href="tel:124">124</a> ou passez en agence.</li>
<li><strong>Demandez un récapitulatif pour une migration.</strong> Faites préciser la formule, le coût de pose, le routeur, la durée d’engagement et ce qui sera facturé au départ. Demandez quand l’ADSL sera coupée : ne la résiliez pas vous-même avant d’avoir confirmé la procédure avec IAM.</li>
<li><strong>Préparez l’installation.</strong> Si le logement n’a pas de prise optique, demandez quel trajet de câble est prévu et s’il faut accéder au local technique. Confirmez le créneau et testez la connexion après installation.</li>
</ol>
<h2>Quel budget prévoir ?</h2>
<p>Dans son catalogue d’octobre 2026, IAM affiche <strong>400 DH/mois pour 100 Mbit/s</strong> et <strong>500 DH/mois pour 200 Mbit/s</strong>. Les conditions générales indiquent 200 DH d’installation, 200 DH de mise à disposition du routeur Dual Mode et un engagement de douze mois. Le routeur mis à disposition n’est pas acheté avec ces frais.</p>
<ul><li><strong>100 Mbit/s :</strong> 5 200 DH TTC sur douze mois dans cet exemple standard.</li><li><strong>200 Mbit/s :</strong> 6 400 DH TTC sur douze mois dans le même scénario.</li></ul>
<p>Calcul : douze mensualités, installation et mise à disposition, hors options et promotions. Ce n’est ni une estimation de première facture ni une promesse pour votre migration. Demandez le coût de votre dossier par écrit. La gratuité annoncée pour passer à un débit fibre supérieur ne veut pas dire que la migration depuis l’ADSL est gratuite.</p>
<p>Sources : <a href="https://www.iam.ma/fibre-optique">offres fibre IAM</a> et <a href="https://www.iam.ma/documents/66341/0/Catalogue%2Bdes%2Boffres%2Bfixe%2Bet%2Binternet%2BB2C%2B-%2BOctobre%2B2026.pdf/6ca7134d-0abe-a1cd-d697-20f881035bcb#page=3">conditions résidentielles du catalogue IAM</a>.</p>
<p><a href="/eligibilite#demande-fibre">Demander de l’aide pour mon raccordement</a> · <a href="/fibre-optique-maroc#cout-fibre">Comparer le coût fibre sur 12 mois</a>. MonForfait ne valide pas l’éligibilité et n’active aucun abonnement.</p>`,
    },
    {
        slug: 'test-debit-internet-maroc-outils',
        title: 'Test de débit Internet au Maroc : Wi-Fi lent ou ligne lente ?',
        excerpt: 'Lancez un vrai test de débit, comparez Wi-Fi et Ethernet, puis identifiez quoi faire avant de changer de box ou d’abonnement.',
        date: '2026-03-03', reviewedOn: '2026-12-20', author, coverImage: '/branding/forfait.png', category: 'Guide',
        tags: ['Test de débit', 'Wi-Fi', 'Ethernet', 'Internet au Maroc'],
        content: `
<p><strong>Si Internet rame dans une pièce mais fonctionne près de la box, ne payez pas tout de suite un abonnement plus cher.</strong> Comparez d’abord deux mesures : une au niveau du routeur, l’autre là où la connexion vous pose problème.</p>
<p><a href="/speedtest">Ouvrir le test de débit gratuit, sans formulaire</a></p>
<h2>Faites des mesures comparables</h2>
<ol><li>Arrêtez temporairement streaming, téléchargements et synchronisations. Sur mobile, assurez-vous de mesurer votre Wi-Fi et non la 4G/5G.</li>
<li>Sur ordinateur, branchez un câble Ethernet directement à la box si possible. Sinon, faites un premier test près de la box : cette mesure Wi-Fi n’isole pas la ligne.</li>
<li>Relancez le même outil dans la pièce où vous avez le problème, puis à une autre heure si le résultat varie beaucoup. Notez l’heure, le mode de connexion et les valeurs.</li></ol>
<p>Voir les <a href="https://www.orange.ma/Ameliorer-votre-wifi/Astuces">conseils Orange Maroc sur le Wi-Fi et la mesure en Ethernet</a>.</p>
<p><a href="https://blog.cloudflare.com/how-does-cloudflares-speed-test-really-work/">Cloudflare explique</a> que son test ne cherche pas à saturer la ligne : il mesure les performances dans ses conditions, pas le débit maximal que votre forfait peut atteindre.</p>
<h2>Que signifient les chiffres ?</h2>
<ul><li><strong>Débit descendant :</strong> vitesse de réception, utile entre autres pour les téléchargements et les vidéos.</li><li><strong>Débit montant :</strong> vitesse d’envoi, à regarder si vos fichiers, sauvegardes ou appels vidéo sortants sont lents.</li><li><strong>Latence (ms) :</strong> délai de réponse. Un débit élevé ne garantit pas un délai bas ni une connexion stable.</li></ul>
<h2>Quelle action prendre après le test ?</h2>
<ul><li><strong>Bon en Ethernet, faible dans une pièce :</strong> vérifiez placement et couverture du Wi-Fi. Commencez par cette piste avant de modifier le forfait.</li><li><strong>Faible en Ethernet à plusieurs moments :</strong> communiquez à l’assistance vos mesures et conditions de test. Une mesure isolée ne prouve pas une panne ni un manquement de l’opérateur.</li><li><strong>Votre ligne fonctionne, mais le débit de votre formule ne vous suffit plus :</strong> <a href="/fibre-optique-maroc">comparez les prix et débits fibre</a>. Si vous souhaitez être accompagné pour un raccordement, <a href="/eligibilite#demande-fibre">demandez une vérification fibre</a> : la disponibilité est confirmée par l’opérateur, pas par le speedtest.</li></ul>
<p>Votre problème concerne surtout le jeu en ligne ? Voici <a href="/blog/fibre-gaming-maroc-optimisation">comment diagnostiquer un ping élevé</a>.</p>`,
    },
    {
        slug: 'fibre-gaming-maroc-optimisation',
        title: 'Ping élevé au Maroc ? Testez votre connexion avant de changer de fibre',
        excerpt: 'Le jeu lag malgré un bon débit ? Comparez le ping en Wi-Fi et en Ethernet et repérez si le souci vient de chez vous, des heures de pointe ou du jeu.',
        date: '2026-03-21', reviewedOn: '2026-12-20', author, coverImage: '/blog/gaming-fibre.png', category: 'Guide',
        tags: ['Gaming', 'Fibre optique', 'Ping', 'Maroc'],
        content: `
<p><strong>Si le ping redescend quand vous branchez le câble, commencez par le Wi-Fi, pas par un nouveau forfait.</strong> Pour jouer en ligne, un bon débit ne suffit pas : le délai de réponse (ping), ses variations (jitter) et les pertes de paquets peuvent provoquer des à-coups.</p>
<h2>Trois tests pour savoir quoi faire</h2>
<ol>
<li><strong>Wi-Fi contre câble.</strong> Dans le même jeu et sur la même région de serveur, comparez le ping et les pertes de paquets en Wi-Fi, puis en Ethernet si possible. Évitez de changer d’autres paramètres en même temps. Voici le <a href="https://www.playstation.com/en-us/support/connectivity/internet-connect-playstation/">guide PlayStation pour brancher un câble réseau</a>.</li>
<li><strong>Seul contre maison connectée.</strong> Recommencez quand quelqu’un télécharge ou envoie un gros fichier. Si les ralentissements apparaissent surtout à ce moment-là, arrêtez ou programmez ces transferts hors partie et refaites le test.</li>
<li><strong>Un jeu contre plusieurs.</strong> Si seul un jeu ou une région de serveur pose problème, regardez en priorité l’état des serveurs et la région choisie. Si plusieurs jeux sont touchés, même en Ethernet, comparez une heure calme et le soir, puis envoyez les mesures à votre opérateur.</li>
</ol>
<h2>Quel ping attendre en fibre au Maroc ?</h2>
<p>Il n’y a pas de chiffre garanti : le résultat dépend du serveur, du trajet réseau et des conditions du test. Le <a href="/speedtest">test de débit</a> donne une mesure vers Cloudflare, pas vers le serveur de votre partie. Pour la latence réellement ressentie, privilégiez les statistiques réseau affichées dans le jeu. Voir <a href="https://blog.cloudflare.com/how-does-cloudflares-speed-test-really-work/">ce que mesure un test Cloudflare</a>.</p>
<h2>Faut-il payer pour plus de mégas ?</h2>
<p>Si la connexion est instable uniquement en Wi-Fi ou dans un seul jeu, payer plus cher n’est pas le premier geste. Si votre ligne manque régulièrement de capacité quand plusieurs personnes l’utilisent, et seulement après les tests, <a href="/fibre-optique-maroc#cout-fibre">comparez les offres fibre et leur coût sur 12 mois</a>. Si même les vidéos sont lentes ou que le problème change de pièce, suivez plutôt le <a href="/blog/test-debit-internet-maroc-outils">diagnostic Wi-Fi ou ligne lente</a>.</p>`,
    },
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

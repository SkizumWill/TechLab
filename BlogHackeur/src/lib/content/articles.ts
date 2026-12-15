export type ThemeId = 'comptes' | 'mobile' | 'arnaques' | 'entreprise';

export interface Theme {
	id: ThemeId;
	label: string;
	short: string;
}

export const themes: Theme[] = [
	{ id: 'comptes', label: 'Comptes piratés', short: 'Comptes' },
	{ id: 'mobile', label: 'Téléphones & espionnage', short: 'Mobile' },
	{ id: 'arnaques', label: 'Arnaques & faux hackers', short: 'Arnaques' },
	{ id: 'entreprise', label: 'Entreprises & audits', short: 'Entreprise' }
];

export interface Article {
	slug: string;
	title: string;
	description: string;
	date: string;
	updated?: string;
	theme: ThemeId;
	readingTime: number;
	featured?: boolean;
	coverLabel: string;
	body: string;
}

export const articles: Article[] = [
	{
		slug: 'compte-pirate-les-30-premieres-minutes',
		title: 'Compte piraté : les 30 premières minutes',
		description:
			'Un compte vient d’être compromis ? Voici l’ordre exact des actions à mener dans la première demi-heure, plateforme par plateforme, et les erreurs qui aggravent la situation.',
		date: '2026-12-08',
		theme: 'comptes',
		readingTime: 9,
		featured: true,
		coverLabel: 'compte piraté, que faire',
		body: `
<p>Recevoir une notification de connexion que vous n’avez pas faite, découvrir un message envoyé en votre nom ou ne plus pouvoir vous connecter : la panique pousse souvent à faire n’importe quoi dans les premières minutes. Pourtant, l’ordre des actions compte autant que les actions elles-mêmes.</p>

<p>Ce guide décrit une séquence simple, applicable à la plupart des services grand public. Elle ne remplace pas les procédures officielles de chaque plateforme, mais elle vous évite les trois erreurs les plus fréquentes : changer le mot de passe sans déconnecter l’attaquant, supprimer les preuves, et payer un « récupérateur » trouvé sur les réseaux sociaux.</p>

<h2>Minute 0 à 5 : constater sans rien casser</h2>

<p>Avant de modifier quoi que ce soit, prenez trente secondes pour noter ce que vous voyez. Une capture d’écran horodatée du message suspect, de l’alerte de connexion ou de l’écran d’erreur vous sera utile si vous devez ouvrir un litige ou déposer plainte.</p>

<p>Vérifiez ensuite trois points :</p>

<ul>
<li><strong>L’adresse du site.</strong> Une page de connexion atteinte depuis un lien reçu par SMS ou courriel n’est pas fiable. Tapez l’adresse vous-même dans la barre du navigateur.</li>
<li><strong>L’état de la session.</strong> Êtes-vous encore connecté sur l’application mobile ? Sur un autre navigateur ? Cela indique si le mot de passe a réellement changé.</li>
<li><strong>Les appareils connectés.</strong> La plupart des services affichent une liste des sessions actives dans les paramètres de sécurité.</li>
</ul>

<div class="callout"><strong>À retenir</strong><p>Ne supprimez pas les courriels ou SMS suspects avant d’avoir terminé. Ils constituent une preuve datée, et certaines plateformes les utilisent pour vérifier votre identité lors d’une récupération.</p></div>

<h2>Minute 5 à 15 : reprendre le contrôle</h2>

<p>L’objectif est de couper l’accès de l’intrus avant de reconstruire. Dans cet ordre :</p>

<ol>
<li><strong>Déconnectez toutes les sessions</strong> depuis les paramètres de sécurité. Changer le mot de passe ne suffit pas toujours : un jeton de session volé peut rester valide plusieurs jours.</li>
<li><strong>Changez le mot de passe</strong> depuis un appareil que vous savez sain, idéalement sur le réseau de votre domicile. Utilisez un mot de passe unique, long, généré par un gestionnaire.</li>
<li><strong>Vérifiez les moyens de récupération.</strong> C’est le point le plus souvent oublié : un attaquant ajoute fréquemment sa propre adresse ou son numéro comme solution de secours. Supprimez tout ce que vous ne reconnaissez pas.</li>
<li><strong>Révoquez les applications tierces</strong> qui ont accès à votre compte. Une autorisation accordée il y a deux ans peut encore permettre la lecture de vos messages.</li>
</ol>

<p>Sur les services qui le proposent, activez immédiatement la double authentification. Privilégiez une application d’authentification ou une clé physique plutôt que le SMS, plus vulnérable au détournement de numéro.</p>

<h2>Minute 15 à 30 : mesurer la portée</h2>

<p>Un compte compromis sert rarement à lui seul. L’attaquant cherche souvent à rebondir : boîte mail pour réinitialiser d’autres services, messagerie pour solliciter vos contacts, espace de stockage pour collecter des documents.</p>

<p>Passez en revue :</p>

<ul>
<li>les <strong>règles de transfert et de filtrage</strong> de votre messagerie, souvent utilisées pour recevoir discrètement une copie de vos échanges ;</li>
<li>les <strong>signatures et réponses automatiques</strong> modifiées ;</li>
<li>les <strong>publications et messages envoyés</strong> en votre nom, à signaler à vos contacts ;</li>
<li>les <strong>moyens de paiement</strong> enregistrés, à supprimer si le service le permet.</li>
</ul>

<h2>Et si le compte est vraiment perdu ?</h2>

<p>Quand le mot de passe et les moyens de récupération ont été changés, seule la procédure officielle de la plateforme peut vous aider. Elle est gratuite. Méfiez-vous de toute personne qui promet un accès « par un contact interne » ou « via un outil d’infiltration » : c’est systématiquement une arnaque, et vous risquez de payer pour rien tout en livrant de nouvelles informations personnelles.</p>

<p>Préparez votre dossier : ancienne adresse, anciens mots de passe approximatifs, dates de création, factures, pièce d’identité si demandée. La qualité du dossier compte davantage que la vitesse.</p>

<div class="callout callout--warn"><strong>Attention</strong><p>Aucun professionnel sérieux ne vous demandera votre mot de passe, un code reçu par SMS ou une phrase de récupération de portefeuille crypto. Un audit légitime porte sur des systèmes que vous êtes habilité à faire tester, avec une autorisation écrite.</p></div>

<h2>Le lendemain : consolider</h2>

<p>Une fois l’accès repris, prenez une heure pour traiter la cause. Réutilisiez-vous ce mot de passe ailleurs ? Un gestionnaire de mots de passe permet de remplacer en quelques minutes les doublons les plus critiques. Vérifiez également si votre adresse apparaît dans des fuites connues : cela n’indique pas qui vous a ciblé, mais rappelle qu’un mot de passe exposé reste exploitable des années.</p>

<p>Enfin, notez ce qui s’est passé. La date, le service, le mode d’accès suspect et les actions menées. Ce journal vous fera gagner un temps précieux si le même schéma se reproduit.</p>
`
	},
	{
		slug: 'reconnaitre-un-faux-hacker',
		title: 'Reconnaître un faux hacker : 7 signaux qui ne trompent pas',
		description:
			'« Hacker éthique » sur Telegram, acompte avant résultat, garantie de récupération : les marqueurs d’une arnaque sont toujours les mêmes. Voici comment les repérer en quelques minutes.',
		date: '2026-12-02',
		theme: 'arnaques',
		readingTime: 8,
		featured: true,
		coverLabel: 'faux hacker, vrais signaux',
		body: `
<p>La demande est presque toujours identique : un compte a été piraté, un téléphone semble surveillé, des cryptomonnaies ont disparu. Dans l’urgence, on cherche quelqu’un qui « peut faire quelque chose ». C’est exactement là que se placent les escrocs.</p>

<p>Un professionnel légitime et un escroc ne se distinguent pas par leur vocabulaire technique, mais par leur cadre de travail. Voici sept différences observables avant tout paiement.</p>

<h2>1. Le canal de contact</h2>

<p>Un escroc vous aborde sur Telegram, WhatsApp ou Instagram, souvent depuis un compte créé récemment, avec un nom d’emprunt et des photos génériques. Un prestataire sérieux dispose d’un site identifiable, d’une adresse professionnelle, de mentions légales et d’un historique vérifiable.</p>

<p>Cela ne signifie pas qu’un indépendant ne peut pas utiliser WhatsApp. Mais l’ensemble de son identité doit être cohérent : nom, structure, adresse, numéro, site.</p>

<h2>2. La promesse</h2>

<p>« Récupération garantie en 24 h », « à 100 % », « sans aucun risque » : aucune de ces formulations n’est compatible avec la réalité technique. Un accès perdu peut être récupéré par la procédure officielle de la plateforme, jamais par une promesse commerciale.</p>

<div class="callout"><strong>Repère</strong><p>Un audit ou un test d’intrusion ne « récupère » rien. Il évalue des faiblesses sur des systèmes autorisés et produit un rapport. Toute offre qui mélange récupération de compte, espionnage et audit est un signal d’alarme.</p></div>

<h2>3. Le paiement</h2>

<p>C’est le point le plus discriminant. Un escroc demande un acompte, souvent en cryptomonnaie, par virement instantané ou via une carte cadeau. Une fois payé, il disparaît ou réclame un « supplément » pour débloquer le résultat.</p>

<p>Un prestataire légitime travaille avec un devis, un contrat, une facture et un moyen de paiement traçable. Le périmètre et le prix sont connus avant l’intervention, pas après.</p>

<h2>4. La demande d’informations sensibles</h2>

<p>Mot de passe, code à usage unique, phrase de récupération, accès à votre boîte mail : aucun de ces éléments n’est nécessaire pour établir un devis. Un escroc les demande immédiatement, parfois en vous proposant de « vérifier » votre compte.</p>

<h2>5. Le discours technique</h2>

<p>Un escroc utilise des mots impressionnants mais reste vague dès qu’on demande des précisions : « je passe par le serveur », « j’ai un contact chez Meta », « j’utilise un logiciel militaire ». Un professionnel explique au contraire ce qu’il fera, ce qu’il ne fera pas, et pourquoi certaines choses sont impossibles.</p>

<h2>6. Le cadre juridique</h2>

<p>Un test d’intrusion sans autorisation écrite du responsable du système est un délit, pas une prestation. Un professionnel refuse donc de « tester » le compte d’un tiers, l’ordinateur d’un conjoint ou le serveur d’une entreprise qui ne vous appartient pas. Un escroc accepte tout, immédiatement.</p>

<h2>7. La pression</h2>

<p>Compte à rebours, « offre valable une heure », menace de divulguer des photos si vous ne payez pas : la pression est un outil d’escroquerie. Un prestataire sérieux vous laisse le temps de vérifier son identité et de comparer.</p>

<h2>Que faire si vous avez déjà payé ?</h2>

<p>Signalez les faits sur la plateforme de signalement officielle (THESEE pour les escroqueries, Pharos pour les contenus illicites), déposez plainte si le préjudice le justifie, et contactez votre banque sans attendre pour tenter un rappel des fonds. Conservez toutes les conversations et les preuves de paiement.</p>

<p>Ne payez surtout pas un second « service de récupération » : les escrocs revendent fréquemment leurs listes de victimes à d’autres escrocs, qui vous recontactent en se présentant comme une « autorité » ou un « avocat ».</p>

<div class="callout callout--warn"><strong>Le réflexe utile</strong><p>Avant tout paiement, demandez un devis écrit mentionnant la structure, le périmètre, les livrables et les conditions d’annulation. Un escroc refusera ou produira un document incohérent.</p></div>
`
	},
	{
		slug: 'telephone-espionne-verifications',
		title: 'Téléphone espionné : les vérifications qui servent vraiment',
		description:
			'Batterie qui fond, téléphone qui chauffe, données mobiles anormales : comment distinguer un vrai symptôme d’un simple vieillissement, sans installer d’application douteuse.',
		date: '2026-11-26',
		theme: 'mobile',
		readingTime: 10,
		coverLabel: 'téléphone sous surveillance',
		body: `
<p>Un téléphone qui chauffe ou dont la batterie se vide vite n’est pas nécessairement espionné. Les causes banales sont nombreuses : application mal optimisée, réseau faible, batterie vieillissante, mise à jour en cours. L’enjeu est donc de trier les signaux, pas de céder à la panique.</p>

<h2>Commencer par les données objectives</h2>

<p>Les systèmes mobiles enregistrent déjà beaucoup d’informations utiles. Avant d’installer quoi que ce soit, consultez trois écrans :</p>

<ul>
<li><strong>Utilisation de la batterie par application</strong> sur les dernières 24 heures et les 7 derniers jours. Une consommation anormale et persistante d’une application que vous n’utilisez pas mérite un examen.</li>
<li><strong>Utilisation des données mobiles par application.</strong> Un envoi massif de données en arrière-plan, hors période de sauvegarde, est un signal plus fiable que la température.</li>
<li><strong>Applications récemment installées et profils de gestion.</strong> Sur Android, vérifiez les applications d’administration de l’appareil ; sur iOS, les profils de configuration et la supervision.</li>
</ul>

<div class="callout"><strong>Bon à savoir</strong><p>Un logiciel espion sérieux ne se voit presque pas. Les symptômes visibles concernent surtout les applications de surveillance grand public, moins discrètes. L’absence de symptômes ne prouve donc pas l’absence de surveillance, et inversement.</p></div>

<h2>Les vérifications gratuites, dans l’ordre</h2>

<h3>1. Les sessions et appareils associés</h3>

<p>Votre compte Apple ou Google est souvent le point d’entrée le plus simple. Vérifiez la liste des appareils connectés et retirez ceux que vous ne reconnaissez pas. Activez la validation en deux étapes.</p>

<h3>2. Les applications d’administration</h3>

<p>Sur Android, une application disposant de droits d’administration peut lire l’écran, verrouiller l’appareil ou empêcher la désinstallation. Retirez les droits de tout ce que vous ne reconnaissez pas, puis désinstallez.</p>

<h3>3. Les profils et certificats</h3>

<p>Sur iOS, un profil de configuration installé à votre insu peut rediriger du trafic ou installer un certificat permettant d’intercepter des échanges. Un profil inconnu doit être supprimé.</p>

<h3>4. Les comptes de messagerie synchronisés</h3>

<p>Une surveillance passe parfois simplement par un accès à votre boîte mail ou à votre compte de sauvegarde. Vérifiez les appareils autorisés et les règles de transfert.</p>

<h3>5. Les partages de localisation</h3>

<p>Un partage de position actif avec un contact inconnu, ou une application de localisation familiale détournée, explique parfois une impression de surveillance sans aucun logiciel malveillant.</p>

<h2>Ce qu’il ne faut pas faire</h2>

<p>Évitez les applications « anti-espion » gratuites trouvées dans les résultats de recherche : plusieurs ont elles-mêmes collecté les données qu’elles prétendaient protéger. Évitez également les manipulations qui effacent les traces avant d’avoir compris ce qui se passe.</p>

<p>Ne confrontez pas directement la personne que vous soupçonnez : cela peut entraîner la suppression des preuves, alors qu’une procédure judiciaire ou une expertise pourrait en avoir besoin.</p>

<h2>Quand une expertise devient utile</h2>

<p>Si les soupçons sont sérieux et que vous avez besoin d’un constat exploitable, une analyse forensique sur une copie de l’appareil est la bonne approche. Elle doit être réalisée avec votre accord, sur un appareil qui vous appartient, et documentée. Un diagnostic à distance « en 10 minutes » n’a aucune valeur probante.</p>

<div class="callout callout--warn"><strong>Cadre légal</strong><p>Installer un logiciel de surveillance sur le téléphone d’un adulte sans son consentement est illégal en France. Cette page décrit uniquement des vérifications défensives sur votre propre appareil.</p></div>

<h2>Réduire la surface d’exposition</h2>

<p>Quelques mesures simples limitent la plupart des scénarios : système à jour, applications issues des stores officiels, verrouillage par code long, double authentification, refus des accessoires inconnus et vérification régulière des appareils associés à vos comptes.</p>

<p>Si vous prêtez votre téléphone, utilisez le mode invité plutôt que de laisser l’appareil déverrouillé. Et si vous changez d’appareil, réinitialisez l’ancien avant de le revendre.</p>
`
	},
	{
		slug: 'iphone-espionne-signes',
		title: 'iPhone : 10 signes à vérifier avant de conclure',
		description:
			'Un iPhone peut-il être espionné ? Oui, mais les indices visibles sont rares. Voici dix vérifications concrètes, classées par fiabilité, et ce qu’elles prouvent réellement.',
		date: '2026-11-18',
		theme: 'mobile',
		readingTime: 8,
		coverLabel: 'iPhone, signes vérifiables',
		body: `
<p>Les recherches sur « iPhone espionné » renvoient surtout des publicités pour des applications payantes. Cet article propose l’inverse : une liste de vérifications gratuites, avec leur niveau de fiabilité et leurs limites.</p>

<h2>Signaux plutôt fiables</h2>

<h3>1. Un profil de configuration inconnu</h3>

<p>Dans Réglages, puis Général, puis VPN et gestion de l’appareil, un profil que vous n’avez pas installé peut modifier le comportement du téléphone. C’est l’un des rares indices réellement significatifs.</p>

<h3>2. Un appareil inconnu dans votre compte Apple</h3>

<p>Vérifiez la liste des appareils associés à votre identifiant Apple. Un appareil que vous ne possédez pas peut recevoir vos messages et vos sauvegardes.</p>

<h3>3. Une règle de transfert dans votre messagerie</h3>

<p>Une copie automatique de vos courriels vers une adresse inconnue est un signe classique de compromission, souvent plus simple à mettre en place qu’un logiciel espion.</p>

<h3>4. Un partage de localisation actif</h3>

<p>Dans Localiser, vérifiez la liste des personnes avec qui vous partagez votre position. Un partage oublié explique beaucoup de situations.</p>

<h2>Signaux à interpréter avec prudence</h2>

<h3>5. Batterie et chaleur</h3>

<p>Une batterie qui se décharge vite a des dizaines d’explications : application en arrière-plan, réseau instable, batterie usée, indexation après une mise à jour. Consultez l’état de la batterie et l’usage par application avant de conclure.</p>

<h3>6. Consommation de données</h3>

<p>Une hausse soudaine peut venir d’une sauvegarde iCloud, d’une mise à jour d’application ou d’un partage de photos. Comparez sur plusieurs jours et par application.</p>

<h3>7. Redémarrages ou ralentissements</h3>

<p>Un téléphone qui redémarre seul peut souffrir d’un stockage saturé ou d’une application défectueuse. Ce n’est pas un indicateur fiable à lui seul.</p>

<h3>8. Bruit pendant les appels</h3>

<p>Les interférences sont courantes et ne prouvent rien. Aucun outil grand public ne permet de « détecter une écoute » pendant un appel.</p>

<h2>Signaux souvent inventés</h2>

<h3>9. La « détection d’espion » par code secret</h3>

<p>Les codes miracles diffusés sur les réseaux sociaux n’ont aucun fondement. Ils affichent parfois des informations techniques normales, présentées comme des preuves.</p>

<h3>10. Les applications de détection</h3>

<p>Sur iOS, une application tierce ne peut pas inspecter le système d’un autre processus. Une application qui prétend « scanner » votre iPhone en profondeur ne peut donc pas faire ce qu’elle annonce.</p>

<div class="callout callout--warn"><strong>Point important</strong><p>Un iPhone non jailbreaké, à jour, sans profil inconnu et avec un identifiant Apple protégé par double authentification présente une surface d’attaque très réduite. Les scénarios avancés existent, mais ils visent des cibles précises et ne se détectent pas avec une application grand public.</p></div>

<h2>La méthode en cinq minutes</h2>

<ol>
<li>Mettez à jour iOS.</li>
<li>Vérifiez les profils de configuration.</li>
<li>Vérifiez les appareils de votre compte Apple.</li>
<li>Vérifiez les partages de localisation.</li>
<li>Changez le mot de passe Apple et activez la double authentification.</li>
</ol>

<p>Si après ces vérifications le doute persiste, la bonne démarche est une expertise sur copie de l’appareil, pas l’installation d’une application supplémentaire.</p>
`
	},
	{
		slug: 'android-lent-chaud-logiciel-espion',
		title: 'Android lent et chaud : 8 vérifications avant d’accuser un logiciel espion',
		description:
			'Un smartphone Android qui ralentit ou chauffe n’est pas forcément surveillé. Voici huit vérifications gratuites, dans l’ordre, pour trouver la cause réelle.',
		date: '2026-11-10',
		theme: 'mobile',
		readingTime: 9,
		coverLabel: 'Android, trouver la cause',
		body: `
<p>Android est un système ouvert, ce qui facilite certaines surveillances, mais aussi beaucoup de faux positifs. Un téléphone lent peut simplement manquer de stockage. Voici une démarche méthodique, du plus probable au plus rare.</p>

<h2>1. Vérifier l’espace de stockage</h2>

<p>En dessous de 10 % d’espace libre, les performances chutent et le système peut redémarrer. Supprimez les vidéos inutiles, videz les caches volumineux et déplacez les photos vers un stockage externe.</p>

<h2>2. Identifier l’application qui consomme</h2>

<p>Dans les paramètres de batterie, consultez le détail par application sur 24 heures et 7 jours. Une application inconnue qui consomme en arrière-plan mérite d’être désinstallée. Attention : un usage élevé n’est pas une preuve de malveillance, seulement un point à examiner.</p>

<h2>3. Contrôler les droits d’administration</h2>

<p>Une application avec des droits d’administration peut empêcher sa désinstallation et lire l’écran. Retirez ces droits pour tout ce que vous ne reconnaissez pas, puis désinstallez l’application.</p>

<h2>4. Vérifier les applications d’accessibilité</h2>

<p>Les services d’accessibilité permettent de lire le contenu de l’écran. C’est légitime pour une application de lecture d’écran, suspect pour une application de lampe torche.</p>

<h2>5. Examiner les accès à la localisation</h2>

<p>Une application qui accède à la position en arrière-plan en permanence, sans raison visible, doit être désactivée ou désinstallée.</p>

<h2>6. Chercher les applications cachées</h2>

<p>Certaines applications de surveillance se déguisent en service système ou en widget météo. Comparez la liste des applications installées avec ce que vous utilisez réellement. Sur Android, la liste complète est visible dans les paramètres, pas seulement sur l’écran d’accueil.</p>

<h2>7. Vérifier le compte Google</h2>

<p>Un appareil inconnu associé à votre compte peut accéder à vos données synchronisées. Retirez-le et changez le mot de passe, puis activez la validation en deux étapes.</p>

<h2>8. Tester en mode sans échec</h2>

<p>Si les ralentissements disparaissent en mode sans échec, une application tierce est en cause. Réinstallez-les progressivement pour identifier la responsable.</p>

<div class="callout"><strong>Le bon réflexe</strong><p>Avant de réinitialiser, sauvegardez vos données et notez les applications installées. Une réinitialisation efface aussi les traces utiles à une éventuelle analyse.</p></div>

<h2>Et si c’est vraiment un logiciel espion ?</h2>

<p>Les logiciels espions avancés ne se détectent généralement pas depuis le téléphone. Si vous êtes une cible probable (journaliste, avocat, dirigeant, militant), le bon interlocuteur est une structure spécialisée capable d’analyser une copie de l’appareil, pas une application de nettoyage.</p>

<p>Dans tous les cas, la réaction utile est la même : mettre à jour le système, changer les mots de passe des comptes principaux, activer la double authentification et vérifier les appareils associés.</p>

<h2>Prévenir plutôt que scanner</h2>

<ul>
<li>Installez uniquement depuis le Play Store ou une source vérifiée.</li>
<li>Refusez les applications qui demandent des droits sans rapport avec leur fonction.</li>
<li>Évitez les APK envoyés par messagerie.</li>
<li>Gardez le système et les applications à jour.</li>
<li>Utilisez un code de verrouillage long plutôt qu’un schéma simple.</li>
</ul>
`
	},
	{
		slug: 'double-authentification-guide',
		title: 'Double authentification : le guide sans jargon',
		description:
			'SMS, application, clé physique : tous les seconds facteurs ne se valent pas. Comment choisir, activer et sauvegarder ses codes de secours sans se verrouiller dehors.',
		date: '2026-11-03',
		theme: 'comptes',
		readingTime: 7,
		coverLabel: '2FA, bien la configurer',
		body: `
<p>La double authentification est la mesure la plus rentable pour protéger un compte. Encore faut-il choisir le bon second facteur et prévoir le jour où vous perdrez votre téléphone.</p>

<h2>Les trois familles de seconds facteurs</h2>

<table>
<thead>
<tr><th>Type</th><th>Protection</th><th>Limite principale</th></tr>
</thead>
<tbody>
<tr><td>SMS</td><td>Moyenne</td><td>Détournement de numéro, interceptions</td></tr>
<tr><td>Application d’authentification</td><td>Bonne</td><td>Perte du téléphone sans sauvegarde</td></tr>
<tr><td>Clé physique (FIDO2)</td><td>Très bonne</td><td>Coût, disponibilité selon les services</td></tr>
</tbody>
</table>

<p>Le SMS reste mieux que rien, mais il est vulnérable au portage de numéro : un attaquant convainc l’opérateur de transférer votre ligne, puis reçoit vos codes. Les applications d’authentification génèrent un code localement, sans dépendre du réseau.</p>

<h2>Activer proprement</h2>

<ol>
<li>Choisissez d’abord les comptes critiques : messagerie principale, banque, compte Apple ou Google, gestionnaire de mots de passe.</li>
<li>Activez la double authentification et notez les <strong>codes de secours</strong> sur papier, conservés dans un endroit sûr.</li>
<li>Enregistrez un second appareil si le service le permet.</li>
<li>Vérifiez que la récupération de compte est à jour : adresse de secours, numéro, question de sécurité.</li>
</ol>

<div class="callout"><strong>Erreur fréquente</strong><p>Stocker les codes de secours dans la même application que le mot de passe, sur le même téléphone. En cas de perte ou de vol, vous perdez les deux à la fois.</p></div>

<h2>Le piège des codes de secours</h2>

<p>Beaucoup de personnes activent la double authentification puis perdent l’accès définitivement, faute d’avoir conservé les codes. Imprimez-les ou recopiez-les, et rangez-les séparément de votre téléphone. Si vous utilisez un gestionnaire de mots de passe, vérifiez qu’il propose une sauvegarde chiffrée et une procédure de récupération documentée.</p>

<h2>Les bons réflexes au quotidien</h2>

<ul>
<li>Ne communiquez jamais un code à usage unique, même à un « support technique ».</li>
<li>Méfiez-vous des demandes urgentes : la double authentification est justement conçue pour bloquer une connexion non sollicitée.</li>
<li>Si vous recevez un code sans avoir tenté de vous connecter, quelqu’un connaît votre mot de passe : changez-le immédiatement.</li>
<li>Révoquez les sessions actives après un changement de mot de passe.</li>
</ul>

<h2>Et les passkeys ?</h2>

<p>Les clés d’accès remplacent le mot de passe par une paire de clés liée à votre appareil. Elles résistent au hameçonnage, car elles ne fonctionnent que sur le site légitime. Leur adoption progresse, mais la sauvegarde et la synchronisation dépendent de l’écosystème choisi. Gardez toujours un moyen de récupération indépendant.</p>
`
	},
	{
		slug: 'audit-ou-pentest-comment-choisir',
		title: 'Audit ou test d’intrusion : comment choisir sans se tromper',
		description:
			'Les deux démarches ne répondent pas à la même question. Un guide pour cadrer votre besoin, préparer un devis et éviter les prestations inutiles.',
		date: '2026-10-27',
		theme: 'entreprise',
		readingTime: 9,
		coverLabel: 'audit ou pentest',
		body: `
<p>« Il nous faut un pentest » est souvent la conclusion d’une réunion, rarement le résultat d’une analyse. Or un audit, un test d’intrusion web et un test réseau répondent à des questions différentes. Choisir la mauvaise prestation coûte cher et laisse les vrais risques en place.</p>

<h2>Trois questions, trois prestations</h2>

<h3>« Nos pratiques et configurations sont-elles saines ? »</h3>

<p>C’est un <strong>audit</strong>. Il examine les politiques, les droits d’accès, les sauvegardes, les journaux, la gestion des comptes et les écarts par rapport à un référentiel. Il produit des constats et des priorités, pas une exploitation de faille.</p>

<h3>« Une application peut-elle être compromise ? »</h3>

<p>C’est un <strong>test d’intrusion web et API</strong>. Il vérifie activement les contrôles d’accès, la gestion de session, les entrées utilisateur, la logique métier et les configurations exposées. Il se déroule dans un périmètre et un créneau définis.</p>

<h3>« Notre réseau est-il cloisonné ? »</h3>

<p>C’est un <strong>test d’intrusion réseau</strong>. Il examine l’exposition externe ou les possibilités de déplacement interne depuis un point de départ autorisé.</p>

<div class="callout"><strong>À retenir</strong><p>Un audit ne prouve pas qu’une application est solide, et un pentest ne dit pas si votre organisation est prête. Les deux peuvent se compléter, rarement se remplacer.</p></div>

<h2>Ce qui détermine le prix</h2>

<p>Un devis sérieux détaille les facteurs de charge :</p>

<ul>
<li>le nombre de cibles et leur complexité ;</li>
<li>le nombre de rôles et de comptes de test ;</li>
<li>la profondeur attendue : surface, scénarios métier, chaînes d’attaque ;</li>
<li>les contraintes d’exploitation : horaires, environnement de production ou de recette ;</li>
<li>les livrables : rapport technique, synthèse direction, restitution, contre-vérification.</li>
</ul>

<p>Méfiez-vous des prix affichés sans périmètre. Un tarif fixe pour « un site web » ne veut rien dire si l’on ignore le nombre de fonctionnalités, les API et les rôles.</p>

<h2>Le cadre indispensable</h2>

<p>Aucun test actif ne doit commencer sans autorisation écrite du responsable habilité. Le document précise les cibles, les exclusions, les créneaux, les interlocuteurs, les conditions d’arrêt et la confidentialité. Si le prestataire ne demande rien de tout cela, changez de prestataire.</p>

<h2>Préparer le périmètre</h2>

<ol>
<li>Listez les actifs et leur criticité.</li>
<li>Identifiez qui est propriétaire de chaque système.</li>
<li>Précisez ce qui est hors périmètre, notamment les services hébergés par des tiers.</li>
<li>Prévoyez un environnement de test représentatif si la production est sensible.</li>
<li>Désignez un interlocuteur technique disponible pendant l’intervention.</li>
</ol>

<h2>Après la mission</h2>

<p>Un rapport utile classe les constats par gravité, explique l’impact concret et propose des corrections réalistes. La contre-vérification, souvent optionnelle, confirme que les corrections fonctionnent. Sans elle, rien ne garantit que les failles ont réellement disparu.</p>

<div class="callout callout--warn"><strong>Attention</strong><p>Un test d’intrusion n’est ni une certification, ni une assurance, ni une surveillance continue. Il décrit un état à un instant donné, sur un périmètre donné.</p></div>
`
	},
	{
		slug: 'reconnaitre-un-message-de-hameconnage',
		title: 'Hameçonnage : 6 indices avant de cliquer',
		description:
			'Les messages frauduleux sont mieux écrits qu’avant. Voici six vérifications simples, applicables aux courriels, SMS et messages de messagerie instantanée.',
		date: '2026-10-19',
		theme: 'arnaques',
		readingTime: 6,
		coverLabel: 'phishing, 6 indices',
		body: `
<p>L’hameçonnage ne se reconnaît plus à ses fautes d’orthographe. Les campagnes actuelles reprennent les codes visuels des grandes plateformes et ciblent des situations précises : colis en attente, facture impayée, compte suspendu, remboursement.</p>

<h2>1. L’urgence</h2>

<p>« Votre compte sera supprimé sous 24 h », « dernier rappel avant suspension » : l’urgence empêche de réfléchir. Un service légitime ne vous menace pas par courriel pour obtenir une action immédiate.</p>

<h2>2. L’adresse réelle de l’expéditeur</h2>

<p>Le nom affiché ne prouve rien. Affichez l’adresse complète et comparez le domaine avec celui du service officiel. Attention aux domaines qui ajoutent un mot : un service connu ne vous écrira pas depuis une variante inconnue.</p>

<h2>3. Le lien avant le clic</h2>

<p>Survolez le lien sans cliquer, ou appuyez longuement sur mobile, pour voir l’adresse de destination. Si le domaine ne correspond pas exactement au service, ne cliquez pas. En cas de doute, ouvrez vous-même le site dans un nouvel onglet.</p>

<h2>4. La demande d’informations</h2>

<p>Aucun service sérieux ne demande par message votre mot de passe, un code à usage unique, votre numéro de carte complet ou une phrase de récupération. Une demande de ce type est une fraude, même si le message semble parfait.</p>

<h2>5. La pièce jointe</h2>

<p>Les factures, bons de livraison et relevés au format HTML, ZIP ou exécutable sont des vecteurs classiques. Ouvrez uniquement les pièces jointes attendues, et vérifiez le nom complet du fichier, extensions comprises.</p>

<h2>6. Le contexte</h2>

<p>Un message qui arrive sans raison — vous n’avez rien commandé, aucun compte concerné — doit être traité comme suspect. À l’inverse, un message qui exploite une situation réelle (commande en cours, déplacement) est plus difficile à repérer : c’est là que la vérification par un autre canal est essentielle.</p>

<div class="callout"><strong>Le réflexe qui marche</strong><p>Ne répondez pas, ne cliquez pas. Ouvrez le service depuis votre navigateur ou votre application, et vérifiez directement dans votre compte s’il y a réellement une action à faire.</p></div>

<h2>Si vous avez cliqué</h2>

<ol>
<li>Changez le mot de passe du service concerné depuis un appareil sain.</li>
<li>Déconnectez toutes les sessions et vérifiez les moyens de récupération.</li>
<li>Si vous avez saisi des informations bancaires, contactez votre banque immédiatement.</li>
<li>Signalez le message sur la plateforme officielle de signalement.</li>
</ol>

<h2>Protéger l’organisation</h2>

<p>En entreprise, la technique ne suffit pas : filtrage, authentification renforcée et sensibilisation régulière réduisent nettement le risque. Un exercice de simulation d’hameçonnage, encadré et non punitif, aide à mesurer les réflexes réels des équipes.</p>
`
	},
	{
		slug: 'crypto-volees-promesses-de-recuperation',
		title: 'Cryptomonnaies volées : pourquoi les promesses de récupération sont des arnaques',
		description:
			'Un wallet vidé ne se « récupère » pas par un service miracle. Comprendre ce qui est réellement possible, ce qui relève de l’escroquerie, et les démarches utiles.',
		date: '2026-10-12',
		theme: 'arnaques',
		readingTime: 7,
		coverLabel: 'crypto volées, la vérité',
		body: `
<p>Après un vol de cryptomonnaies, la recherche d’aide est immédiate. C’est aussi un marché très rentable pour les escrocs, qui rachètent des listes de victimes et promettent une récupération moyennant un acompte.</p>

<h2>Ce qu’un transfert blockchain permet</h2>

<p>Une transaction confirmée est enregistrée publiquement et ne peut pas être annulée. Il n’existe pas de « service client » de la blockchain, ni de procédure de remboursement. Personne ne peut techniquement inverser un transfert vers une adresse dont vous ne contrôlez pas la clé privée.</p>

<p>Ce qui est possible : suivre les fonds sur la blockchain, documenter les mouvements, et transmettre ces éléments aux autorités ou à un prestataire d’analyse reconnu. Cela peut aider une enquête, mais ne garantit pas un remboursement.</p>

<div class="callout callout--warn"><strong>Signal d’alarme</strong><p>Toute personne qui affirme pouvoir « récupérer » vos fonds en échange d’un paiement anticipé, ou qui vous demande votre phrase de récupération, est un escroc. Sans exception.</p></div>

<h2>Les schémas les plus fréquents</h2>

<ul>
<li><strong>Le faux support.</strong> Un message prétend venir d’un exchange et propose de « débloquer » votre compte contre des frais.</li>
<li><strong>Le hacker repenti.</strong> Une personne affirme avoir piraté votre wallet et propose de rendre les fonds contre une commission.</li>
<li><strong>Le cabinet fantôme.</strong> Un site professionnel imite un cabinet d’enquête, avec des témoignages fabriqués.</li>
<li><strong>La double arnaque.</strong> Après un premier paiement, une « autorité » vous contacte pour récupérer… ce que vous avez déjà perdu.</li>
</ul>

<h2>Les démarches réellement utiles</h2>

<ol>
<li>Conservez toutes les preuves : adresses, transactions, messages, captures horodatées.</li>
<li>Signalez les faits sur la plateforme officielle de signalement des escroqueries.</li>
<li>Déposez plainte : les enquêtes sur les flux crypto existent, mais elles nécessitent une procédure.</li>
<li>Prévenez la plateforme concernée si un exchange est impliqué, pour qu’elle bloque les comptes liés.</li>
<li>Ne payez plus rien, et ne communiquez plus aucune information personnelle.</li>
</ol>

<h2>Réduire le risque pour la suite</h2>

<p>Un portefeuille matériel ne protège que si la phrase de récupération reste hors ligne. Aucune saisie de cette phrase sur un site, un formulaire ou un « outil de vérification » n’est légitime. Vérifiez les adresses de destination, méfiez-vous des liens sponsorisés et n’installez jamais une extension de navigateur proposée par un message.</p>

<p>Enfin, considérez que la meilleure protection reste la séparation : un portefeuille pour les montants importants, jamais connecté, et un autre pour les usages courants.</p>
`
	},
	{
		slug: 'sauvegardes-3-2-1-expliquees',
		title: 'Sauvegardes 3-2-1 : la règle qui sauve les entreprises',
		description:
			'Rançongiciel, erreur humaine, panne matérielle : la sauvegarde est la seule mesure qui garantit la reprise. Comment appliquer la règle 3-2-1 sans budget démesuré.',
		date: '2026-10-05',
		theme: 'entreprise',
		readingTime: 8,
		coverLabel: 'sauvegardes 3-2-1',
		body: `
<p>La plupart des incidents graves ne se terminent pas par une perte de données parce que la sauvegarde n’existait pas, mais parce qu’elle n’était pas restaurable. Une sauvegarde non testée est une hypothèse, pas une protection.</p>

<h2>La règle en une phrase</h2>

<p><strong>Trois copies</strong> des données, sur <strong>deux supports différents</strong>, dont <strong>une hors site</strong>. L’objectif est simple : qu’un seul incident ne puisse pas détruire toutes les copies en même temps.</p>

<h2>Pourquoi trois copies</h2>

<p>La copie de production et une sauvegarde ne suffisent pas : un rançongiciel qui chiffre le serveur peut aussi atteindre le disque de sauvegarde connecté. La troisième copie, souvent hors ligne ou immuable, permet de repartir.</p>

<h2>Ce que « hors site » veut dire aujourd’hui</h2>

<p>Un stockage cloud peut convenir, à condition qu’il soit dans un compte distinct, avec des identifiants différents et, idéalement, une protection contre la suppression. Un espace de sauvegarde accessible avec le même compte administrateur que la production n’est pas une vraie protection.</p>

<div class="callout"><strong>Le point clé</strong><p>Une sauvegarde immuable ou hors ligne pendant une fenêtre définie empêche un attaquant de la chiffrer ou de la supprimer, même s’il obtient les droits d’administration.</p></div>

<h2>Les questions à trancher</h2>

<ul>
<li><strong>Que sauvegarde-t-on ?</strong> Données métier, configurations, annuaires, mais aussi les procédures nécessaires pour redémarrer.</li>
<li><strong>À quelle fréquence ?</strong> Elle dépend de la quantité de travail acceptable à perdre.</li>
<li><strong>Combien de temps conserve-t-on ?</strong> Une rétention trop courte ne protège pas d’une compromission découverte tardivement.</li>
<li><strong>Qui peut restaurer ?</strong> Une personne absente ou un compte désactivé ne doit pas bloquer la reprise.</li>
</ul>

<h2>Tester, vraiment</h2>

<p>Un test de restauration utile ne consiste pas à vérifier que le fichier existe. Il faut restaurer sur un environnement isolé, mesurer le temps nécessaire, vérifier l’intégrité des données et documenter la procédure. Faites-le au moins une fois par trimestre, et après tout changement majeur d’infrastructure.</p>

<h2>Le facteur humain</h2>

<p>Les erreurs de manipulation et les suppressions accidentelles restent fréquentes. Une corbeille, des versions précédentes et une procédure claire de restauration à la demande réduisent considérablement l’impact.</p>

<h2>Un plan, pas seulement une copie</h2>

<p>La sauvegarde s’inscrit dans un plan de reprise : qui décide, qui exécute, dans quel ordre, avec quels moyens de communication si la messagerie est indisponible. Ce plan doit tenir sur quelques pages et être connu de plus d’une personne.</p>

<div class="callout callout--warn"><strong>Erreur classique</strong><p>Stocker les identifiants de sauvegarde dans le même gestionnaire que les comptes de production, sans second administrateur. En cas de compromission, l’attaquant dispose de tout.</p></div>
`
	}
];

export function getArticle(slug: string): Article | undefined {
	return articles.find((article) => article.slug === slug);
}

export function themeLabel(id: ThemeId): string {
	return themes.find((theme) => theme.id === id)?.label ?? id;
}

export function sortedArticles(): Article[] {
	return [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function relatedArticles(slug: string, limit = 3): Article[] {
	const current = getArticle(slug);
	if (!current) return sortedArticles().slice(0, limit);

	const sameTheme = sortedArticles().filter(
		(article) => article.slug !== slug && article.theme === current.theme
	);
	const others = sortedArticles().filter(
		(article) => article.slug !== slug && article.theme !== current.theme
	);

	return [...sameTheme, ...others].slice(0, limit);
}

export function formatDate(iso: string): string {
	return new Intl.DateTimeFormat('fr-FR', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(iso + 'T00:00:00Z'));
}

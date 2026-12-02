# Projet : site « Kula Mbuzi à Kitutu Miami »

**Client :** Les jeunes de Kamituga
**Version actuelle :** V2.11 (démo à montrer au client avant paiement)
**Mise à jour :** 2 décembre 2026

---

## 0. Structure des fichiers (depuis V2.2, mise à jour V2.4)

```
index.html          structure de la page (le texte, les sections)   ≈ 26 Ko
assets/              toutes les photos, à plat (pas de sous-dossier) :
                      hero.jpg (couverture), lieu-1.jpg, lieu-1-mini.jpg, lieu-2.jpg, lieu-2-mini.jpg (galerie),
                      manitoux-fashion.jpg, jason-mulonda.jpg, mathieu-77.jpg, platy-platos.jpg,
                      fortye.jpg, jay-kuntakite.jpg, vick-maestro.jpg (responsables, 220 x 220, ≈ 10 Ko)
css/                le style, un fichier par partie
js/                 les scripts, un fichier par partie
PROJET.md           ce fichier
```

**Quel fichier envoyer à Claude selon ce qu'on change** (pour économiser les quotas : ne joindre que celui-là) :

| Je veux changer… | Fichier à envoyer |
|---|---|
| Un texte, un numéro, un lien, une section | `index.html` |
| Couleurs de base, polices, largeur | `css/01-base.css` |
| Menu du haut, boutons | `css/02-entete-boutons.css` |
| Planche en bois, titres, fonds des sections | `css/03-titres-fonds.css` |
| Palmiers | `css/04-palmiers.css` + `js/01-outils-palmiers.js` |
| Première page (photo, compte à rebours, infos) | `css/05-accueil.css` |
| L'ambiance (photos nourriture et boissons, depuis V2.9) | `css/18-ambiance-photos.css` + `index.html` (section `#ambiance`) ; `css/06-ambiance.css` et `js/03-ambiance.js` ne servent plus qu'au dessin de secours |
| Programme (frise des 3 jours) | `css/07-programme.css` |
| Le trajet (carte) | `css/08-trajet.css` + `js/04-carte-trajet.js` |
| Tout est compris | `css/09-inclus.css` |
| Participation, bouton Réserver | `css/10-paiement-reserver.css` + `js/06-menu-reserver-partage.js` |
| Responsables, questions, contact, pied de page | `css/11-equipe-faq-contact-pied.css` |
| Bandeau du haut (menu, sur téléphone et PC) | `css/02-entete-boutons.css` + `index.html` (balise `<header class="top">`) + `js/08-bandeau-actif.js` |
| Ancienne barre d'onglets du bas | supprimée en V2.4 : `css/12-barre-onglets-mobile.css` ne contient plus qu'une ligne (fichier supprimable) |
| Galerie photo | `index.html` (section `#galerie`) + `css/06-ambiance.css` + `js/08-bandeau-actif.js` + `js/07-navigation-mobile.js` + photos dans `assets/` (le site cherche aussi dans `assets/galerie/`) |
| Retour à l'accueil qui garde la place | `js/08-bandeau-actif.js` + `js/07-navigation-mobile.js` |
| Mouvement des palmiers, allègement pour vieux téléphones | `css/04-palmiers.css` + `css/14-contact-partage-animations.css` |
| Tailles de texte et espaces (version minimale) | `css/13-ajustements-taille.css` (`css/15` et `css/16` n'existent pas dans le projet, leurs liens ont été retirés en V2.8) |
| Navigation du téléphone (tuiles, retour, écrans) | `css/17-mobile-application.css` + `js/07-navigation-mobile.js` + les tuiles dans `index.html` (section `#menu`) |
| Cartes contact, partage, animations réduites | `css/14-contact-partage-animations.css` |
| Décor dessiné de la première page | `js/02-decor-accueil.js` |
| Compte à rebours, photo de couverture | `js/05-photo-compte-a-rebours.js` ; **la date et l'heure de départ sont dans `js/01-outils-palmiers.js`** (variable `DEPART`) |

**Ordre important** : les fichiers CSS sont chargés dans l'ordre des numéros (le dernier gagne en cas de conflit). Les fichiers JS aussi : `js/01-outils-palmiers.js` doit rester en premier, les autres s'en servent.

---

## 1. Où on en est

Le site est une page unique, **découpée en petits fichiers** (voir « Structure des fichiers » ci-dessous), sans installation. Il s'ouvre directement dans un navigateur et se met en ligne sur n'importe quel hébergement gratuit (Netlify, Vercel, GitHub Pages, Cloudflare Pages) : il faut mettre en ligne **le dossier entier**.

**Pas d'inscription sur le site** (décision du 01/12/2026). Les gens contactent les organisateurs et remettent leur participation au trésorier.

### Ce qui est dans la V1.7
| Section | Contenu | Source |
|---|---|---|
| Entête | Bandeau du haut sur ordinateur **et** sur téléphone (depuis V2.4). Plus de nom ni de date en haut (la page d'accueil les montre déjà). Sur téléphone : 4 liens seulement (Accueil, Programme, Trajet, Contact) sur une ligne, en simple texte ; sur PC : tous les liens + bouton Réserver | Design |
| Première page | **Photo de couverture** (provisoire, voir ci-dessous) avec voile de couleur ; si la photo ne charge pas, le décor dessiné (ciel, nuages, forêt) prend le relais. Ambiance Miami : toits rouges, palmes qui bougent doucement, planche en bois « KULA MBUZI à Kitutu Miami », bandeau « SORTIE », « Les jeunes de Kamituga », **compte à rebours**, 3 cartes (date, lieu, participation) | Affiches |
| **L'ambiance (nouveau)** | Trois filles illustrées (tenues d'été, lunettes, chapeau) avec des cocktails sous le soleil, et 4 cartes boissons : Soleil levant, Menthe & citron vert, Noix de coco, Rose tropical | Demande du client |
| Programme provisoire | Frise de 3 jours : 24/12 (rouge), 25/12 (vert), 26/12 (bleu) | Affiche 1 |
| Le trajet | Carte illustrée **Kamituga → Elila piscine (Kitutu)** avec route animée, trois étapes 24/12, 25/12, 26/12, distance à vol d'oiseau (≈ 28 km), boutons « Itinéraire Google Maps » et « OpenStreetMap » | Demande du client |
| Tout est compris | Transport aller-retour, logement (hôtel), chakula, kinwaji kwa wote | Affiche 1 |
| Participation 150 000 FC | NB sur le paiement petit à petit, **bouton Réserver** (WhatsApp),  | Affiche 1 |
| Questions | 6 questions fréquentes | Affiches |
| Contact | 2 numéros avec boutons **Appeler** et **WhatsApp**, partage de la page sur WhatsApp, copie du lien | Affiche 1 |

### Design premium (depuis V1.2), version claire (V1.4)
- **Couleurs vives (V1.5)** : sections en dégradés turquoise et corail-rose (style Miami), cartes en verre clair, textes foncés, accents rose et or, pied de page violet. La V1.4 (fond crème) était trop blanche.
- **Téléphone d'abord** : (la barre d'onglets flottante du bas a été remplacée en V2.4 par le bandeau du haut) ancienne barre en bas de l'écran (Accueil, Programme, Inclus, Paiement, Contact) qui met en avant la section où on est, grands boutons faciles à toucher, texte lisible, rien qui dépasse sur les côtés, respect des zones de l'écran (encoche, barre du bas).
- **Ordinateur** : menu en haut, programme sur 3 colonnes avec une ligne qui relie les 3 jours, cartes « verre » côte à côte, première page plus large avec le compte à rebours à côté du texte.
- **Finitions** : planche en bois avec grain, cartes en verre flou, reflets dorés, ombres douces, palmes et nuages animés (désactivés si l'appareil demande moins d'animations), apparition en douceur de la première page.
- Le décor (palmes, forêt, maisons) est dessiné en code. Les palmes restent par-dessus la photo de couverture. Le reste du décor (ciel, nuages, forêt) ne s'affiche que si la photo est absente.

### Photos (dossier `assets/`)
- `assets/hero.jpg` (≈ 240 Ko) : photo de couverture, réduite pour charger vite avec peu de réseau. Depuis V2.2 elle n'est **plus** collée dans `index.html` : `index.html` la charge depuis `assets/hero.jpg`. L'aperçu intégré de Claude ne l'affichera donc pas, mais le site ouvert dans un navigateur, oui.
- **Photo provisoire** : paysage de Raihan N Aziz (Unsplash, usage libre, crédit affiché en bas de page). Elle ne vient pas de Kitutu : ne pas la présenter comme telle. À remplacer par une vraie photo d'Elila piscine, de Kitutu ou des jeunes de Kamituga (avec leur accord).
- Pour changer la photo : m'envoyer la nouvelle, je la réduis, je la range dans `assets/` et je la réintègre dans `index.html`. Penser à retirer la ligne de crédit en bas de page.
- Aperçu de partage WhatsApp avec image : après la mise en ligne, ajouter la balise `og:image` avec l'adresse complète de l'image (une adresse relative ne marche pas).

---

## 2. Base de données : en as-tu besoin ?

**Pour cette version : non.** Sans inscription, il n'y a rien à enregistrer. Tout est calculé dans le navigateur (compte à rebours, plan de versements, progression).

**Elle ne serait utile que si le client demande plus tard :**
- une **liste des participants** consultable par les organisateurs ;
- un **suivi des paiements** (qui a payé combien, qui doit encore) ;
- un **compteur public** « 37 personnes confirmées » ;
- un **espace admin** protégé par mot de passe.

Options, de la plus simple à la plus complète :
1. **Google Sheets + Apps Script** : gratuit, le trésorier voit tout dans un tableau qu'il connaît déjà.
2. **Supabase** (base PostgreSQL gratuite) ou **Firebase** : plus propre pour un vrai espace admin.
3. **Backend maison** (Node + base de données) : trop lourd pour ce projet.

---

## 3. Options à ajouter pour impressionner le client

**Effet « waouh » rapide**
- [x] Compte à rebours (fait)
- [x] Frise du programme (fait)
- [x] Planificateur de versements + progression (fait)
- [x] Boutons Appeler / WhatsApp et partage WhatsApp (fait)
- [x] Barre d'onglets mobile (fait, remplacée en V2.4 par le bandeau du haut)
- [x] **Galerie photo** (V2.5) : 2 photos du lieu pour l'instant, dans `assets/` (version complète + `-mini` pour la grille). Pour en ajouter : copier la photo et sa mini dans ce dossier et ajouter une ligne `<li>` dans `<ul class="gallery">` de `index.html`. Les photos ont été passées en HD par l'utilisateur.
- [ ] ~~**Version Swahili / Français**~~ (écartée par l'utilisateur le 02/12/2026)
- [ ] **Affiches à télécharger** (les deux affiches en image)
- [ ] **Lecteur de musique d'ambiance** (optionnel, coupé par défaut)
- [x] **Carte / itinéraire** vers Elila piscine (fait en V1.3, à ajuster avec les nouvelles instructions du client)

**Effet « sérieux et professionnel »**
- [ ] Nom de domaine personnalisé (par exemple `kulambuzi.com`)
- [ ] Suivi des paiements et page admin pour le trésorier (demande une base de données)

---

## 4. Points à confirmer avec le client

Je n'ai rien inventé sur ces points. Ils sont écrits comme « à annoncer » dans le site.

1. **Qui est le trésorier** et quel numéro appeler pour lui remettre l'argent. Le site affiche juste « Contact 1 » et « Contact 2 » (les deux numéros de l'affiche).
2. **Heure et lieu de départ** le 24/12 et le 26/12. Départ de Kamituga le 24/12 **à 8 h** (confirmé le 02/12/2026) ; lieu de rendez-vous et heure du retour encore à confirmer.
3. **Date limite de paiement** (il n'y en a pas sur les affiches).
4. **Nom de l'hôtel** et nombre de places.
5. **Moyens de paiement** acceptés (Mobile Money, cash, ...).
6. **Photos** à utiliser : vraies photos d'Elila piscine, de Kitutu, des éditions passées ou des jeunes (les deux affiches semblent générées par IA). La photo de couverture actuelle est provisoire.
7. **Alcool et âge du public** : les affiches montrent du champagne. Sur le site, les cocktails dessinés sont des boissons tropicales sans mention d'alcool (« Kinwaji kwa wote », carte à annoncer). À confirmer selon l'âge des participants (mineurs ?) : on peut les présenter comme des cocktails sans alcool.
7 ter. **Photos d'ambiance (V2.9)** : prendre des photos libres de droits (Unsplash, Pexels) ou, mieux, de vrais plats et boissons de Kamituga. Éviter les photos qui montrent des visages reconnaissables sans accord.
7 bis. **Photos de vraies personnes** : les filles de la section « L'ambiance » sont des illustrations originales, pas de vraies personnes. Pour de vraies photos de mannequins ou de participantes, il faut leur accord écrit (droit à l'image).
8. Orthographe : les affiches écrivent « Les jeune de Kamituga ». J'ai corrigé en « Les jeunes ».

---

### À savoir sur la carte (V1.8)
- **Vrai itinéraire** (capture Google Maps du client) : Kamituga → « KITUTU pont KAMALA », P497+MP, Mwenga, **67,6 km, 1 h 34 min par la N2** (remplacé le 02/12/2026 par **45 km**, durée retirée : voir V2.7).
- Le dessin suit la forme de cet itinéraire (villages : Kikamba, Itula, Mukulungu, Matebo, Kabilongo, Bionga). **Il est simplifié et pas à l'échelle.**
- L'ancienne carte utilisait des coordonnées trouvées en ligne (≈ 28 km à vol d'oiseau, Kitutu au sud-sud-ouest) : **elles étaient fausses**, retirées.
- **Elila piscine** : pas de position exacte. L'arrivée est le point « pont Kamala » ; à confirmer avec le client si la piscine est au même endroit.
- Boutons : « Itinéraire Google Maps » (Kamituga → pont Kamala) et « Voir le lieu ». Le bouton OpenStreetMap est retiré (pas de coordonnées fiables).
- Pas de vraie carte embarquée (bloquée dans l'aperçu, lourde sur téléphone).

---

## 4 bis. Tester sans Android Studio (forfait de 2 Go)

L'émulateur Android (Android Studio, extension Caspian Emulator) pèse plusieurs Go : trop lourd. Solutions légères :
1. **Mode téléphone du navigateur** : F12 puis Ctrl+Maj+M (Edge ou Firefox suffisent, Chrome n'est pas obligatoire).
2. **Extension Live Server** dans VS Code (« Go Live ») : la page se met à jour à chaque sauvegarde.
3. **Vrai téléphone sans data** : partage de connexion Wi-Fi du PC, puis `http://<adresse IPv4 du PC>:5500` sur le téléphone.

Téléphone de test de l'utilisateur : iPhone 6S (iOS 15 au maximum). Garder les effets légers (pas de flou en verre, animations simples). Le réglage iPhone « Réduire les animations » coupe volontairement les mouvements du site.

---

## 5. Comment mettre le site en ligne (gratuit)

**GitHub Pages (choix actuel de l'utilisateur, 02/12/2026)** : tous les sites clients dans un seul dépôt, un dossier par site (ici le dépôt `kula-mbuzi` ; adresse du type `pseudo.github.io/kula-mbuzi/`). Avec un compte gratuit le dépôt est public : les démos sont visibles par tous. Les chemins doivent rester relatifs (`css/…`, pas `/css/…`). Après chaque envoi, compter 1 à 10 minutes ; le téléphone garde les anciennes versions en cache : changer le numéro `?v=2.7` dans `index.html` pour forcer le rechargement.

**Netlify Drop** (autre option) : va sur `app.netlify.com/drop`, glisse **le dossier entier** (avec `index.html`, `css/`, `js/` et `assets/`), tu obtiens un lien en quelques secondes.

Autres options : GitHub Pages, Vercel, Cloudflare Pages.

Une fois en ligne, le bouton « Partager sur WhatsApp » et « Copier le lien » utilisent l'adresse du site.

---

## 5 bis. Journal des versions

| Version | Date | Changement |
|---|---|---|
| V1 | 01/12/2026 | Première version : page complète, design sombre sobre, inscription par WhatsApp |
| V1.1 | 01/12/2026 | Refonte du design : première page « Miami » (palmiers, ciel, forêt, planche en bois) comme sur l'affiche |
| V1.2 | 01/12/2026 | **Inscription supprimée.** Design plus premium. Pensé téléphone d'abord (barre d'onglets en bas) et adapté à l'ordinateur. Frise du programme. Boutons Appeler / WhatsApp. Plus de numéro de trésorier supposé. |
| V1.3 | 01/12/2026 | **Carte du trajet Kamituga → Elila piscine** ajoutée (section « Le trajet », onglet « Trajet » sur téléphone). La carte est dessinée en code, sans service externe. |
| V2.1 | 01/12/2026 | **Texte officiel des organisateurs intégré** : lieu = hôtel d'Elila Beach (Kitutu Miami), programme (accueil et photos / mangeons et buvons ensemble / retour à Kamituga city), « provisoire » retiré. **Nouvelle section « Les responsables »** (7 personnes, initiales en attendant les photos). Trésorier nommé : Platy Platos. Planche en bois restaurée (supprimée par erreur en V2.0). |
| V2.0 | 01/12/2026 | **Bouton « Réserver » mis en avant** : grand bouton en premier sur la première page, bouton flottant visible pendant toute la visite (caché sur la première page et dans la section Participation), bouton dans le menu ordinateur. **Textes internes retirés** (note « Illustrations… carte à annoncer », légende de la carte, mention « estimation Google Maps », crédit photo, ligne « Ambiance • Partage »). **Option « Où j'en suis ? » supprimée.** Commentaires du code retirés (la version est destinée aux organisateurs). |
| V1.9 | 01/12/2026 | **Bouton « Réserver »** (WhatsApp, message déjà écrit, contact 1, lien de secours vers le contact 2) dans la section Participation et sur la première page. **Planificateur de versements supprimé** (la progression « Où j'en suis ? » reste). Finitions du texte (retours à la ligne équilibrés, interligne). La proposition B (design sobre) est écartée. |
| V1.8 | 01/12/2026 | **Carte mise à jour avec le vrai itinéraire** (N2, 67,6 km, 1 h 34). Tracé redessiné, villages ajoutés, liens Google Maps corrigés, bouton OpenStreetMap remplacé par « Voir le lieu ». Textes « descend / remonte » corrigés. |
| V2.10 | 02/12/2026 | **Anciens dessins effacés** de « L'ambiance » : la fille illustrée est cachée (`#scene` en `display:none` dans `css/18`, l'élément reste dans `index.html` pour `js/03-ambiance.js`) et les cartes boissons dessinées (Soleil levant, Noix de coco, Rose tropical) sont retirées de `index.html`. Il reste la carte « Menthe & citron vert » avec sa photo, centrée. Pour ajouter une boisson : copier une ligne `<li class="drink">` avec `<img src="assets/….jpg">` (480 x 640). Fichiers : `index.html`, `css/18-ambiance-photos.css`. |
| V2.11 | 02/12/2026 | **La fille illustrée revient** (`<figure class="scene">` d'origine remise dans `index.html`, plus cachée). **Nourriture et boisson sur une même rangée** de 3 photos verticales (3:4) : Brochettes, Grillades, Menthe & citron vert. Les 3 photos sont recadrées en 480 x 640 (≈ 35 à 55 Ko chacune). Plus de cartes boissons dessinées. Fichiers : `index.html`, `css/18-ambiance-photos.css`, `assets/ambiance-brochettes.jpg`, `ambiance-grillades.jpg` (nouveau recadrage). |
| V2.9 | 02/12/2026 | **L'ambiance en vraies photos** : les 3 filles illustrées sont remplacées par 2 photos de nourriture (Brochettes, Grillades ; `ambiance-brochettes.jpg` et `ambiance-grillades.jpg`, 800 x 600, ≈ 120 et 65 Ko) et la carte « Menthe & citron vert » reçoit sa photo (`ambiance-mojito.jpg`, 480 x 640, ≈ 28 Ko). Photos Unsplash fournies par l'utilisateur (z-grills-australia, muha-ajjan, mae-mu). Encore sans photo (le dessin reste) : Soleil levant (`ambiance-soleil-levant.jpg`), Noix de coco (`ambiance-coco.jpg`), Rose tropical (`ambiance-rose.jpg`), 480 x 640. **Si une photo manque, le dessin de la boisson reste affiché et la case nourriture reste en dégradé** : rien ne casse. Nouveau fichier `css/18-ambiance-photos.css`. `<svg id="scene">` gardé caché et vide pour que `js/03-ambiance.js` ne plante pas. Texte d'introduction : « Chakula, kula mbuzi et boissons fraîches… ». |
| V2.8 | 02/12/2026 | **Palmiers revenus** : les 3 palmiers retournés (haut droite, bas gauche, bas droite) sortaient de l'écran, car le retournement se faisait autour du coin ; correctif dans `css/04-palmiers.css` (décalage de -100% dans les transformations et les animations `sway-*`). **Compte à rebours** gardé, réglé sur le 24/12/2026 à 8 h (`DEPART` dans `js/01-outils-palmiers.js`). **Carte du trajet** : design et animation gardés, seulement les villages changés dans `js/04-carte-trajet.js` : Kamituga, Luliba, Lutunda, Mazozo, Bigombe, Sugulu, Mitobo, Nyamibungu, Kitutu ; « 67,6 km · 1 h 34 » devient « 45 km ». Liens vers `css/15-…` et `css/16-…` retirés de `index.html` (fichiers inexistants). Dans `index.html`, aucun changement visible autre que ces liens. |
| V2.7 | 02/12/2026 | **Tuile « Galerie » spéciale** : en premier sur l'accueil, pleine largeur, dégradé orange-rose, pastille « À voir », aperçu de 2 photos (`css/17`, `index.html`). **Navigation** : `js/07-navigation-mobile.js` lit maintenant la liste des écrans dans les sections de la page (avant : liste écrite à la main, la galerie renvoyait à l'accueil quand l'ancien fichier était en cache). **Anti-cache** : `?v=2.7` ajouté à tous les fichiers CSS et JS dans `index.html`. **Galerie** : plus de chargement différé (`loading="lazy"` retiré), case « Photo bientôt » si une photo manque, essai automatique de `assets/` si `assets/galerie/` est vide, repli sur la petite photo si la grande manque, vignettes réduites sur PC (`css/06`), diagnostic en ouvrant le site avec `?debug=1` (`js/08`). **Départ à 8 h** (étape 24/12, programme, FAQ), **distance 45 km** (durée retirée), ligne « Étapes : Kamituga, Luliba, Lutunda, Mazozo, Bigombe, Sugulu, Mitobo, Nyamibungu, Kitutu » dans le cadre de distance. **Photos des 7 responsables** (cercles, `css/11` : `object-position`). Photos rangées à plat dans `assets/`. Tentatives annulées à la demande de l'utilisateur : date fixe à la place du compte à rebours, carte des étapes redessinée en statique : le compte à rebours et la carte d'origine sont conservés. |
| V2.6 | 02/12/2026 | **PC comme le téléphone** : plus de longue page qui défile. L'accueil montre les 9 tuiles (3 colonnes), chaque section s'ouvre seule, le bandeau du haut garde tous ses liens (Accueil, Ambiance, Galerie, Programme, Trajet, Inclus, Paiement, Questions, Responsables, Contact, Réserver) et souligne la section ouverte. `js/07-navigation-mobile.js` n'est plus limité aux petits écrans. |
| V2.5 | 02/12/2026 | **Galerie photo** : nouvelle section « Galerie » (tuile « Photos du lieu » sur l'accueil téléphone, lien dans le menu PC), grille de photos, appui = affichage en grand avec flèches, glissement et croix pour fermer (`js/08-bandeau-actif.js`, style dans `css/06-ambiance.css`). `js/07-navigation-mobile.js` connaît le nouvel écran « galerie ». Neuvième tuile : la dernière (Contact) prend toute la largeur. |
| V2.4 | 02/12/2026 | **Bandeau du haut aussi sur téléphone** à la place de la barre du bas (4 liens : Accueil, Programme, Trajet, Contact ; textes simples, sans cadres, une seule ligne ; liens Ambiance, Inclus, Paiement, Questions, Responsables et bouton Réserver réservés au PC, accessibles par les tuiles). Section ouverte soulignée (`js/08-bandeau-actif.js`). Barre du bas et barre « Accueil » cachées. Bouton vert flottant descendu en bas. **Retour à l'accueil** : on retrouve la place où on avait appuyé (avant : retour tout en haut). **Palmiers** : mouvement du palmier entier, plus ample et plus fluide ; flou « verre » des cartes retiré sur téléphone (vieux iPhone 6S). Ligne « Kula mbuzi en swahili : manger la chèvre » retirée de la première page. |
| V2.3 | 01/12/2026 | **Téléphone : le site fonctionne comme une application.** L'accueil montre 8 tuiles (Programme, Trajet, Tout est compris, Participation, Ambiance, Questions, Responsables, Contact) ; chaque section s'ouvre seule sur tout l'écran, avec un bouton « Accueil » en haut. Le bouton retour du téléphone et les liens directs (`#contact`) marchent. Textes plus petits et boîtes plus compactes (`css/16`). **Le PC ne change pas.** |
| V2.2 | 01/12/2026 | **Projet découpé en fichiers** pour économiser les quotas : photo sortie en `assets/hero.jpg` (elle pesait 326 Ko sur 400 Ko dans `index.html`), CSS en 14 fichiers, JS en 6 fichiers. Aucun changement visible sur le site. |
| V1.7 | 01/12/2026 | **Design plus minimal** : textes plus petits (échelle réduite, titres de la première page environ deux fois plus petits), espaces réduits, ligne « Ambiance • Partage • Kula Mbuzi » retirée. **Entête allégée** : plus de « Kula Mbuzi » ni de date en haut (menu seulement, sur ordinateur). **Photo intégrée à `index.html`** : l'aperçu Claude ne charge que ce fichier et n'affichait pas la photo du dossier `assets/`. Le site redevient un seul fichier. |
| V1.6 | 01/12/2026 | **Photo de couverture** en fond de première page (dossier `assets/`, deux tailles allégées, voile de couleur, palmes gardées, repli sur le décor dessiné si l'image manque). Crédit photo en bas de page. Le site n'est plus un seul fichier : il faut mettre en ligne le dossier. |
| V1.5 | 01/12/2026 | **Couleurs vives** (turquoise, corail, rose) à la place du fond crème. **Nouvelle section « L'ambiance »** : trois filles illustrées et quatre cocktails dessinés en code (sans image à charger). Lien « Ambiance » dans le menu. |
| V1.4 | 01/12/2026 | **Design plus clair et ambiant** (fond crème et menthe, cartes blanches, accents dorés). **Corrections techniques** : `<!doctype html>`, langue, encodage, balise `viewport` (affichage correct sur téléphone), aperçu de partage WhatsApp (titre et description), icône d'onglet. Carte du trajet inchangée : nouvelles instructions du client à venir. |

---

## 6. Prochaine étape proposée

Dis-moi ce que tu veux en premier (voir aussi la section 8) :
1. Vérifier la **galerie** sur le téléphone après la mise en ligne
2. **Affiches à télécharger**
3. Un **nom de domaine** et la mise en ligne

(La version Swahili / Français est écartée.)

---

## 7. Pour la facturation

Sans te dire quoi faire sur le prix : tu peux séparer en deux offres, la **V1 vitrine** (ce qui est fait) et une **V2 avec base de données et suivi des paiements** (plus de travail, donc plus cher). Ça permet au client de payer la V1 maintenant et de décider ensuite pour la V2.


**À venir (envoyés par le client) :** cocktails (à mettre dans « L'ambiance »), liste des organisateurs et leurs photos (accord de chaque personne nécessaire). Le crédit de la photo de couverture a été retiré du site à la demande du client (la photo Unsplash est libre de droits, mais elle reste provisoire).


---

## 8. Reprise : état au 2 décembre 2026

### Responsables (7 photos faites)
| Poste | Nom | Fichier dans `assets/` |
|---|---|---|
| Président | Manitoux Fashion | `manitoux-fashion.jpg` |
| Vice-président | Jason Mulonda | `jason-mulonda.jpg` |
| Secrétaire | Mathieu 7.7 | `mathieu-77.jpg` |
| Trésorier | Platy Platos | `platy-platos.jpg` |
| Chargé de marketing | Fortyé | `fortye.jpg` |
| Chargé de la discipline | Jay Kuntakite Detais | `jay-kuntakite.jpg` |
| Conseil | Vick Maestro | `vick-maestro.jpg` |

Si une photo manque dans `assets/`, les initiales restent affichées. Photos recadrées en rond sur le visage, 220 x 220, ≈ 10 Ko : pour une nouvelle photo, l'envoyer à Claude avec le nom du responsable.

### Fichiers à mettre sur GitHub (séries du 02/12/2026)
- Série V2.7 : `index.html`, `css/06-ambiance.css`, `css/11-equipe-faq-contact-pied.css`, `css/17-mobile-application.css`, `js/07-navigation-mobile.js`, `js/08-bandeau-actif.js`, plus dans `assets/` les 7 photos de responsables et `lieu-1`, `lieu-1-mini`, `lieu-2`, `lieu-2-mini`.
- Série V2.8 : `index.html`, `css/04-palmiers.css`, `js/01-outils-palmiers.js`, `js/04-carte-trajet.js`.
- `css/05-accueil.css` et `css/08-trajet.css` restent comme à l'origine.

### Série V2.9 (ambiance en photos)
`index.html`, `css/18-ambiance-photos.css`, et dans `assets/` les 3 photos `ambiance-brochettes.jpg`, `ambiance-grillades.jpg`, `ambiance-mojito.jpg` (≈ 210 Ko au total).

### Réglé en V2.8
- Palmiers disparus (voir journal V2.8).
- Compte à rebours sur le 24/12 à 8 h.
- Villages sur la carte, sans changer son design ni son animation.

### À faire (en attente)
1. **Galerie sur iPhone 6S** : à confirmer après mise en ligne des séries V2.7 et V2.8. Si elle reste vide, ouvrir le site avec `?debug=1` à la fin de l'adresse et envoyer une capture du cadre noir.
2. Vérifier sur le téléphone les palmiers du bas de l'accueil et la carte (étiquettes lisibles).
3. Photos du lieu à envoyer par le client (galerie), cocktails, affiches à télécharger, nom de domaine.
4. Règle de travail : après chaque modification, fournir un `PROJET.md` à jour (demande de l'utilisateur du 02/12/2026).

### Notes du 02/12/2026
- **Aperçu dans Claude** : une page d'aperçu autonome du site est publiée dans Claude (photos de couverture et de galerie, décor de l'accueil et dessins de l'ambiance absents, car `js/02`, `js/03`, `js/06` et ces photos n'ont pas été fournis). Pour voir le site complet, l'ouvrir en ligne.
- **GitHub Actions** : quand on envoie les fichiers un par un, chaque envoi lance une mise en ligne et la précédente est annulée (point d'exclamation dans l'onglet Actions). Ce n'est pas une erreur : seule la dernière mise en ligne compte. Pour l'éviter, envoyer tous les fichiers en une seule fois (Add file, Upload files, un seul Commit changes). Si la dernière mise en ligne reste en échec, utiliser Re-run all jobs ; vérifier aussi Settings, Pages, Source : branche `main`, dossier `/ (root)`.
- **Carte du trajet** (validée par l'utilisateur) : 9 étapes dans l'ordre Kamituga, Luliba, Lutunda, Mazozo, Bigombe, Sugulu, Mitobo, Nyamibungu, Kitutu ; distance 45 km.

### Pour reprendre dans une nouvelle conversation
Envoyer ce fichier `PROJET.md`, puis seulement les fichiers à modifier (voir le tableau de la section 0). Ne jamais renvoyer tout le dossier : forfait de 2 Go.

# Projet : site « Kula Mbuzi à Kitutu Miami »

**Client :** Les jeunes de Kamituga
**Version actuelle :** V2.6 (démo à montrer au client avant paiement)
**Mise à jour :** 2 décembre 2026

---

## 0. Structure des fichiers (depuis V2.2, mise à jour V2.4)

```
index.html          structure de la page (le texte, les sections)   ≈ 26 Ko
assets/hero.jpg     photo de couverture (fichier image à part)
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
| L'ambiance (filles, boissons) | `css/06-ambiance.css` + `js/03-ambiance.js` |
| Programme (frise des 3 jours) | `css/07-programme.css` |
| Le trajet (carte) | `css/08-trajet.css` + `js/04-carte-trajet.js` |
| Tout est compris | `css/09-inclus.css` |
| Participation, bouton Réserver | `css/10-paiement-reserver.css` + `js/06-menu-reserver-partage.js` |
| Responsables, questions, contact, pied de page | `css/11-equipe-faq-contact-pied.css` |
| Bandeau du haut (menu, sur téléphone et PC) | `css/02-entete-boutons.css` + `index.html` (balise `<header class="top">`) + `js/08-bandeau-actif.js` |
| Ancienne barre d'onglets du bas | supprimée en V2.4 : `css/12-barre-onglets-mobile.css` ne contient plus qu'une ligne (fichier supprimable) |
| Galerie photo | `index.html` (section `#galerie`) + `css/06-ambiance.css` + `js/08-bandeau-actif.js` + `js/07-navigation-mobile.js` + photos dans `assets/galerie/` |
| Retour à l'accueil qui garde la place | `js/08-bandeau-actif.js` + `js/07-navigation-mobile.js` |
| Mouvement des palmiers, allègement pour vieux téléphones | `css/04-palmiers.css` + `css/14-contact-partage-animations.css` |
| Tailles de texte et espaces (version minimale) | `css/13-ajustements-taille.css` + `css/16-mobile-minimal.css` |
| Navigation du téléphone (tuiles, retour, écrans) | `css/17-mobile-application.css` + `js/07-navigation-mobile.js` + les tuiles dans `index.html` (section `#menu`) |
| Cartes contact, partage, animations réduites | `css/14-contact-partage-animations.css` |
| Décor dessiné de la première page | `js/02-decor-accueil.js` |
| Compte à rebours, photo de couverture | `js/05-photo-compte-a-rebours.js` |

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
- [x] **Galerie photo** (V2.5) : 2 photos du lieu pour l'instant, dans `assets/galerie/` (version complète + `-mini` pour la grille). Pour en ajouter : copier la photo et sa mini dans ce dossier et ajouter une ligne `<li>` dans `<ul class="gallery">` de `index.html`. Les photos ont été passées en HD par l'utilisateur.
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
2. **Heure et lieu de départ** le 24/12 et le 26/12.
3. **Date limite de paiement** (il n'y en a pas sur les affiches).
4. **Nom de l'hôtel** et nombre de places.
5. **Moyens de paiement** acceptés (Mobile Money, cash, ...).
6. **Photos** à utiliser : vraies photos d'Elila piscine, de Kitutu, des éditions passées ou des jeunes (les deux affiches semblent générées par IA). La photo de couverture actuelle est provisoire.
7. **Alcool et âge du public** : les affiches montrent du champagne. Sur le site, les cocktails dessinés sont des boissons tropicales sans mention d'alcool (« Kinwaji kwa wote », carte à annoncer). À confirmer selon l'âge des participants (mineurs ?) : on peut les présenter comme des cocktails sans alcool.
7 bis. **Photos de vraies personnes** : les filles de la section « L'ambiance » sont des illustrations originales, pas de vraies personnes. Pour de vraies photos de mannequins ou de participantes, il faut leur accord écrit (droit à l'image).
8. Orthographe : les affiches écrivent « Les jeune de Kamituga ». J'ai corrigé en « Les jeunes ».

---

### À savoir sur la carte (V1.8)
- **Vrai itinéraire** (capture Google Maps du client) : Kamituga → « KITUTU pont KAMALA », P497+MP, Mwenga, **67,6 km, 1 h 34 min par la N2**.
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

**Netlify Drop** (le plus rapide) : va sur `app.netlify.com/drop`, glisse **le dossier entier** (avec `index.html`, `css/`, `js/` et `assets/`), tu obtiens un lien en quelques secondes.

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

Dis-moi ce que tu veux en premier :
1. **Galerie photo** (envoie-moi les photos du lieu)
2. **Affiches à télécharger**
3. Un **nom de domaine** et la mise en ligne

(La version Swahili / Français est écartée.)

---

## 7. Pour la facturation

Sans te dire quoi faire sur le prix : tu peux séparer en deux offres, la **V1 vitrine** (ce qui est fait) et une **V2 avec base de données et suivi des paiements** (plus de travail, donc plus cher). Ça permet au client de payer la V1 maintenant et de décider ensuite pour la V2.


**À venir (envoyés par le client) :** cocktails (à mettre dans « L'ambiance »), liste des organisateurs et leurs photos (accord de chaque personne nécessaire). Le crédit de la photo de couverture a été retiré du site à la demande du client (la photo Unsplash est libre de droits, mais elle reste provisoire).

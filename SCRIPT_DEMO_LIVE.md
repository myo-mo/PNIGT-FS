# SCRIPT DE DÉMO LIVE — DEFCI-SMART
> Durée cible : 7 minutes chrono. À répéter au moins 3 fois avant le jour J.
> P1 = toi (parle, présente). P2 = ton coéquipier (pilote le clavier/souris).

---

## RÈGLES D'OR AVANT DE COMMENCER

1. **Ouvrir tous les onglets à l'avance**, dans l'ordre d'utilisation, avant que le jury n'entre dans la salle.
2. **Se connecter en avance** sur tous les comptes nécessaires — ne jamais taper un mot de passe devant le jury.
3. **Couper les notifications** (téléphone, ordinateur, Slack, email) sur la machine de démo.
4. **Parler en regardant le jury**, pas l'écran — P2 pilote, P1 raconte.
5. Si un bug survient : **rester calme**, dire "On a une bascule de secours" et passer aux captures d'écran des slides (slide annexe prévue à cet effet).

---

## MINUTAGE GLOBAL

| Séquence | Durée | Qui parle |
|----------|-------|-----------|
| 1. Connexion + Dashboard | 1 min | P1 |
| 2. Création d'un agent (matricule auto) | 1 min 30 | P1 (P2 pilote) |
| 3. Fiche agent complète | 1 min | P1 |
| 4. Workflow de mutation | 1 min 30 | P1 |
| 5. Page publique SIGNAL-CI | 1 min 30 | P2 (relais) |
| 6. Retour dashboard auditeur | 30 sec | P1 |
| **TOTAL** | **7 min** | |

---

## SÉQUENCE 1 — Connexion + Dashboard (1 min)

**Action (P2) :** Onglet déjà ouvert sur `/login`. Se connecter avec le compte DRH.

**Texte à dire (P1) :**
> "Nous sommes connectés en tant que DRH de la Gendarmerie Nationale. Voici le tableau de bord : en un coup d'œil, on voit les 57 000 agents actifs, les mutations en cours, les signalements ouverts, et les départs à la retraite prévus dans les 12 mois. C'est exactement la vision nationale qui manque aujourd'hui aux décideurs des forces de sécurité ivoiriennes."

**Point d'attention :** ne pas s'attarder sur le dashboard — c'est l'écran d'accroche, pas le cœur de la démo.

---

## SÉQUENCE 2 — Création d'un agent avec matricule automatique (1 min 30)

**Action (P2) :** Cliquer sur "Gestion RH" → "Nouvel agent". Remplir rapidement : Nom "DIABATÉ", Prénom "Moussa", Corps "Gendarmerie", Grade "Lieutenant", Date de sortie d'école "2026". Cliquer "Créer".

**Texte à dire (P1) :**
> "Voici le cœur technique de notre projet. Quand un agent sort de l'école de formation, la DRH l'enregistre ici. Regardez ce qui se passe quand je clique sur Créer : le système génère automatiquement un matricule unique — là, GEN-2026-0001. Ce matricule n'est jamais saisi à la main, jamais modifiable, et le système refuse structurellement tout doublon. C'est notre réponse directe au problème des agents fictifs qui gonflent la masse salariale de l'État de plusieurs milliards de FCFA chaque année."

**Point d'attention :** c'est le moment le plus important de toute la démo. Ralentir le débit ici, laisser le jury voir le matricule apparaître à l'écran.

---

## SÉQUENCE 3 — Fiche agent complète (1 min)

**Action (P2) :** Cliquer sur la fiche de l'agent qu'on vient de créer, ou un agent pré-rempli avec plus de données (KOUASSI Jean-Baptiste). Montrer les onglets.

**Texte à dire (P1) :**
> "Voici le dossier numérique complet de l'agent : matricule, grade, unité d'affectation, et — point important pour notre conception — les formations suivies et le salaire net sont déjà intégrés directement ici. Nous avons fait un choix stratégique : plutôt que de construire dix modules à moitié finis, nous avons concentré notre énergie sur un cœur solide, et les modules Formation et Solde deviendront des espaces dédiés complets en version 2."

**Point d'attention :** cette phrase anticipe une question du jury sur la simplification — ne pas la cacher, l'assumer avec confiance.

---

## SÉQUENCE 4 — Workflow de mutation (1 min 30)

**Action (P2) :** Depuis la fiche agent, cliquer "Demander une mutation". Montrer la timeline à 4 étapes (Commandant validé, DRH validé, Direction en attente, Ministre non commencé).

**Texte à dire (P1) :**
> "Aujourd'hui, une mutation prend entre 30 et 90 jours en Côte d'Ivoire, sans aucune traçabilité. Avec DEFCI-SMART, chaque étape est horodatée et commentée : le Commandant a validé le 14 juin, la DRH le 15 juin, et la demande est maintenant chez la Direction. Si je me connecte avec le compte Direction —"

**Action (P2) :** Si possible, basculer sur un compte Direction et cliquer "Valider".

**Texte à dire (P1) (suite) :**
> "— je peux valider cette étape, et la demande passe automatiquement au Ministre. Zéro papier, zéro perte de dossier, traçabilité à 100%."

---

## SÉQUENCE 5 — Page publique SIGNAL-CI (1 min 30)

**Action (P2) :** Ouvrir un nouvel onglet (ou navigation privée) sur `/signal` — **sans être connecté**, pour bien montrer que c'est public.

**Texte à dire (P2 ou P1, à définir) :**
> "Et voici, selon nous, l'innovation la plus importante du projet pour le thème de ce concours. Cette page est accessible à n'importe quel citoyen ivoirien, sans connexion, sans inscription. 58% des Ivoiriens déclarent avoir subi un racket aux barrages — jusqu'ici, aucun canal de signalement n'existait."

**Action (P2) :** Sélectionner "Racket", écrire une courte description, cliquer "Envoyer le signalement".

**Texte à dire (suite) :**
> "Le citoyen choisit la catégorie, décrit l'incident, et en 30 secondes —"

**Action (P2) :** Montrer l'écran de confirmation avec le numéro de suivi.

**Texte à dire (suite) :**
> "— il reçoit un numéro de suivi unique, sans jamais avoir donné son identité. Il peut suivre l'avancement de son signalement à tout moment avec ce code."

---

## SÉQUENCE 6 — Retour dashboard auditeur (30 sec)

**Action (P2) :** Revenir sur le compte Auditeur, montrer que le signalement venant d'être créé apparaît dans la liste.

**Texte à dire (P1) :**
> "Côté institutionnel, l'auditeur voit immédiatement ce signalement apparaître, peut le localiser, et ouvrir une enquête. Notre objectif est de traiter plus de 85% des signalements en moins de 30 jours."

**Transition vers la suite :**
> "C'est l'ensemble de ce système — gestion des carrières, lutte contre la corruption, et transparence totale — que nous avons voulu construire avec DEFCI-SMART."

---

## PLAN B — Si un bug survient pendant la démo

Ne jamais paniquer ni s'excuser longuement. Dire simplement :

> "Nous avons une bascule de secours pour ce point précis" — puis basculer vers la slide annexe contenant les captures d'écran de chaque étape (slides du support PowerPoint).

Si le bug survient en Séquence 2 (création agent) : montrer directement la fiche d'un agent déjà créé avec son matricule visible, et expliquer verbalement la logique de génération sans la démontrer en live.

Si le bug survient en Séquence 5 (SIGNAL-CI) : montrer le mockup HTML déjà préparé (le prototype interactif), qui fonctionne indépendamment de l'application réelle.

---

## CHECKLIST 30 MINUTES AVANT LE PASSAGE

- [ ] Tous les onglets ouverts dans l'ordre (login, fiche agent, /signal en navigation privée, dashboard auditeur)
- [ ] Tous les comptes pré-connectés (DRH, Direction, Auditeur)
- [ ] Notifications désactivées sur la machine
- [ ] Mode plein écran activé sur le navigateur
- [ ] Connexion internet testée (si déployé en ligne) ou serveur local lancé et testé
- [ ] Slides ouvertes en arrière-plan, prêtes à basculer en cas de bug
- [ ] Eau à portée de main, téléphones en silencieux

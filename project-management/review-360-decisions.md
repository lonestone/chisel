# Review 360 — décisions Owner (2026-08-27)

Rapport source : artifact « Review 360 de chisel »
(https://claude.ai/code/artifact/8ec4c0f0-3d03-4cac-b27d-7becbb6f9903).
Chaque bloc du rapport reçoit ici une décision, prise à l'oral avec l'Owner,
une question à la fois. Statut : 🔲 à trancher · ✅ tranché · ⏭️ différé.

## A · Jointures normatives

- ✅ **A1 — « Tracker section » ×5, « Wayfinding operations », « architecture index »**
  Tranché (2026-08-27) : (1) renommage mécanique des cinq pointeurs vers
  « `.agents/project.md`, §B · Coordination » (§B2 quand c'est le tracker
  externe) ; (2) ~~wayfinder borné dormant~~ **amendé par F1.1 : wayfinder
  gardé et adapté local-first** (le renvoi « Wayfinding operations » reste
  supprimé) ;
  (3) §D gagne un champ « Architecture index » (défaut
  `doc/architecture/ARCHITECTURE.md`) que les formulas supposent déjà.
- ✅ **A2 — Allotment exigé, produit par personne**
  Tranché (2026-08-27) : **l'allotment comme limite stricte est un mauvais
  pattern — il disparaît des profils.** Interdire au Mason de toucher des
  fichiers est rejeté ; l'inverse fonctionne mieux : le system design (fait en
  amont) déclare « voici les fichiers à modifier » et « voici les fichiers à
  éviter » (indicatif, motivé par le choix d'architecture, jamais une limite
  stricte — on découvre toujours des choses en implémentant). La zone grise
  est assumée : tout lister causerait des oublis. Le reviewer juge les écarts
  a posteriori — une modification d'un fichier « à éviter » peut être validée,
  ou au contraire servir de révélateur d'un mauvais pattern. À réécrire :
  mason.md (retirer « never touches files outside the allotment »),
  architect.md (l'allotment de chaque slice → la carte fichiers-à-modifier /
  fichiers-à-éviter du design), foreman.md, et le duty correspondant côté
  Inspector (juger les écarts, pas les interdire).
- ✅ **A3 — Trois pointeurs livrés cassés (SDD-bench, sync-upstream, The Ledger)**
  Tranché (2026-08-27) : (1) la phrase « Full analysis: `SDD-bench/…` » de
  methodology.md est **supprimée** (contexte de développement, pas du
  normatif ; une URL le jour où c'est publié) ; (2) **sync-upstream déménage
  dans `socle/scripts/`**, à côté de son script, hors du set que l'installeur
  copie — outillage mainteneur, pas socle livré ; (3) « The Ledger » dans
  architect.md : l'Owner ne sait pas lui-même d'où vient ce mot (« gloubiboulga
  généré par les agents ») — remplacé par « the coordination state », la
  formule des trois autres profils.
- ✅ **A4 — README : « init asks two questions »**
  Tranché (2026-08-27) : le README dit la vérité du flux réel — `chisel init`
  installe le socle avec des défauts sûrs, muet ; le questionnaire est le
  skill `chisel-setup`, lancé ensuite dans la session agent, qui remplit
  `.agents/project.md`. Le CLI reste bête, le skill reste le questionnaire.

## B · Contradictions de doctrine

- ✅ **B1 — Template : « 🧑 = l'humain » vs doctrine « 🧑 = le propriétaire »**
  Tranché (2026-08-27) : le template cède, sans jargon. Sa table des zones
  devient : « 🧑 REVIEW CAREFULLY — le propriétaire de la zone relit avant
  tout code. En preset par défaut, c'est toi (l'humain). Qui possède quoi
  selon le preset : voir `methodology.md`, "Zone ownership" ». Le lecteur du
  mode par défaut ne perd rien, la contradiction disparaît pour les deux
  autres presets.
- ✅ **B2 — Mason optionnel (methodology) vs obligatoire (architect + formulas)**
  Tranché (2026-08-27) : **option B — la frappe passe toujours par le contrat
  Mason, la délégation n'est plus opt-in.** Deux voies : (a) l'outil sait
  spawner → sous-agent Mason lancé automatiquement ; (b) sinon, l'utilisateur
  est invité à ouvrir une session fraîche (Claude/Cursor) et à lancer
  `work on slice <fichier>`. À retirer de methodology.md : « optional Mason »
  et « The agent OFFERS this choice ». Correctif joint (constat vérifié : rien
  ne garantit aujourd'hui qu'une session fraîche charge mason.md — la règle
  « lis le profil avant de spawner » ne s'adresse qu'au délégant) : ajouter la
  règle côté session entrante — « une session ouverte pour exécuter un step
  endosse le rôle de ce step : elle lit son profil avant d'agir » (discipline
  ou bloc AGENTS).
- ✅ **B3 — Chaîne d'escalade inversée par rapport au roster**
  Tranché (2026-08-27) — la question a fait émerger un remodelage plus
  profond que le finding :
  **(a) Les rôles n'ont pas de hiérarchie.** La chaîne fixe
  « Mason → Architect → Inspector → digest » disparaît des 7 fichiers qui la
  portent. La hiérarchie vient du contexte : celui qui possède le fil est
  celui qui l'a lancé (ou le co-possède).
  **(b) Le mot « digest » meurt.** L'Owner ne reconnaît pas ce concept
  pourtant consigné dans methodology.md — preuve vivante du finding C3 (une
  décision enterrée dans la prose d'agent n'a jamais été possédée). La
  mécanique du rapport (ligne ⚠️ datée au journal + bead bloquant en mode
  beads) peut survivre comme FORME du rapport de blocage, sans le jargon.
  **(c) Nouveau découpage des rôles :**
  - **Foreman = le propriétaire du fil.** Gère UNE conversation / une session
    de travail, porte le contexte métier, spawne Architect/Mason/Inspector,
    collecte les rapports, décide dans les limites de ce qu'il possède.
    **Le Foreman devient un vrai rôle avec profil** (renverse la décision v2
    « a doc page, never a profile »). En default, l'humain co-possède ce fil
    (le Foreman = la session principale). C'est lui qui porte « lis le profil
    d'un rôle avant de le spawner ».
  - **Architect = l'expert haut niveau, dé-chargé de la coordination** :
    exploration de codebase, rédaction de specs/design. Rend un artefact, ne
    pilote personne.
  - **Mason** = tape le code (inchangé).
  - **Inspector** = même hauteur de vue que l'Architect (vision 360),
    objectif différent : juger, pas concevoir. Pas de hiérarchie entre eux.
  **(d) L'escalade** : un sous-agent rapporte à son spawneur (le Foreman).
  Au-dessus de l'autorité du Foreman → tâche bloquée + rapport écrit, le cran
  au-dessus décide. **Au-dessus du Foreman : l'humain, point** (aujourd'hui).
  L'extension factory (un « Master Architect » frontier qui porte les wishes
  de l'Owner au-dessus des sessions) reste notée-pas-construite.
  Variante default à deux conversations reconnue : humain+Architect pour le
  plan, puis humain+Mason pour le travail — l'Inspector rapporte alors au fil
  humain+Mason.
- ✅ **B4 — chisel-auto : « STOP » sans relanceur ; digest contradictoire ; upgrade-v2 sous auto**
  Tranché (2026-08-27) :
  (1) **Les formulas auto/supervised se réécrivent sur l'orchestration
  Foreman** (cf. B3) : la session invocante EST le Foreman ; chaque step = un
  sous-agent spawné frais avec le profil du rôle ; le « Then STOP » ne
  survit qu'en default (l'humain relance) — en auto/supervised il devient
  « le Foreman spawne la suite, fraîche ». Au step `close`, le Foreman
  commit/push, nommé explicitement.
  (2) La contradiction du digest est réglée par B3 (le digest meurt ;
  escalade = rapport au Foreman ; au-dessus de son autorité = tâche bloquée
  + rapport écrit à l'humain).
  (3) **upgrade-v2 sort complètement du système de presets** : c'est un
  processus séparé — une MàJ de chisel sur un projet existant, hors
  workflows. La règle 10 de la discipline perd son câblage preset (« runs it
  under supervised/auto » disparaît) ; le redirect vit dans le message de
  refus du CLI, qui nomme déjà le skill. Le processus reste ce qu'il est :
  l'agent migre, l'humain valide, toujours.
- ✅ **B5 — code-review réduit la spec à 4 sections**
  Tranché (2026-08-27) — le finding a débouché sur un split structurel
  (inspiration spec-kit/openspec) :
  **(a) Deux documents par tâche.**
  - *Le document de spec* (l'amont de TYPE) : Context, Scope, ACs, Seams,
    Architecture/system design. Propriétaires : humain + Architect. Le Mason
    n'y écrit jamais. Durable ; le bead pointe dessus via `--spec-id`.
  - *Le document de travail* (suffixe pressenti `-work.md`) : program design,
    worklog, checkboxes d'implémentation. Propriétaire : le Mason.
    L'Architect le VALIDE au design-check (verdict, pas édition). Jetable :
    si la spec change (choix d'archi révisé, on relance un Mason), il peut
    être supprimé et régénéré.
  **(b) La review deux-axes devient mécanique.** L'axe Spec juge le diff
  contre le document de spec SEUL (system design inclus — fin de
  l'énumération en dur des 4 sections dans code-review). Le program design
  n'est jamais un référentiel (circulaire : il reflète ce qui a été codé) —
  il est lu comme pièce à conviction (les justifications du Mason). Une
  divergence program design ↔ system design est un finding à juger, jamais
  un vert automatique.
  **(c) Coût assumé : tâche dédiée** dans le plan d'action (touche template
  scindé, slice-task, step plan des formulas, profils mason/architect/
  inspector, code-review, chisel-beads, methodology). Résout
  structurellement C4 (Designs de 450 lignes dans la surface de relecture).

## C · Lisibilité des tâches

- ✅ **C1 — Zone 🧑 non autoportante (codes sans explication)**
  Tranché (2026-08-27), règle plus forte que la proposition initiale :
  **les codes sont à éviter « au max du max du max »** — on nomme les choses
  par leur signification, pas par un code (pas de « AC2 », « S5 »,
  « fb-3kk.8 » nus). Quand un code doit VRAIMENT être cité, sa signification
  l'accompagne entre parenthèses. Corollaire : la zone « à relire
  attentivement » se comprend sans ouvrir un autre fichier (un lien pour
  approfondir, oui ; un renvoi obligatoire pour comprendre la phrase, non).
- ✅ **C2 — Références par numéro de ligne (slice:ligne)**
  Tranché (2026-08-27) : **interdit dans les fichiers de tâche.** Une
  référence de prose cite le titre de section + quelques mots verbatim,
  jamais un numéro de ligne (ils périment — 78 références déjà fausses dans
  la slice 07). Extension naturelle de la règle 11 (fichier + titre, jamais
  un numéro nu). Lintable.
- ✅ **C3 — Décisions Owner enterrées en zone 🤖**
  Tranché (2026-08-27) : **une décision de l'Owner ne séjourne jamais dans la
  zone de travail.** Quand une décision tombe en cours de route, elle monte
  dans la surface de décision du document de spec (Implementation Decisions
  ou la zone concernée), datée, au plus près des mots de l'Owner ; la zone de
  travail ne garde que le récit de son application. Preuve vécue en session :
  le « Owner's digest », « arbitré » le 26/08 et consigné en zone agent,
  était inconnu de l'Owner. Note de l'Owner : le nom « zone agent » est
  trompeur (des agents peuvent posséder des zones 🧑 en auto) — l'important
  est que LE FICHIER À RELIRE soit bien défini ; le split en 2 fichiers (B5)
  règle le problème structurellement.
- ✅ **C4 — ACs numérotés → ACs nommés ; Designs sans gradient interne**
  Tranché (2026-08-27) : (1) **les ACs sont nommés, pas numérotés** —
  `- [ ] **plus-de-labels-w** — le grep W0/W1/W2 ne retourne rien` ; on les
  cite par leur nom, qui se comprend en place et survit aux réécritures ; le
  template change en conséquence. (2) **Un AC ne se réécrit pas par
  effacement** : l'original reste barré, la nouvelle version datée dessous.
  (La moitié « Designs de 450 lignes sans plan de lecture » est réglée par le
  split spec/travail de B5.) Esprit général confirmé par l'Owner : « moins de
  code ».

## D · Code exécutable

- ✅ **D1 — Bug newline : init corrompt un CLAUDE.md sans newline finale**
  Tranché (2026-08-27) : corriger (garantir le retour à la ligne avant
  l'append) + fixture de test avec un CLAUDE.md sans newline finale.
- ✅ **D2 — check valide n'importe quel symlink .claude/skills**
  Tranché (2026-08-27) : corriger (comparer la cible du lien à
  `../.agents/skills`, comme le fait déjà l'inventaire) + assertion de test.
- ✅ **D3 — Orphelins d'update jamais nettoyés, faussement « étrangers »**
  Tranché (2026-08-27) : **option (a) — suppression sûre + rapport.**
  `update` compare ancien et nouveau manifeste ; un fichier disparu dont le
  contenu local correspond encore au hash posé par chisel est supprimé
  (prouvé chisel-owned, non modifié) avec une ligne `removed:` au rapport ;
  modifié localement → on ne touche pas, ligne `orphaned:` + warning. Fidèle
  au modèle de propriété (« chisel ne réécrit que ce qui est à lui »,
  suppression gardée par le hash). Corriger au passage le message mensonger
  de `warn_foreign_skills`.
- ✅ **D4 — Oracle tautologique du rendu ; checker non testé ; gardes journal sans test**
  Tranché (2026-08-27) : combler les quatre trous, en tests de comportement —
  profil-fixture piégeux avec rendu attendu committé en golden file (oracle
  indépendant de l'awk du script), boucle sur les vrais `profiles/*.md`
  (checker inclus), groupe `journal` (gardes LOG/CHANGELOG et réécriture §A),
  assertion de survie d'une définition posée par l'utilisateur à `update`.
  **Et le plafond dur de 600 lignes de la suite SAUTE** — « on n'a pas de
  limites à mettre, c'est une fausse bonne idée » (Owner). Le runner cesse de
  vérifier une taille ; étend l'arbitrage anti-limites-chiffrées à la suite
  de tests elle-même.
- ✅ **D5 — Lot mineur CLI → supplanté : PORT DENO COMPLET**
  Tranché (2026-08-27) : **le CLI et sa suite de tests sont réécrits en
  Deno/TypeScript.** Motivations Owner : typing, tests modernes et propres,
  runtime adapté à ce genre d'outil. Distribution : publication JSR (le nom
  npm peut rester pour la découvrabilité), invocation consommateur via `dx`
  (l'équivalent npx de Deno 2.6, vérifié : exécute les binaires npm/JSR avec
  confirmation + permissions Deno). Prérequis documenté : Deno ≥ 2.6.
  Conséquences :
  - La moitié du lot mineur s'évapore avec bash (python3, trap/mktemp, dédup
    sha256, portabilité BSD/GNU) ; le reste devient exigence du port :
    rejet des arguments excédentaires + `--help` digne, le runner de tests
    conserve les artefacts de diagnostic en cas d'échec, commentaires sobres.
  - **Les bugs D1–D3 et les tests D4 se corrigent DANS le port** (les
    fixtures golden s'écrivent dans la nouvelle suite) — pas de double
    travail en bash.
  - Méthode : porter les tests d'abord (le seam CLI arbre-entrant →
    arbre-sortant est déjà spécifié par la suite noire), l'implémentation
    ensuite. Réécriture complète ≠ réécriture du comportement : parité
    attendue, les fixtures existantes font foi.

## E · Dette déclarative

- ✅ **E1 — Factory = auto × beads : outiller ou dégrader la claim**
  Tranché (2026-08-27) : **option (b) — dégrader la claim.** PHILOSOPHY et
  methodology cessent de présenter la factory comme une case du produit
  (« factory = auto × beads ») : elle devient une destination possible,
  peut-être hors de chisel. Raison stratégique (Owner) : il n'est pas acquis
  que la factory vive DANS chisel — chisel se veut léger et souple pour
  s'adapter partout, une factory implique beaucoup de sur-mesure ; la
  question « factory d'un côté, chisel de l'autre, les deux ensemble ? »
  reste ouverte à dessein. Aucune machinerie beads de factory n'est écrite
  (ni bead de blocage formalisé, ni gates async) tant que cette question
  n'est pas tranchée par un vrai besoin.
- ✅ **E2 — Cascade de tiers : câbler `model:` ou déclarer prose-only**
  Tranché (2026-08-27) : **prose-only, déclaré.** Le choix du modèle d'un
  agent appartient à la plomberie de l'utilisateur (ou d'une éventuelle
  factory), pas à chisel — d'autant que les formats de définition d'agents
  varient selon les outils. Une ligne dans le README des profils : les tiers
  se résolvent à la lecture, par le délégant, au spawn ; les définitions
  générées ne portent pas de champ modèle. Nuance actée : le socle PEUT
  lister des modèles en EXEMPLE des tiers (« Frontier : Fable, Opus,
  GPT… ») sans rien fixer — assouplit la règle v2 « zéro nom vendeur » :
  l'exemple illustratif est permis, le normatif reste tier-only. Ferme le
  finding hérité de l'audit fable-v2 (la cascade sans consommateur).
- ✅ **E3 — Trois formulas dupliquées sans garde anti-drift ; steps qui restatent les profils**
  Tranché (2026-08-27) : (1) **dégraisser les corps de steps** — « Role: X,
  contrat : profiles/x.md » + ce qui est propre au step (ordre, artefacts),
  fin des paraphrases de profils ; se fait dans la réécriture Foreman des
  formulas (cf. B3/B4). (2) **Ni génération, ni assertion d'identité** — la
  génération est rejetée, et le test d'identité « revient à des checks sur
  des magic strings comme les greps, pas fou » (Owner, cohérent avec
  l'arbitrage de la slice 09). Pari sur la sobriété : une fois les steps
  réduits, la surface dupliquée est si petite que le risque baisse
  mécaniquement. Risque de drift accepté pour le moment.
- ✅ **E4 — methodology.md héberge du normatif ; pas de chemin « medium »**
  Tranché (2026-08-27) :
  (1) **Extraire le normatif de methodology.md** (glossaire, doctrine de
  propriété des zones, tiers) vers une référence courte que skills, formulas
  et template pointent ; methodology redevient l'essai du pourquoi ; couper
  la redite économique. Passe de dédoublonnage jointe : « Seam » est défini
  3× (glossaire, tdd, codebase-design — vérifié) → une définition dans la
  référence, les skills gardent une ligne de rappel + pointeur (le réflexe
  « Slice » généralisé).
  (2) **Pas d'élision au cas par cas — un workflow « light » clairement
  défini** (préférence Owner : pas de « trucs comme ça » ad hoc). Nouvelle
  formula `chisel-light` : les gates HUMAINES demeurent (l'humain relit la
  spec et le plan) ; ce qu'on retire, ce sont les sous-agents de review —
  pas de Checker sur la spec, pas d'Inspector sur le diff, pas de
  design-check. La relecture humaine est le filet. Choisi explicitement par
  l'humain au sizing (« light ou complet ? »). [Précision Owner du
  2026-08-27 : « la review des specs par l'humain reste nécessaire, ce sont
  les sous-agents auto (review spec, inspector) qu'on enlèverait ».]

## F · Mineurs (liste de courses)

- ✅ **F1 — Lot mineurs prose** — tranché (2026-08-27), dans l'ordre du
  rapport :
  1. **wayfinder : GARDÉ absolument, et ça devient un chantier** (amende la
     mise en dormance décidée en A1). Usage visé : le brainstorm local —
     cartographier les décisions ouvertes, les résoudre, déboucher sur des
     epics/tâches. Chantier : analyser en détail ce que le tracker externe
     couvrait (unités adressables, blocages entre décisions, requête de
     frontière) et écrire la déclinaison markdown locale ; le tracker
     redevient une option, pas le défaut. ~~Reformuler aussi les « tickets »
     locaux (mot réservé aux trackers externes).~~ Amendé par W6.3
     (2026-09-15) : le mot « ticket » reste dans le skill wayfinder.
  2. upgrade-v2 « three role profiles » → ne plus compter (« the role
     profiles »).
  3. design-check « Mason (cheap tier) » → aligner sur « cheap or mid ».
  4. **Statuts : discussion dédiée à ouvrir** — le modèle actuel est « à
     l'arrache » ; l'Owner veut un vrai cycle (créée, métier OK, design
     system OK, reviewed/ready, in progress, stalled…). Chantier à part dans
     le plan d'action ; le mapping « awaiting approval » s'y fond.
  5. **Prototype : option (b)** — la règle 6 du skill (branche jetable +
     pointeur) est la référence, la discipline s'aligne (« delete the code »
     disparaît) ; ET une habitude de nettoyage est inscrite : au close de la
     tâche qui a consommé la décision, les branches de prototype qu'elle
     pointe sont supprimées une fois la décision intégrée.
  6. retro « rendered into the AGENTS block » → corriger : le bloc POINTE
     vers discipline.md (vérifié), il ne la rend pas.
  7. Surdéclaration « Nothing in this socle names a model or a vendor » →
     restreinte aux modèles/tiers (noms d'outils légitimes ; cohérent E2).
  8. Sédiments de rétro → purger : « Status: 🟢 Complete / Version: 2 » du
     template lui-même, « moved here from type », et la règle « rewrite
     labels » réécrite pour se comprendre seule ou supprimée.
  9. **Règle 10 de la discipline : supprimée, point final** — « l'update,
     faut qu'on arrête de se prendre la tête dessus, je serai le seul à le
     faire » (Owner). Le message de refus du CLI fait le redirect. La règle
     11 reste ; sa maison se règle en G1.
  10. grill-with-docs → supprimé.
  11. **Le skill triage sort du socle livré pour le moment** — noté comme
      intéressant à terme (avec un vrai tracker d'équipe).
  12. Glue : pas de patch-commentaire — **le port Deno (D5) donne au parsing
      de la glue une architecture propre et logique** (parser structuré des
      sections, fin des chaînes exactes).

## G · Règles de rédaction & questions transverses

- ✅ **G1 — Les règles de rédaction (adoption et placement)**
  Tranché (2026-08-27) — l'essentiel avait été tranché en C ; les miettes :
  (1) règle adoptée : tout renvoi vers un autre document dit en une phrase ce
  que le lecteur y trouverait ; (2) règle abandonnée : le résumé-chapeau des
  longs Designs (sans objet depuis le split B5) ; (3) placement : la FORME
  dans les deux templates (spec et travail) ; le COMPORTEMENT en une règle
  compacte de la discipline (pas de codes, nomme les choses, fichier + titre
  pour les références — absorbe l'actuelle règle 11) ; le CONTRÔLE en duty du
  Checker (zone de spec illisible = finding bloquant). Pas de script de lint
  — c'est le Checker qui juge, pas un grep.
- ✅ **G2 — Q5 : contraintes de forme chiffrées dans le template ?**
  Tranché de fait par D4 (« on n'a pas de limites à mettre, c'est une fausse
  bonne idée ») : aucune limite chiffrée nulle part — ni socle, ni template,
  ni suite de tests. Les règles de forme restent qualitatives
  (« autoportante », « se comprend seul ») et le Checker juge.
- ✅ **G3 — Q6 : langue des artefacts**
  Tranché (2026-08-27) : **tout en anglais** — socle, fichiers de tâche,
  journal, commits. Le choix est maintenant posé (c'était le reproche : il ne
  l'avait jamais été). Les citations de l'Owner restent dans leur langue
  d'origine, entre guillemets. Une ligne de la glue peut le déclarer pour
  les équipes qui voudraient un autre réglage.
- ✅ **G4 — Q7 : distiller un skill codebase-audit**
  Tranché (2026-08-27) : oui — `socle/agents/skills/codebase-audit/`, en
  anglais, distillé du protocole de cette session : finders indépendants à
  l'aveugle, un par lentille (paramétrables selon le projet) → vérification
  des claims graves avant affirmation → tri contre les audits antérieurs et
  les arbitrages Owner (nouveau / correctif raté / déjà tranché — on ne
  re-litige pas) → rapport → décisions bloc par bloc, une question à la
  fois, recommandation incluse. Écriture selon `writing-great-skills`.

---

## Plan d'action révisé (issu des 22 décisions)

Chaque chantier deviendra une tâche via le process chisel normal (interview →
fichier de spec) ; ce fichier est la source des intentions.

1. **Remodelage des rôles et des formulas** (décisions B2, B3, B4, A2, E3,
   E4.2) — le gros morceau doctrinal : profil Foreman (propriétaire du fil),
   Architect dé-chargé de la coordination, escalade contextuelle (mort du
   « digest », tâche bloquée + rapport écrit), Mason obligatoire + règle
   « une session entrante endosse le rôle du step », carte
   fichiers-à-modifier/à-éviter à la place de l'allotment, formulas
   réécrites sur l'orchestration Foreman avec steps dégraissés, nouvelle
   formula `chisel-light`.
2. **Split spec / document de travail** (B5, C3, C4) — deux templates, ACs
   nommés jamais effacés, code-review sur toutes les zones de la spec,
   program design = pièce à conviction, pointeur `--spec-id` inchangé.
   S'articule avec le chantier 1 (les deux réécrivent formulas et profils —
   à séquencer ensemble ou 2 avant 1).
   **Précision de l'Owner du 2026-08-28, en réponse à un finding de l'Inspector
   au `diff-review` de la slice 03 du chantier 1 :** le finding constatait que
   `socle/agents/profiles/mason.md` s'interdit d'éditer une zone 🧑 alors que les
   formulas ordonnent au Mason d'y écrire son program design, et proposait soit
   une exception dans le contrat du Mason, soit un autre marqueur dans le
   template. L'Owner a écarté les deux : « Le program design doit être persisté
   dans ***-work, un document qui appartient au maçon. Le Mason ne doit pas
   éditer la tâche d'origine. Il nous faut certainement 2 templates d'ailleurs. »
   Donc la contradiction ne se répare pas dans le contrat du Mason : elle
   disparaît quand le program design quitte le fichier de spec. **Deux templates
   sont confirmés** pour ce chantier — celui de la spec, celui du document de
   travail — et l'interdit du Mason d'éditer la tâche d'origine devient exact au
   lieu d'être enfreint. D'ici là, l'état transitoire est celui que le chantier 1
   avait déjà consigné (ses Implementation Decisions, point 12) : faute de
   fichier `-work`, le program design reste là où le template le met aujourd'hui.
   Rien n'est corrigé au coup par coup dans le contrat du Mason en attendant.
3. **Passe jointures & mineurs** (A1, A3, A4, B1, E1, E2, F1 sauf 1/4/12) —
   mécanique, aucun arbitrage restant : pointeurs §B, champ Architecture
   index, SDD-bench supprimé, sync-upstream déménagé, Ledger remplacé,
   README véridique, template 🧑 reformulé, claim factory dégradée, tiers
   prose-only (+ exemples permis), et les mineurs 2/3/5/6/7/8/9/10/11.
4. **Port Deno du CLI et de la suite** (D5, D1–D4, F1.12) — tests portés
   d'abord (parité, fixtures existantes font foi), bugs newline/symlink/
   orphelins corrigés dedans, golden files pour le rendu, groupe journal,
   parser de glue structuré, plafond de lignes supprimé, distribution
   JSR + `dx`, Deno ≥ 2.6.
   **Constat du 2026-08-27, remonté par un Mason au design-check de la slice
   02 du chantier 1 et vérifié :** le contrôle de parsing des formulas dépend
   de `tomllib`, donc de python ≥ 3.11, et se met silencieusement en `SKIP`
   sinon. Sur la machine de l'Owner, `python3` est un pyenv 3.9 : la suite
   annonce 93 assertions vertes qui ne contiennent **aucune** vérification des
   gates ni du nombre de steps. Avec `/opt/homebrew/bin` en tête du `PATH`
   elle en annonce 94 et le contrôle passe. Un test qui se saute en se
   déclarant vert est exactement ce que le port doit supprimer — le runtime
   Deno n'aura pas cette dépendance. En attendant, toute vérification de ce
   dépôt se lance avec un python qui a `tomllib`.
   **Deuxième orphelin à nettoyer ici, ajouté le 2026-08-28 par la slice 04
   du chantier 1 (suppression de l'interrupteur, ruling G10) :** un projet
   équipé avant cette slice garde dans sa glue une sous-section
   « §B3 · Autonomous runs » de `.agents/project.md` que le socle ne nomme
   plus nulle part. Rien ne la lit — tous les pointeurs qui y menaient sont
   supprimés — et `chisel check` ne la signale jamais, la glue étant hors du
   jeu de fichiers managés. Résidu cosmétique seul, de la même classe que les
   copies périmées de la page Foreman supprimée : le nettoyage des orphelins
   de ce chantier les prend tous les deux.
5. **Extraction du normatif & règles de rédaction** (E4.1, G1, C1, C2) —
   référence courte (glossaire dédoublonné, zone ownership, tiers),
   methodology redevient le pourquoi, règle d'écriture compacte dans la
   discipline (absorbe la règle 11, la règle 10 supprimée), duty lisibilité
   du Checker. Après les chantiers 1–2 (les concepts bougent).
   **Ajout du 2026-08-27, remonté par l'Inspector au close de la slice 01 du
   chantier 1 :** les profils et `methodology.md` citent `.agents/project.md`
   §A, §B, §C… sans jamais nommer le titre de la section, ce que la règle 11
   interdit — mais la règle leur est postérieure, et corriger un seul fichier
   rendrait le socle moins cohérent, pas plus. L'Owner a tranché : **une
   passe de balayage en une fois, ici**, dans le chantier qui possède déjà la
   maison de la règle 11. Rien n'est corrigé au coup par coup d'ici là.
   **Élargissement du 2026-08-28, remonté par un Mason au plan de la slice 04
   du chantier 1 et vérifié :** le périmètre écrit ci-dessus (« les profils et
   `methodology.md` ») sous-compte les porteurs. `socle/agents/discipline.md`
   lui-même cite §C dans sa règle de lecture et §F dans sa règle de
   vérification en lettres nues — le fichier qui porte la règle l'enfreint — et
   `socle/agents/skills/chisel-beads/`, `chisel-setup/` et `upgrade-v2/` citent
   §B1, §B2 et §H de la même façon. Le balayage les prend tous ; rien ne change
   au principe déjà tranché, seule la liste s'allonge.
6. **Wayfinder local-first** (F1.1) — analyser ce que le tracker couvrait,
   écrire la déclinaison markdown locale ; brainstorm → décisions →
   epics/tâches.
7. **Modèle de statuts des tâches** (F1.4) — discussion dédiée à ouvrir
   (créée, métier OK, design OK, ready, in progress, stalled…).
8. **Skill codebase-audit** (G4) — distiller le protocole de cette session.

Transverse (G3) : tout nouvel artefact en anglais ; citations Owner dans leur
langue.

## Addendum (2026-08-27, en cours d'exécution)

- ✅ **G5 — Le cadrage de spawn d'un rôle n'est jamais improvisé.** Constat
  Owner en regardant tourner la tâche 1 : les prompts « You are the
  ARCHITECT… you report to the Foreman… you spawn no one » sont composés à
  la volée par l'agent délégant — non versionnés, « magiques », variables
  selon le modèle. Décision : ce cadrage VIT DANS LE PROFIL du rôle (le
  corps du profil est le prompt, collé verbatim au spawn) ; le délégant ne
  compose que le brief par-tâche depuis la section Inputs du profil
  (chemins, scope, artefacts) — zéro doctrine inventée au spawn. Exigence
  intégrée à la tâche 1 (remodel-roles-and-formulas) : les nouveaux profils
  (Foreman compris) doivent contenir ce cadrage — mission, à qui l'on
  rapporte, ce qu'on ne fait jamais — pour que « spawner un rôle » =
  profil verbatim + brief, rien d'autre.

- ✅ **G6 — Le pipeline renommé, remis dans l'ordre, et lu comme deux axes.**
  Constat Owner en regardant tourner la tâche 1, sur le nommage d'abord :
  « Design check je m'attendais à un check du system design, alors qu'ici
  c'est un check du programming design et du plan du maçon. Inversement,
  `plan` est apparemment la step de validation de la spec, alors qu'on
  utilise souvent `plan` pour désigner le plan du maçon. » Le nommage cachait
  une duplication réelle, vécue en session : l'Architect rédige un plan au
  step `plan`, puis le Mason produit un program design au step `design-check`
  — deux fois le même travail sous deux noms.
  **(a) Le program design appartient à l'agent qui code**, qui l'écrit pour
  lui-même au moment de coder (et, avec le split B5, dans son fichier
  `-work`). Raison Owner, qui devient la justification durable du séquençage :
  « un ticket peut se retrouver bloqué en statut "spec done" mais sans qu'on
  lance son écriture. Or, écrire tout un tas de pseudo code vieillira mal si
  entretemps des tâches ont été effectuées et ont modifié le code. Le system
  design vieillit mieux logiquement car l'architecture du projet ne change pas
  autant. »
  **(b) Les trois reviews se nomment par leur objet** : `spec-review`,
  `plan-review` (l'actuel `design-check`) et `diff-review` (l'actuel
  `review`). Le step `plan` garde son nom et dit enfin dans son corps ce
  qu'il produit — le program design — et qui l'écrit : la session qui
  implémente.
  **(c) La séparation CREATE / WORK est mal placée** : `spec-review` se
  trouve sous le trait « WORK (fresh session) » alors que la review de la
  spec est en amont de la production. Le trait descend d'un step.
  **(d) Les presets sont deux axes, pas une échelle.** Axe des gates
  humaines (relecture de la spec, validation du plan, code review) et axe des
  sous-agents de validation (Checker sur la spec, Architect au `plan-review`,
  Inspector au `diff-review`). `chisel-light` retire les sous-agents,
  `chisel-auto` retire les gates, `chisel-supervised` est un point
  intermédiaire sur l'axe des gates.

## Addendum 2 (2026-08-27) — le pipeline default, dicté par l'Owner

Séquence de référence du mode default, telle que l'Owner l'a posée. Elle sert
de cible aux quatre formulas ; les numéros ne sont PAS des codes à citer,
juste l'ordre de lecture.

1. Nouvelle session : l'humain amène une problématique.
2. Le Foreman mène l'interview.
3. Il lance un sous-agent Architect pour écrire la spec — le sous-agent ne
   peut pas interviewer l'humain. Sous-agent indisponible → on fait au mieux
   dans la conversation.
4. Review automatique par un sous-agent Checker.
5. **Gate humaine** : relecture du fichier produit et du system design,
   échanges possibles avec l'Architect. Jusqu'ici le système tourne
   silencieusement.
6. La spec est prête. Commit pour sauvegarder. **On peut rester dans cet état
   longtemps.**
7. Nouvelle session (ou sous-agent Mason) pour travailler. Le contexte neuf
   est à privilégier ; le mode dégradé est un chat conservé.
8. Le Mason fait le tour du travail et génère son fichier de travail `-work` :
   program design, pseudo-code. Échange possible sur du tactical programming,
   mais l'agent devrait avoir toutes les cartes pour avancer seul.
9. Sous-agent Architect qui valide et échange avec le Mason autour du plan.
10. **Gate humaine** : le Mason demande le feu vert. Un format de sortie est à
    prévoir — un condensé du plan sur lequel l'humain puisse dire go.
11. Frappe. L'agent utilise les automatisations du projet tout du long (lint,
    build, tests). Selon le harness, des informations peuvent lui revenir
    automatiquement.
12. Auto-review par un sous-agent Inspector. Allers-retours possibles.
13. **Gate humaine** : code review.
14. Finalisation de la tâche.
15. Commit.

**Une step de validation reste utile dans la formule ; relancer toute la
suite quand tout est déjà au vert n'est pas une fatalité** (c'est long).

**Les presets sont deux axes.** `chisel-light` retire les sous-agents de
validation (4, 9, 12). `chisel-auto` retire les gates humaines (5, 10, 13).
`chisel-supervised` est un point intermédiaire sur l'axe des gates. La
combinaison des deux retraits — ni gates ni sous-agents — est posée comme
question ouverte par l'Owner, pas comme décision.

**Suite de G6, tranché le 2026-08-27.** (1) Les renommages sont pris :
`design-check` devient `plan-review`, `review` devient `diff-review`,
`spec-review` ne bouge pas — les trois reviews se nomment par leur objet.
(2) La combinaison « ni gates ni sous-agents » **est construite**, contre la
recommandation du Foreman qui la jugeait sans filet. Raison de l'Owner : « je
serais curieux de l'avoir quand même pour faire du benchmark » — c'est un
instrument de mesure, le plancher du pipeline, et sa formula doit le dire
franchement dans son en-tête plutôt que se présenter comme un cran de plus
sur une échelle. Nom retenu par composition des deux existants :
`chisel-auto-light`.

- ⏭️ **G7 — Scinder la formula en deux : écriture de la spec, puis travail.**
  Idée de l'Owner (2026-08-27), explicitement **différée** : « à terme on
  pourrait p-e scinder la formule en 2 : écriture de la spec et work. Mais
  pas urgent. » Elle épouse la séquence de référence, qui marque une frontière
  nette à l'étape 6 — la spec est commitée et la tâche peut attendre là
  longtemps. Deux inconnues à lever avant de la construire : ce que beads
  attend d'un dossier `formulas` lié, et si deux fichiers valent mieux qu'un
  seul avec deux moitiés. Notée, pas construite.
  **Refermée le 2026-08-27 :** l'Owner ne la lance pas — « du coup non pas de
  scission », dans la même respiration que le refus du JSON ci-dessous. Elle
  reste une idée consignée, pas un chantier.

- ❌ **G8 — Formulas en JSON : rejeté.** Demande de l'Owner (2026-08-27) pour
  la lisibilité dans son éditeur : « ce qui serait bien c'est d'utiliser le
  format json parce que c'est plus clair pour moi finalement (à moins que je
  trouve une extension toml pour vscode) ». Constat opposé par le Foreman :
  JSON n'a pas de commentaires, et les formulas en portent entre vingt et
  quarante lignes chacune — la promesse « lisible sans outillage », la raison
  de chaque gate, l'interdit des noms de modèles. La proposition de les
  promouvoir en vrais champs a été écartée par l'Owner : « pas de json, tant
  pis ». Le TOML reste, et le CLI n'ayant jamais codé l'extension en dur, la
  question pourra se rouvrir sans dette. Inconnue jamais levée, à garder si
  elle revient : ce que beads attend d'un dossier `formulas` lié.

- ✅ **G9 — Les skills vendorisés doivent cesser de contredire notre doctrine.**
  Constat de l'Owner (2026-08-27), en comparant nos formulas au jeu de skills
  amont : « notre façon de faire n'est pas celle de Matt ». Seize skills sont
  vendorisés depuis `mattpocock/skills`, la plupart en fork verbatim, et rien
  ne garantit qu'ils ne portent pas des affirmations incompatibles avec ce
  qu'on construit. Deux exemples donnés par l'Owner : son `to-spec` produit
  des specs qui ne sont pas vraiment lisibles par un humain, alors que nous
  avons un format très spécifique (gradient de lecture, zones 🧑/🤖) ; et il
  n'a pas la séparation system design / program design, qui est devenue
  centrale chez nous. Décision : **auditer les seize**, chacun contre la
  doctrine du socle, et sortir la liste des contradictions concrètes — l'audit
  d'abord, les corrections comme chantier ensuite. Un fork verbatim reste
  légitime ; ce qui ne l'est pas, c'est un fork qui affirme le contraire de ce
  que le socle enseigne à côté.

- ✅ **G10 — L'interrupteur « Autonomous runs » est supprimé.** Tranché par
  l'Owner le 2026-08-28, à la question de savoir si §B3 devait aussi nommer
  `chisel-auto-light` : « mais l'interrupteur, c'est débile quoi, je ne veux
  pas d'interrupteur ». Deux reproches distincts. (1) **Mauvais fichier** :
  autoriser ou non les runs autonomes n'est pas un réglage d'équipe versionné,
  c'est un choix de la personne qui lance — « c'est un choix de l'utilisateur
  ça ». (2) **Mauvaise question** : un interrupteur de permission ne répond
  pas à ce dont on a besoin ; la bonne question serait « c'est quoi ton flow
  préféré ? », posée dans `.agents/user.md` — « moi par défaut j'aime bien
  chisel-default », et ce preset devient celui qui est pris par défaut.
  **Décision pour maintenant : on supprime, et on ne construit rien à la
  place.** C'est à l'utilisateur de lancer le flow qu'il veut, à chaque
  invocation. Le « flow préféré dans `user.md` » reste une idée consignée, pas
  un chantier : l'Owner veut d'abord l'usage — « je ne sais même pas si ça vaut
  le coup de se faire chier […] il faut que nous on fasse des tests, il faut
  que je voie c'est quoi le plus pratique ». Conséquence directe : la doctrine
  de la posture d'invocation perd sa moitié « ET la glue le permet » et garde
  l'autre — le choix du preset est humain, à l'invocation, jamais celui d'un
  agent. Dix fichiers du socle portent l'interrupteur ; inventaire dans le
  fichier de la slice qui l'exécute.

- ✅ **G11 — La forme des sorties reste dans le profil du Foreman, mais en
  prose.** Tranché par l'Owner le 2026-08-28, au `close` du chantier 1, sur la
  première proposition de la rétro — puis **corrigé le même jour**, le Foreman
  ayant d'abord consigné l'inverse de ce qui était dit : « c'est exactement
  l'inverse que je dis… je veux que ça reste, en prose, dans `foreman.md` ».
  Ce que l'Owner refuse n'est pas l'emplacement, c'est le **gabarit**. La
  section « Reporting to the Owner » de `socle/agents/profiles/foreman.md`
  garde donc sa maison et change de registre : « c'est pas la peine de mettre
  un format ultra strict, je pense que de la prose suffira ». Elle cesse de se
  lire comme un formulaire à remplir — la liste des sections, l'ordre imposé,
  les deux « shapes » nommées — et dit en prose ce qui rend une sortie lisible.
  Ce qu'il faut y garder du vécu de ce chantier n'est pas la liste des sections :
  c'est ce qui l'a fait échouer. Un rapport correct et illisible a bloqué une
  gate, l'Owner ne pouvant pas répondre à une question qu'il ne pouvait pas
  décoder — « j'ai rien compris, putain tu écris tellement mal, tu formate
  n'importe comment, c'est imbittable » — et quatre propositions de rétro sont
  mortes du défaut symétrique le même jour, trop comprimées : « le reste j'ai
  pas compris, donc on laisse tomber pour l'instant ». Une idée par ligne, des
  phrases courtes, une question posée en trois temps — le fait, le problème,
  les issues — et une seule question à la fois quand la réponse compte. Motif
  de fond, dans ses mots : « il va falloir qu'on travaille sur la forme ».
  Aucun fichier `format.md` n'est créé : la piste a existé le temps d'un
  malentendu, elle est refermée.

- ✅ **G12 — On ne lance pas un Mason sans fichier de tâche.** Tranché par
  l'Owner le 2026-08-28, quand le Foreman a proposé de spawner un Mason pour
  réécrire une seule section d'un seul fichier : « Fais les 2 tâches toi-même.
  Pas de sous-agent à tout va, on lance pas un maçon sans une tâche (fichier). »
  Le contrat du Mason le suppose déjà — sa section `Inputs` s'ouvre sur « le
  fichier de spec (chemin, pas contenu collé) », ses cases d'implémentation sont
  son point de reprise, et son brief est « artefacts seulement ». Sans fichier,
  rien de tout cela n'existe et le spawn n'est plus qu'un coût.
  **Le manque de doctrine que ça révèle.** Le chantier 1 a rendu la délégation
  au Mason **obligatoire** — « la frappe passe toujours par le contrat du
  Mason », dans `socle/agents/methodology.md` et dans les Prohibitions du profil
  Foreman — sans exception pour le one-shot, alors que la règle du pont de
  `socle/agents/discipline.md` dit précisément qu'un one-shot n'a pas de fichier
  de spec. Les deux règles se croisent sans se voir : appliquées à la lettre,
  elles ordonnent de spawner un Mason pour un travail qui ne peut pas lui être
  briefé. Ce que la règle manquante doit dire n'est **pas** tranché ici : le
  Foreman avait proposé « le one-shot est frappé par la session qui possède le
  fil », et l'Owner a aussitôt refusé le cadrage — « je t'ai pas demandé de
  one-shot this ou autre » : personne n'avait décidé que ce travail était un
  one-shot, le Foreman l'avait classé seul. Le classement lui-même est la
  question ouverte G13 ci-dessous.
  Trois porteurs à corriger quand elle sera tranchée : le corollaire du
  gradient de coût de `methodology.md`, la première Prohibition de
  `socle/agents/profiles/foreman.md` (« Never types the code itself »), et la
  règle du pont de `discipline.md`, qui gagne le pendant de sa propre phrase.
  Consigné ici, non corrigé : ouvrir la tâche est la décision de l'Owner.

- ✅ **G13 — Le passage en mode « flow » est déclenché par l'humain, jamais
  classé par l'agent.** Question
  ouverte par l'Owner le 2026-08-28, en voyant le Foreman classer un travail
  tout seul : « je t'ai pas demandé de one-shot this ou autre. Faudrait p-e
  qu'on améliore / rende gated le fait de passer en mode flow ? »
  **Le constat, dans les deux sens.** Entrer dans le flow : la règle du pont de
  `socle/agents/discipline.md` dit de PROPOSER le pipeline quand une
  conversation devient du travail réel — « inform, never force » — mais une
  session qui reçoit un fichier de tâche y est déjà, sans proposition ni gate,
  et elle spawne ensuite des rôles sans que personne ait validé qu'on y entre.
  Sortir du flow : rien du tout. Aucune règle ne dit qui décide qu'un travail
  est assez petit pour se passer de fichier — le Foreman l'a décidé deux fois
  le même jour, dont une en proposant un Mason sans tâche à lui donner (G12).
  **Recommandation du Foreman, à trancher par l'Owner.** Ne pas inventer un
  mécanisme : le socle en a déjà un, le **sizing check**, déjà inconditionnel
  et déjà dit à voix haute, et qui pose déjà une question au même endroit
  (« light or full ? »). Il ne couvre aujourd'hui que le travail qui a DÉJÀ un
  fichier. Le remonter d'un cran : la première question du sizing check devient
  « est-ce que ça a besoin du pipeline du tout ? », posée à voix haute au moment
  où le travail est reconnu, et sa réponse est celle de l'humain, comme l'est
  déjà celle de « light or full ? ». Une réponse silencieuse à celle-là est un
  trou de revue, exactement comme les deux autres.
  Coût : le sizing check déménage de l'intérieur du pipeline vers son seuil, ce
  qui touche `socle/agents/methodology.md` (section « Why slicing is
  conditional »), la règle du pont de `discipline.md`, et le step `spec` des
  cinq formulas. À articuler avec le chantier 2, qui rouvre déjà les formulas.
  **Tranché par l'Owner le 2026-08-28.** Le mode ne se devine pas et ne se
  négocie pas : il se lit d'un acte explicite de l'humain, sous deux formes
  seulement — une nouvelle session ouverte en indiquant de travailler sur une
  tâche, ou `work on task` prononcé à un moment dans une session en cours. En
  dehors de ces deux formes, aucun agent n'entre dans le flow.
  **Le sens retour est réglé par la même phrase.** Une fois dans une session,
  les petites tâches qui apparaissent en chemin **ne déclenchent pas** de flow.
  L'exception est unique et cumulative : indication directe de l'utilisateur
  **et** un fichier de tâche créé. Sans fichier de tâche, on reste en mode
  **ambiant** — celui de la première version de Chisel, « plan, propose, do the
  work » — sans les steps supplémentaires : « ça doit grosso modo revenir à
  auto-light ».
  **Ce que la décision écarte.** La recommandation du Foreman ci-dessus
  (remonter le sizing check d'un cran pour que sa première question soit « est-ce
  que ça a besoin du pipeline ? ») devient sans objet plutôt que rejetée : si le
  déclencheur est un acte de l'humain, il n'y a plus de classement à faire
  valider par une question au seuil. Le sizing check reste où il est et garde son
  périmètre — le travail qui a déjà un fichier.
  **Ce que la décision referme, lecture du Foreman à confirmer à
  l'implémentation.** G12 laissait ouvert son propre corollaire : qui frappe un
  travail qui n'a pas de fichier. La réponse tombe ici — la session qui possède
  le fil, en mode ambiant, sans Maçon à spawner, puisqu'il n'y a rien à lui
  briefer. Le cadrage que l'Owner avait refusé au moment de G12 n'était pas faux
  sur le fond ; ce qui était fautif, c'était que le Foreman avait classé le
  travail tout seul. Le classement appartient à l'humain ; le mode ambiant est ce
  qui s'applique une fois qu'il a classé.
  **Porteurs à corriger quand ce sera exécuté** — les trois que G12 nommait déjà,
  auxquels la doctrine du déclencheur explicite s'ajoute : la règle du pont de
  `socle/agents/discipline.md`, qui gagne le pendant de sa propre phrase (pas de
  fichier → ambiant, et le pipeline ne s'ouvre que sur un acte de l'humain) ; le
  corollaire du gradient de coût de `socle/agents/methodology.md` ; et la
  première Prohibition du profil `socle/agents/profiles/foreman.md` (« Never
  types the code itself »), qui doit cesser d'ordonner un Maçon là où aucun
  fichier ne peut le briefer. Les cinq formulas ne bougent pas : le sizing check
  n'en sort plus.
  **Différé par l'Owner : « on fera ça plus tard. »** Non affecté à un chantier.
  Recoupement à surveiller : `discipline.md` et le profil Foreman sont aussi
  touchés par le chantier 2.

- ✅ **G14 — Le split spec / travail, tranché en interview le 2026-08-28.**
  Consigné ici parce que le Checker du `spec-review` a eu raison de le réclamer :
  la spec du chantier 2 s'appuyait sur des décisions prises en conversation et
  écrites nulle part, ce qui est exactement le défaut — une décision de l'Owner
  qui ne vit que dans un chat — que ce chantier existe pour supprimer. Les
  décisions ci-dessous priment sur le « suffixe pressenti `-work.md` » de la
  décision B5 et sur le « `***-work` » de la précision du 2026-08-28 : le tiret
  y était une hypothèse, pas un arbitrage.
  **(1) Nommage — les DEUX documents sont suffixés, avec un segment POINTÉ.**
  Proposition de l'Owner : « P-e qu'on peut aussi suffixer la spec ? Et utiliser
  `.spec` et pas `-spec` — `xxxx-my-task.spec.md`, `xxxx-my-task.work.md` ».
  Raison retenue : le point marque un genre de fichier (`.test.ts`,
  `.config.js`), le tiret se lirait comme un mot du nom. Deux gains constatés en
  posant la forme : la symétrie enlève la lecture « la spec, plus un
  appendice », et `.spec.md` trie avant `.work.md`, donc la surface de
  relecture arrive en premier dans l'arbre. Pour une slice :
  `<NN>-<slug>.spec.md` et `<NN>-<slug>.work.md`.
  **Formes écartées, avec leur motif** — `-work` seul : l'invocation
  `work on slice <fichier>` attend la spec, un fichier `-work` juste à côté rend
  la mauvaise invocation naturelle ; `-plan` : il y a une gate humaine sur le
  plan, donc un fichier nommé ainsi se lit comme quelque chose à approuver,
  ce qu'il n'est pas ; `-mason` : nomme un rôle renommable, et inexistant en
  mode ambiant ; `-log`, `-build`, `-scaffold` : collision avec le vocabulaire
  dev courant. `.task.md` a été proposé par l'Owner puis retiré par lui dans la
  même respiration — « Bon partons sur .spec ».
  **Idée consignée, non ouverte :** abandonner le mot « spec » du vocabulaire,
  pas seulement du nom de fichier — « p-e qu'on devrait laisser tomber le mot
  `spec` ». L'Owner l'a ouverte et refermée lui-même ; elle n'est pas un
  chantier.
  **(2) Un document de travail par fichier de spec qui est FRAPPÉ.** Une slice
  en a un, une tâche non découpée en a un ; le parent d'une tâche découpée a un
  `.spec.md` et jamais de `.work.md`, n'étant jamais frappé. Il est créé par le
  Maçon au step `plan` — ni par l'installeur, ni à l'avance — et vit dans le
  même dossier que sa spec. Conséquence utile : une spec sans document de
  travail à côté est une spec jamais frappée, et ça se lit sans rien ouvrir.
  **(3) La frontière des sections, arrêtée section par section.** Au
  `.spec.md` : Context, Scope, Acceptance Criteria, Seams, Architecture /
  system design, Implementation Decisions, Testing Strategy, Slices &
  Dependencies, Deliverables, References, et la Retrospective écrite au
  `close`. Au `.work.md` : le program design et le pseudo-code, le worklog, les
  cases d'implémentation, Notes & Snippets, et les findings de review de
  l'Inspector. Les trois lignes que le Foreman donnait pour contestables —
  Deliverables, Testing Strategy, Retrospective — sont toutes tranchées côté
  spec.
  **(4) La review du `.work.md` est celle de l'INSPECTOR, pas celle de
  l'Owner.** Correction de l'Owner, mot pour mot : « La review n'est pas un truc
  écrit pas l'owner, c'est écrit pas l'Inspector. Ma review à moi se fait dans
  le chat ou via un autre channel. » La sienne n'est donc une section d'aucun
  fichier. La Retrospective est un autre artefact et reste dans la spec.
  **(5) Cycle de vie : commité, régénérable en vol, archivé au `close`.**
  Définition de l'Owner : « supprimable veut simplement dire qu'on peut le
  supprimer, modifier la spec, et repartir ». La fenêtre de suppression se ferme
  au `close`, où le document part à l'archive avec sa spec et n'est jamais
  supprimé. Trois raisons de ne pas le jeter : le `diff-review` lit le program
  design comme pièce à conviction, la section « Sources » du skill `retro`
  nomme le worklog, et la règle 8 de `socle/agents/discipline.md` fait du dépôt
  la seule mémoire.
  **(6) Migration : « on laisse l'historique `done` tel quel, mais renomme les
  taches à faire. »** Inventaire vérifié : six fichiers non terminés sous
  `project-management/tasks/`, l'archive intacte, et tout le reste de `tasks/`
  au vert garde son nom.
  **(7) La zone 🤖 disparaît de la spec.** Le `.spec.md` ne garde que ses deux
  zones 🧑 ; le `.work.md` ne porte aucun marqueur, appartenant au Maçon en
  entier. Effet recherché : « le Maçon n'édite jamais une zone 🧑 » et « le
  Maçon n'édite jamais la spec » deviennent la même phrase.
  **(8) Deux templates**, `project-management/000-template.spec.md` et
  `000-template.work.md`, tous deux fichiers managés du CLI. L'ancien
  `000-task-file-template.md` restera orphelin sur un projet déjà équipé —
  troisième orphelin de sa classe, il rejoint la liste de nettoyage du
  chantier 4 (port Deno).

## Addendum 3 (2026-09-02) — arbitrage S1 : la trace des blocages

- ✅ **G15 — Tout blocage laisse une trace écrite ; elle vit dans les documents
  de la tâche, pas dans le journal du projet.** Tranché à l'oral (2026-09-02),
  en arbitrage du finding S1 de l'Inspector sur les quatre commits de la
  slice 02 (le doctrine livré exigeait un « signal projet partagé » — ligne ⚠️
  datée au journal — que ni la spec parente ni ce fichier n'autorisaient).
  **(1) La traçabilité est ratifiée, la destination est amendée.** Tout
  blocage, dans tous les modes, même quand l'Owner est disponible à l'oral,
  laisse une trace écrite. Mais « c'est pas dans le journal du projet, c'est
  dans les documents de travail » : chaque rôle écrit ses notes dans le
  document qu'il travaille — le Maçon dans le `.work.md`, l'Architecte dans le
  `.spec.md` (ses notes pré-`plan`). La ligne ⚠️ obligatoire au journal
  disparaît de la règle.
  **(2) La forme de la trace : qui, quand.** Chaque note de blocage porte le
  rôle de son auteur et la date **et l'heure** — « qu'on sache, qu'on a un peu
  de traçabilité ». Et si l'Owner répond (à l'oral ou autrement), **sa réponse
  est notée aussi**, au même endroit.
  **(3) L'escalade est ratifiée telle que livrée** : ça remonte toujours d'un
  cran ; au-dessus du Foreman, l'humain, point. La clause supprimée
  (« l'humain n'en entend jamais parler ») reste supprimée.
  **(4) Clarification du Foreman par mode**, dans la ligne de B3(c) : en mode
  default, **l'humain est le Foreman** — la session principale, pas de
  sous-agent Foreman intermédiaire (« un sous-agent de trop et ça consomme
  beaucoup ») ; l'humain parle directement à l'Architecte. En mode auto, un
  Foreman agent existe et orchestre ; il tranche rarement — « il a assez peu
  de connaissances du projet, c'est plus un orchestrateur qu'autre chose » —
  et ce qu'il ne possède pas remonte à l'humain.
  **(5) Le canal de découverte d'une tâche bloquée, tranché le même jour.**
  Pas de signal partagé dédié : en auto sans beads, « je suis dans mon IDE ou
  terminal, l'agent me dit que c'est bloqué » — la session rapporte le blocage
  directement à l'humain quand le run s'arrête. Avec beads, « on utilise la
  feature native de status dans beads » — le bead de la tâche passe au statut
  bloqué ; le bead `escalation` séparé assigné à l'Owner disparaît avec la
  ligne ⚠️ au journal.
  **(6) « L'architecte démarre un maçon » était une façon de parler.**
  Confirmé le même jour : B3(c) tient — l'Architecte rend un artefact et ne
  pilote personne ; c'est le propriétaire du fil qui ouvre la session Mason.
  **(7) Toute décision sur un blocage est tracée, pas seulement celles de
  l'Owner.** Tranché (2026-09-02), sur question remontée par l'Architecte au
  plan-review du round 5 : quiconque tranche un blocage — l'Owner ou le
  Foreman en auto — sa décision est notée au même endroit que la trace du
  blocage, signée rôle + date et heure. Le point (2) se lit donc « quiconque
  répond », l'Owner en étant le cas nommé.

## Addendum 4 (2026-09-02) — réutilisation des rôles, et où vit la mémoire

- ✅ **G16 — Reviewers frais, Maçon réutilisé dans un fil vivant.** Tranché à
  l'oral (2026-09-02), pendant la slice 03 du chantier 2. Les rôles de
  jugement (Architect, Inspector) sont spawnes **frais** quand ils découvrent
  un travail — séparation des pouvoirs ; le même Architect peut re-valider un
  plan qu'il vient de retoquer (il vérifie la résolution de ses propres
  findings). Le **Maçon est réutilisé** : celui qui écrit le plan porte aussi
  les corrections du plan-review ET l'implémentation — « inutile de créer un
  second maçon ». Le « build fresh from the spec/work pair » de la
  méthodologie reste vrai pour la **reprise** (fil interrompu, autre session,
  autre jour) : c'est ce que le document de travail persisté garantit, pas la
  continuité d'un fil vivant.
  **Porteur dû, par la porte des propositions :** cette règle doit vivre dans
  le socle (le profil Foreman, qui possède le spawn, et/ou la méthodologie),
  hors de toute carte de slice du chantier 2 — à embarquer avec les résidus
  `AGENTS.md` / `profiles/README.md` déjà consignés.
- ✅ **G17 — Rien de ce projet ne va dans la mémoire privée d'un assistant.**
  Tranché à l'oral (2026-09-02), verbatim : « Ta mémoire, je m'en fous. Moi,
  je veux enregistrer ça dans chisel. Il faut que les futurs toi ne fassent
  pas la même erreur — et les futurs toi, c'est pas forcément des Claude. »
  Toute connaissance qui mérite de survivre est persistée dans le dépôt — le
  code, les documents de tâche, ce fichier de décisions, la doctrine — jamais
  dans la mémoire propre d'un outil. Appliqué sur-le-champ : la note de
  mémoire écrite plus tôt ce jour est supprimée, remplacée par G16 ici et par
  une ligne d'instruction dans `AGENTS.md`.

## Addendum 5 (2026-09-02) — règle de rédaction

- ✅ **G18 — Prose directe, pas de prose maniérée.** Tranché à l'oral
  (2026-09-02). Le maniérisme substitue l'image à l'énoncé direct — « a dial
  worth turning » pour « a parameter worth varying », « earns its keep » pour
  « this point still matters ». Ces tournures servent à montrer l'auteur, pas
  à porter l'idée, et le lecteur le sent : il travaille plus pour que
  l'auteur parade. Règle : l'énoncé direct d'abord ; une image seulement
  quand elle porte une information que l'énoncé direct ne porte pas.
  S'applique à tout texte produit — doctrine du socle, documents de tâche,
  rapports d'agents, consignes de spawn. Entrée pour les règles de rédaction
  du chantier 5, qui fera le tri dans les textes déjà livrés.

## Addendum 6 (2026-09-10) — chantier 5 en voie rapide

Tranché par l'Owner à l'ouverture du chantier 5, après trois chantiers au
pipeline complet : « avancer plus rapidement cette fois car le coût en token
pour finir est trop élevé […] créer un plan à la volée pour le chantier 5 et
lancer un sous-agent Opus pour l'écriture. Tu te chargeras de la review. »

Application : le Foreman écrit la spec du chantier lui-même (pas d'interview
ni de `slice-task`), un seul agent exécute l'ensemble et tient son document
de travail, et le Foreman relit sur les deux axes (Standards, Spec) sans
Architect ni Inspector sous-agents. Les gates humaines restent : l'Owner a lu
le plan avant lancement et relit le résultat. C'est le régime `chisel-light`
appliqué à un chantier qui s'y prête — mécanique, sans arbitrage restant —
et non une révision de la doctrine : les rulings G16 (reviewers frais) et
Addendum 3 (trace des blocages) restent la règle par défaut.

**Extension au chantier 4 (2026-09-10).** À la clôture du chantier 5, le
Foreman avait déconseillé la voie rapide pour le port Deno (du code, un
Inspector frais sur le diff vaut son prix). L'Owner a tranché l'inverse :
« go chantier 4 même méthodo ». Même application : spec écrite par le
Foreman (`project-management/archive/20260910-1535-deno-port.spec.md`), un
seul agent planifie et frappe, le Foreman relit sur les deux axes. La
réserve du Foreman reste consignée ici ; la revue du diff est la sienne.

## Addendum 7 (2026-09-10) — un code ne voyage jamais seul

- ✅ **G19 — Toute référence porte son nom simple, à chaque mention.**
  Tranché à l'oral (2026-09-10), après un rapport du Foreman qui alignait
  « le 7, puis le 6, puis le 8 », « F1.4 », « G4 », « S2 » : « je sais plus
  qui est quoi. Tu peux noter de **toujours** remettre le nom simple de la
  tache / référence ». Règle : un chantier, une décision, un finding, un
  critère est nommé par ce qu'il est à chaque apparition — « chantier 7, le
  modèle de statuts des tâches », « G17, rien dans la mémoire privée d'un
  assistant » — et le code, s'il est gardé, accompagne le nom sans jamais le
  remplacer. C'est la règle 11 de la discipline (nommer par le sens, citer
  par fichier et titre), qui ne visait que les documents du dépôt, étendue
  aux rapports et messages adressés à un humain, et durcie : la première
  mention ne suffit pas, le lecteur d'un rapport arrive à n'importe quelle
  ligne. Appliqué sur-le-champ dans `socle/agents/discipline.md` (règle 11)
  et dans `socle/agents/profiles/foreman.md` (« Reporting to the Owner »).
  Persisté ici et non dans une mémoire d'assistant, par G17 ; la note de
  mémoire privée « foreman-report-shape » du 2026-08-28, antérieure à G17
  et redondante avec le profil du Foreman, est supprimée à cette occasion.

## Addendum 8 (2026-09-10) — chantier 7, le modèle de statuts des tâches

Interview ouverte le 2026-09-10, une question à la fois, sur la décision F1.4
(statuts : « discussion dédiée à ouvrir »). État de départ : six statuts emoji
dans le template de spec (Not Started, In Progress, Blocked, Complete,
Deferred, Cancelled), le champ `**Status:**` désigné comme seul statut de la
tâche par le glossaire, « awaiting approval » présent seulement dans un
commentaire de la formule supervisée. L'Owner voulait « un vrai cycle : créée,
métier OK, design system OK, reviewed/ready, in progress, stalled… ».

- ✅ **S7.1 — Une seule échelle, pas deux axes.** Le Foreman proposait deux
  axes (une échelle de maturité — créée, validée métier, validée design,
  prête, en cours, terminée — et une condition de santé superposable :
  bloquée, stalled), au motif que « stalled » n'est pas un statut de maturité et qu'une
  échelle unique efface la maturité quand la tâche se bloque. L'Owner a
  tranché l'inverse : « Une seule échelle. » Le statut est une valeur unique
  parmi une suite linéaire ; blocage et panne y prennent place comme les
  autres valeurs. La maturité perdue au passage en bloqué se retrouve dans le
  fichier lui-même (critères cochés, travail présent), pas dans le statut.

- ✅ **S7.2 — Les statuts : neuf sur le chemin, quatre hors chemin, et
  chaque attente humaine porte le nom de ce que l'humain doit faire.** Le
  Foreman avait d'abord proposé une échelle qui ne montrait que le résultat
  des gates (Business OK, Design OK) ; l'Owner a demandé « Où sont les gates
  humaines ? » — la formule par défaut en déclare trois (`spec approved`
  avant plan, `plan approved` avant type, `review arbitration` avant close),
  et c'est l'attente qui doit se voir, pas le résultat. C'est là que se fond
  le `awaiting approval` de la formule supervisée (décision F1.4). Échelle
  retenue (« Partons là dessus ») :

  | Statut | 🧑 | Sens | Étape |
  |---|---|---|---|
  | `creating` | | la spec s'écrit, Checker inclus | interview, spec, spec-review |
  | `waiting-business-approval` | 🧑 | le métier doit valider le besoin | gate spec approved, volet métier |
  | `waiting-design-approval` | 🧑 | le system design de la spec (seams, architecture, décisions) doit être validé | gate spec approved, volet design |
  | `ready` | | approuvée, rien ne la retient, attend un Maçon | frontière |
  | `planning` | | le Maçon écrit son program design | plan, plan-review |
  | `waiting-plan-approval` | 🧑 | le plan attend le feu vert — utile en human-in-the-loop ; en mode factory « pas la peine, on laisse le maçon coder » | gate plan approved |
  | `in-progress` | | le Maçon frappe | type, verify |
  | `waiting-diff-approval` | 🧑 | les findings attendent l'arbitrage | gate review arbitration |
  | `done` | | critères cochés, archivée | close |

  Noms fixés par l'Owner le 2026-09-10, en kebab-case, « utilisables par les
  humains » et transposables tels quels dans un tracker (« dans Plane ça
  donnerait "Review - Métier" »). L'Owner a aussi demandé de dire « statut »
  et non « barreau » (« C'est quoi ce wording de l'espace encore... »).
  Hors chemin, à n'importe quel statut : `blocked` (attend une dépendance
  nommée), `stalled` (personne n'avance, rien à attendre), `deferred`,
  `cancelled` — mêmes noms en kebab-case, non relistés par l'Owner mais non
  contestés.
  **« Design » s'entend au sens large — le system design de la spec, ses
  seams et son architecture — et pas du tout au sens « UI design »**
  (précision de l'Owner le 2026-09-10, après que le Foreman avait lu
  « design system OK » comme une validation d'interface ; le Foreman a
  corrigé cette ligne). Toute tâche a donc un design à valider ; il n'y a pas
  de statut à sauter pour une tâche sans écran.
  Business et Design restent deux statuts successifs plutôt qu'un seul
  « waiting-spec-approval » : c'était la liste d'origine de l'Owner et, dans une
  équipe, ce sont deux personnes. Dans le preset auto les statuts 🧑 sont
  sautés (pas de gate) ; dans le preset supervisé, seuls les deux premiers
  arrêtent le run. Une recherche sur « waiting- » dans le
  workspace donne la vue « où un humain est attendu », que l'ancien modèle à
  six emoji ne permettait pas.

- ✅ **S7.3 — Une seule échelle pour tous les workflows ; chaque formule
  choisit son chemin dedans.** Question de l'Owner : « Est-ce que ces status
  sont les memes pour tous les workflows ? » Oui : les treize valeurs vivent
  une fois (template de spec, glossaire du glue) ; chaque étape de chaque
  formule dit dans son corps sur quel statut elle pose la tâche. Default
  traverse tout ; supervisé s'arrête à `waiting-business-approval` et
  `waiting-design-approval` seulement ; auto saute les quatre statuts 🧑
  (sans gate, pas d'attente). La recherche « waiting- » répond pareil quel
  que soit le preset, et le mapping vers un tracker se fait une fois.
  **Business puis design : deux lectures d'une même spec dans le default, et
  deux passes d'écriture là où deux rôles valident.** L'Owner : « Comme c'est
  souvent 2 roles effectivement, ça vaut le coup de séparer ça en 2 dans
  certains workflows. » Le split de l'étape `spec` en deux étapes gatées est
  une variante de formule à écrire quand une équipe en aura besoin, pas un
  statut de plus : les deux formules posent les mêmes deux statuts d'attente.
  Le chantier livre l'échelle, sa pose dans les cinq formules existantes, et
  note la variante à deux passes comme extension prévue.

- ✅ **S7.4 — Le propriétaire du fil pose le statut aux frontières d'étape ;
  chaque étape de la formule dit dans son corps où elle laisse la tâche.**
  Tranché « ok » le 2026-09-11. C'est la règle actuelle (« le propriétaire du
  fil maintient le statut dans la spec, seul ; le Maçon n'y touche jamais »)
  rendue explicite : une ligne par étape dans les cinq formules (« cette
  étape se termine en `waiting-plan-approval` ») donne l'endroit unique où
  lire la correspondance étapes → statuts. En default c'est la session de
  l'Owner ; en auto c'est le Foreman qui orchestre. Hors chemin : `blocked`
  est posé par le propriétaire du fil quand une session lui rapporte un
  blocage (canal tranché à l'Addendum 3, la trace des blocages) ; `deferred`
  et `cancelled` par l'humain, à la main. `stalled` fait l'objet de la
  décision suivante : personne n'est en séance sur une tâche stalled.

- ✅ **S7.5 — `stalled` est posé par un humain, sur un critère écrit dans le
  template ; plus tard, par un orchestrateur AI.** Tranché le 2026-09-11 :
  « humain ou orchestrateur AI plus tard ». Aucune étape de formule ne peut
  l'écrire, puisque personne n'est en séance sur une tâche stalled. Le
  critère est une décision, pas une mesure : « personne n'avance dessus, rien
  de nommé à attendre, et personne ne compte s'y remettre à court terme » —
  un seuil en jours reste une heuristique (une spec qui attend une validation
  pendant des vacances n'est pas en panne). Ce chantier n'outille rien : la
  détection (« qu'est-ce qui dort ») revient au chantier 6, le wayfinder
  local-first, ou à un orchestrateur AI qui passe le workspace en revue, et
  elle rapporte sans éditer tant que la décision S7.4 (le propriétaire du fil
  pose le statut) tient — l'orchestrateur qui posera `stalled` sera ce
  propriétaire.

- ✅ **S7.6 — La ligne de statut porte la valeur seule : `**Status:**
  waiting-design-approval`, sans emoji devant.** Tranché « valeur seule » le
  2026-09-11. Le nom fait le repérage que l'emoji faisait et, en plus, la
  recherche dans le workspace ; un marqueur par famille (🧑 attente, 🔨
  travail, ⛔ hors chemin) serait une deuxième chose à tenir cohérente et
  personne ne l'écrirait dans un tracker. Les six emoji 🔴 🟡 🟠 🟢 ⚪ ⚫
  disparaissent du template de spec (« Status Indicators »), du glue (§B1 ·
  Where task statuses live), du skill slice-task et de la page de changement
  de cas vers beads (`CHANGING-CASE.md`), qui les citent.

- ✅ **S7.7 — Sous beads, la valeur fine vit dans le bead, nativement, un
  seul endroit ; deux traductions de nom, et `bd ready` reste la frontière
  du Maçon.** L'Owner a douté de l'affirmation du Foreman (« bd n'a que
  quatre ou cinq statuts natifs ») : « t sur sur qu'on peut pas stocker
  d'autres status dans beads ? » Sondé le 2026-09-11 sur bd 1.2.2 dans un
  dépôt jetable :
  - `bd config set status.custom "nom:catégorie,…"` déclare des statuts
    supplémentaires, avec une catégorie parmi active / wip / frozen / done ;
    la config est dans la base, donc committée et partagée. `bd list`
    respecte les catégories (montre active et wip, cache frozen et done) et
    `bd list --status <x>` filtre sur n'importe quel statut custom.
  - `blocked` et `deferred` sont natifs et refusés en custom (« collides
    with built-in ») : mêmes noms des deux côtés.
  - `bd ready` (ouvert et aucune dépendance ouverte en amont) ne voit que le
    natif `open` : un statut custom `ready` en est invisible. Vérifié avec
    une dépendance : en écrivant notre `ready` comme `open` dans la base,
    `bd ready` montre l'amont libre, cache l'aval bloqué par l'amont
    (`bd blocked` le liste) et cache une spec en `waiting-design-approval`.
    C'est exactement « prête à être chopée par un Maçon » (Owner).
  - `bd stats` ne compte pas les statuts custom (zéro partout) : accepté.
  Décision : la règle actuelle « `**Status:** tracked as <id>`, seul endroit
  du statut » tient sans amendement. Le skill chisel-beads déclare la liste
  `status.custom` avec ses catégories comme étape du changement de cas, et
  documente **deux traductions de nom, les seules** : `ready` (fichier) ↔
  `open` (base), `in-progress` (fichier) ↔ `in_progress` (base) — « ok pour
  in_progress » (Owner, 2026-09-14). `bd ready` reste la commande de frontière
  du Maçon ; « pour sûr faudra utiliser le `--status` pour les autres
  statuts » (Owner) : `bd list --status waiting-plan-approval`, etc. Les
  neuf autres valeurs s'écrivent à l'identique. Catégories retenues :
  `creating`, `waiting-business-approval`, `waiting-design-approval` :
  active ; `planning`, `waiting-plan-approval`, `waiting-diff-approval` :
  wip ; `stalled` : frozen ; `done`, `cancelled` : done.

- ✅ **S7.8 — Toutes les lignes de statut du dépôt sont réécrites, à la
  main, dans le chantier ; la table de correspondance est publiée pour les
  dépôts consommateurs, sans outil.** Tranché « Si tu veux » le 2026-09-14,
  sur recommandation du Foreman. Inventaire : 23 lignes `**Status:**` dans
  `project-management/tasks/`, 20 dans l'archive, aucune lecture de statut
  dans `src/` (rien à changer côté CLI) ; les emoji vivent dans le template
  de spec (racine et copie empaquetée `socle/templates/`), le glue §B1, le
  skill slice-task et `CHANGING-CASE.md` du skill chisel-beads. Table :
  🔴 Not Started → `creating` ou `ready` selon l'état réel de la spec (six
  fichiers ouverts, jugement au cas par cas) ; 🟡 In Progress →
  `in-progress` ; 🟠 Blocked → `blocked` ; 🟢 Complete / Done / Delivered →
  `done` ; ⚪ → `deferred` ; ⚫ → `cancelled` ; le texte libre qui suit (date,
  raison) est conservé. Raison : le modèle repose sur la recherche dans le
  workspace, et l'archive fait partie de ce qu'on cherche ; un vocabulaire à
  moitié migré rend `grep done` faux. Pour les consommateurs, la table va
  dans le journal du socle et le template ; l'Owner l'applique à la main
  quand il met un dépôt à jour (règle 10 supprimée à cette fin). Noté en
  passant : dix-sept fichiers Complete/Done dorment dans `tasks/` au lieu de
  l'archive — corvée séparée, que le chantier peut embarquer.

**Chantier exécuté et clos le 2026-09-15**, en voie rapide (Addendum 6) :
spec `project-management/archive/20260914-2230-task-status-model.spec.md`,
un agent a planifié et frappé (huit commits, `f66c761` … `3553388`), le
Foreman a relu sur les deux axes et typé deux corrections (le preset light
reculait d'un statut après la revue humaine ; la table de migration n'avait
pas le cas `blocked`). Reste au plan, hors chantier : dix-sept fichiers
`done` dorment dans `tasks/` au lieu de l'archive, et la règle d'archivage
n'a pas de cas pour un parent à moitié fait.

## Addendum 9 (2026-09-15) — chantier 8, le skill codebase-audit, exécuté

Sur le « go » de l'Owner après la clôture du chantier 7 (le modèle de
statuts des tâches), sans interview : la décision G4 (distiller un skill
codebase-audit) fixait déjà le protocole. Voie rapide (Addendum 6) : spec
`project-management/archive/20260915-1442-codebase-audit-skill.spec.md`
écrite par le Foreman, un agent a planifié et frappé (`8da44ec`,
`f976179`, `91b4ab6`), le Foreman a relu sur les deux axes. Un choix du
Foreman, réversible : le skill est invoqué à la main
(`disable-model-invocation: true`), un audit étant toujours une décision
humaine ; en contrepartie, la table « Side lanes » de la discipline gagne la
ligne qui le rend trouvable. Le skill n'a pas été exercé sur ce dépôt : sa
première vraie passe est une décision de l'Owner. Le plan d'action de la
revue 360 n'a plus qu'un chantier ouvert : le 6, le wayfinder local-first,
que le Foreman recommande d'ouvrir après la fusion de `review-360` dans
`main`.

## Addendum 10 (2026-09-15) — `main` ne bouge que sur un oui explicite ; le travail continue sur `v2`

- ✅ **G20 — Fusionner dans `main` demande l'accord explicite de l'Owner,
  sur cette action précise.** Le Foreman avait recommandé la fusion de
  `review-360` dans `main` avant d'ouvrir le chantier 6, puis a lu le « go »
  suivant de l'Owner (donné pour ouvrir le chantier) comme couvrant aussi la
  fusion : `main` avancé en fast-forward de c8adc51 à 2a28dd3 et pushé.
  L'Owner : « Et tu me dis que tu as update main là ? O.o », puis « J'ai
  rollback main, continous de travailler sur une branche v2 ». Règle : ce
  qui quitte la branche de travail (fusion dans `main`, publication) attend
  un oui de l'Owner sur cette action même, jamais inféré d'un « go » donné
  sur un autre sujet. Inscrite dans `socle/agents/profiles/foreman.md`
  (« Decides within what it owns »). `main` est revenu à c8adc51 par
  l'Owner ; le Foreman a créé `v2` depuis le dernier commit de
  `review-360` (2a28dd3) et y poursuit ; `review-360` reste telle quelle.

## Addendum 11 (2026-09-15) — chantier 6, le wayfinder local-first

Interview ouverte le 2026-09-15 sur la décision F1.1 (wayfinder gardé et
adapté local-first). Le Foreman a d'abord dressé ce que le tracker externe
couvrait dans le skill actuel — unités adressables, parent-enfant, labels,
claim, blocage natif, requête de frontière, résolution, concurrence — et ce
que le local a déjà : la ligne `**Blocked by:**` des slices, les statuts du
chantier 7 (le modèle de statuts des tâches) pour la frontière, git pour la
concurrence, rien pour le reste.

- ✅ **W6.1 — La carte respecte l'idée du skill d'origine ; carte et tâches
  sont deux entités ; la carte finie se transforme en tâches ou slices une
  fois l'exploration terminée, pas avant.** L'Owner (2026-09-15) : « le
  wayfiding doit respecter l'idée de la skill originale, puis on doit
  pouvoir transformer les maps finales en tasks/slice mais une fois
  l'exploration terminée. Ce sont 2 entités différentes. »

- ✅ **W6.2 — Une carte est un dossier hors de `tasks/`, avec un index et
  un fichier par décision.** Tranché « Ok » le 2026-09-15. Un dossier par
  carte, `project-management/maps/<time-id>-<destination>/`, déclaré par une
  ligne « Maps » en §A du glue ; `MAP.md` pour l'index tel que le skill
  d'origine le définit (destination, notes, décisions prises, not yet
  specified, out of scope) ; un fichier par décision ouverte,
  `<NN>-<question>.md`, portant la question, son type, son claim, ses
  bloqueurs, son statut, et recevant la réponse à la résolution. La
  transformation en tâches ou slices, à la fin de l'exploration, est une
  étape à part qui lit la carte et écrit dans `tasks/` par le chemin normal ;
  la carte est ensuite archivée avec ses décisions. Écartés : un dossier
  dans `tasks/` (décisions et tâches mélangées dans toute recherche de
  statut) ; un seul fichier par carte (deux sessions éditant le même
  fichier).

- ✅ **W6.3 — Le mot « ticket » reste dans le skill wayfinder.** Le Foreman
  proposait « waypoint » (ou « decision », « question ») pour les fichiers
  de décision, au titre de la règle du glossaire qui réserve « ticket » aux
  trackers externes et de la dernière phrase de F1.1. L'Owner, après avoir
  relu les passages du skill qui emploient le mot : « je pense que ne
  devrait pas y toucher ». Le « decision ticket » du skill d'origine est
  son vocabulaire propre, il désigne la question à trancher avec son type,
  son claim, ses bloqueurs et sa fermeture, et il vaut quel que soit le
  support — fichier local ou issue d'un tracker. Conséquence pour le
  chantier : la phrase du glossaire (`socle/agents/reference.md`, « We do
  NOT use the word "ticket" for local work ») dit l'exception — les tickets
  d'une carte wayfinder gardent leur nom, une carte n'étant pas du travail
  local au sens des tâches — et la dernière phrase de F1.1 est barrée.

- ✅ **W6.4 — Les tickets d'une carte gardent les états du skill d'origine ;
  l'échelle de statuts des tâches (chantier 7) ne s'y applique pas.** Le
  Foreman proposait de réutiliser un sous-ensemble de l'échelle (`ready`,
  `blocked`, `in-progress`, `done`, `cancelled`). L'Owner (2026-09-15) :
  « Le wayfinding est pas lié au chantier, en tout cas pas les meme
  échelles. Tu laisse ça de coté. » Un ticket est donc ouvert ou fermé,
  réclamé ou non (le claim est une ligne à part, qui dit qui), bloqué ou
  non par ses lignes de blocage — les mots du skill, transposés en lignes
  d'en-tête de fichier, sans emprunt au vocabulaire des tâches.

- ✅ **W6.5 — Interview close par l'Owner : le wayfinder est un skill à
  part, avec un dossier à part, sans lien avec le reste ; l'utilisateur
  transforme lui-même les conclusions en tâches.** Le Foreman posait une
  question sur le cas beads ; l'Owner (2026-09-15) : « WAYFINDER N'A RIEN À
  VOIR AVEC LE RESTE. Je sais meme pas ce qu'on fout ici. Wayfinder c'est
  un skill spécifique avec un dossier spécifique, c'est à l'utilisateur de
  transformer les conclusions en tache (on peut proposer un skill pour ça
  mais pas urgent). » Périmètre du chantier, réduit d'autant : donner une
  existence au « local-markdown tracker » que le skill nomme sans qu'il
  existe — un dossier `maps/` sous la racine du workspace, `MAP.md` et un
  fichier par ticket (question, type, bloqueurs, claim, résolution) —, rendre
  vraies les phrases du skill qui supposaient un tracker, garder le tracker
  externe en option comme dans le skill d'origine. Ni beads, ni statuts de
  tâches, ni étape de transformation en tâches : un skill pour cela est
  noté comme possible et non urgent. Les questions 3 et 4 du Foreman
  (statuts, beads) sont retirées.

**Chantier exécuté et clos le 2026-09-15**, en voie rapide (Addendum 6) :
spec `project-management/archive/20260915-1611-wayfinder-local-first.spec.md`,
un agent a planifié et frappé (`302af0f`, `46cb061`, `8d56261`), le Foreman
a relu sur les deux axes sans correction. Le plan d'action de la revue 360
n'a plus de chantier ouvert. Restent, hors plan : la republication JSR en
0.1.1 (acte de l'Owner), la fusion de `v2` dans `main` (acte de l'Owner, G20),
les deux corvées notées au chantier 7 (dix-sept fichiers `done` dans
`tasks/`, la règle d'archivage sans cas pour un parent à moitié fait), et le
skill « carte finie → tâches » noté possible et non urgent en W6.5.

## Addendum 12 (2026-09-15) — « on boucle tout ça » : le workspace rangé

Sur « Ok bon on boucle tout ça » (Owner, 2026-09-15), le Foreman a réglé
les deux corvées notées au chantier 7 (le modèle de statuts des tâches) par
une décision plutôt qu'une règle, réversible par git :

- Les parents chisel v1 et chisel v2 étaient finis à un acte près, écrit
  deux fois (slice 06 de v1, critères humains de la slice 06 de v2) : la
  migration des pilotes réels de l'Owner. Cet acte devient une tâche
  autonome de l'Owner, `tasks/20260915-1636-migrate-the-pilots.spec.md`,
  statut `ready` ; la slice 06 de v1 est `cancelled — superseded`, la slice
  06 de v2 est `done` avec ses deux critères barrés et reportés ; la slice
  07 de v1 (release) est `done`, livrée par le port Deno et la publication
  JSR, son critère npm amendé en `deno x`. Les deux parents passent `done`
  et partent à l'archive avec leurs dossiers entiers, comme la règle le dit
  déjà : **pas de nouveau cas dans la règle d'archivage** — un parent dont
  les seules slices ouvertes attendent un acte humain se ferme quand cet
  acte a sa propre tâche.
- Les deux fichiers isolés `done` (`field-test-fixes`, `philosophy-doc`)
  rejoignent l'archive.
- La tâche « Chisel equips itself with the socle it ships »
  (`tasks/20260826-2302-chisel-dogfoods-itself.spec.md`), bloquée sur la
  clôture de v2, passe `ready` : c'est le chantier suivant que le Foreman
  recommande, ce dépôt n'ayant toujours pas de `.agents/`.
- Le README gagne un paragraphe « Releasing », demandé par la slice release.
- Hors de portée du Foreman, actes de l'Owner : la republication JSR en
  0.1.1, la fusion de `v2` dans `main` (G20).
- **Migration des pilotes : différée le jour même.** L'Owner, après
  explication de la tâche : « Pour le moment on clot cette tache, je suis
  pas sur sur de ce qu'on a fait avec chisel v2 ... donc je migrerais pas
  encore. » Statut `deferred`, motif sur la ligne ; la tâche reste dans
  `tasks/` comme rappel, rien n'en dépend. L'incertitude de l'Owner sur ce
  que v2 a livré est notée : la tâche de dogfooding (installer le socle dans
  ce dépôt) est aussi la façon la plus directe de le voir.

## Addendum 13 (2026-09-15) — `seam` ne se traduit jamais

- ✅ **G21 — Les mots du socle restent dans la langue du socle : `seam` ne se
  traduit jamais, ni aucun terme du glossaire, quelle que soit la langue du
  rapport.** L'Owner (2026-09-15), après des rapports du Foreman qui disaient
  « coutures » : « Note dans les règles de jamais traduire `seam`. » Le mot
  est le concept ; une traduction est un second mot que le lecteur doit
  remapper. Inscrit dans `socle/agents/profiles/foreman.md` (« Reporting to
  the Owner »). Les deux « coutures » de l'Addendum 8 sont corrigés en
  « seams ».

## Addendum 14 (2026-09-15) — le questionnaire et le `AGENTS.md` écrit à la main

Sur la question de l'Owner « Est-ce qu'il faut clean nos tasks pour que ça
soit bien fonctionnel d'après toi ? », le Foreman a fait un essai à blanc de
`chisel init` sur une copie du dépôt : rien à nettoyer, mais le bloc installé
se pose sous le texte écrit à la main de `AGENTS.md` et rien dans le flux ne
réconcilie les deux — le questionnaire ne mentionne jamais `AGENTS.md`.
L'Owner : « OK ben ça c'est un problème, c'est couvert par le questionnaire
post-install ? », puis « ok » à la recommandation du Foreman. Chantier en
voie rapide, clos le même jour :
`project-management/archive/20260915-1701-setup-reconciles-agents-md.spec.md`
(`453d177`, `8085b75`, `5c489d4`, revue du Foreman sans correction de fond).
Le skill `chisel-setup` gagne l'étape 7, « One voice in `AGENTS.md` »,
exécutable seule : tri en trois piles (couvert, propre au projet,
contradictoire), rien d'effacé sans un oui, le bloc jamais édité à la main.
La tâche de dogfooding (`tasks/20260826-2302-chisel-dogfoods-itself.spec.md`,
`ready`) s'appuiera dessus pour son critère « `AGENTS.md` rewritten ».

## Addendum 15 (2026-10-29) — Chisel traite une tâche, il n'orchestre pas

L'Owner, après six semaines d'usage de la v1 sur le terrain : « la v2 avec
ses sous-agents était trop compliquée, les modèles Opus actuels sont trop
bons pour qu'on les guide autant », et « Chisel ne gère pas d'orchestration
complexe. Son but, c'est de gérer une tâche de l'écriture du plan et des
specs si elles ne sont pas claires, jusqu'à son commit. »

Les décisions sont gravées dans `CHARTER.md`, à la racine. Cette page prime
sur tout ce registre là où ils divergent. En résumé :

- ✅ **Chisel traite une tâche**, du plan au commit, en clarifiant la spec
  d'abord si l'intention n'est pas claire. Il n'est pas une lib
  d'orchestration : enchaîner les tâches, les planifier, les paralléliser,
  parler au tracker, ouvrir ou merger une PR, c'est la couche du dessus.
- ✅ **Le Foreman disparaît.**
- ✅ **L'Architect est le rôle par défaut** de l'agent à qui l'humain ou un
  orchestrateur parle, dans un long fil qui se compacte ou un fil par
  chantier. Il cadre, pose les questions, lance un Crewmate, arbitre, relit
  et corrige le plan, et fait remonter les questions clés.
- ✅ **Le Crewmate** écrit le plan selon le template, s'arrête pour la
  relecture de l'Architect, puis code. Il finit par le skill `code-review`.
- ✅ **Le Typist est optionnel** et dépend des modèles : utile quand il
  tourne sur un modèle moins cher que l'Architect et le Crewmate. Par
  défaut, le Crewmate tape lui-même.
- ✅ **La revue de code reste en sous-agents neufs**, lancés par
  `code-review` : c'est un des seuls moments où changer de contexte est
  essentiel.

Les faits de terrain qui fondent ces décisions viennent du fil
orchestrateur Apollon, sous v1 depuis le 3 août : onze Crewmates, aucun
n'a délégué la frappe, chaque passage de `code-review` a lancé deux
relecteurs neufs, une retouche est partie sans revue.

Pas encore tranché, donc pas gravé : ce que deviennent les formulas et
leurs cinq presets, le modèle à treize statuts, beads, les profils Checker
et Inspector, et la branche qui sert de base à la suite. La version 0.2.0
préparée sur `v2` le 16 septembre n'est pas publiée et ne doit pas l'être
telle quelle : elle livre le Foreman et les cinq presets.

## Addendum 16 (2026-10-29) — corrections de l'Owner sur la charte, et les quatre points tranchés

L'Owner, le même jour, sur la première version de `CHARTER.md` :

- **Le tracker et la PR sont dans le périmètre.** « Pousser / modifier une
  tâche sur le tracker et ouvrir une PR, c'est complètement dans ses
  cordes, c'est pas de l'orchestration. » L'orchestration, c'est surveiller
  le tracker pour lancer des agents.
- **Un Architect dans un fil long peut parler à plusieurs Crewmates.**
- **Pas de sous-agent sans nécessité** : c'est moins cher et moins de
  context engineering ; la v2 coûte effectivement plus cher que la v1. Il
  cite l'article d'Anthropic sur le repli des sous-agents dans la boucle
  principale.

Les quatre points laissés ouverts par l'Addendum 15 :

1. ✅ **Le workflow s'écrit en prose**, comme en v1. Les formulas et les
   cinq presets partent. L'Owner : « p-e que la prose suffit pour Chisel ».
2. ✅ **Chisel s'applique quel que soit le tracker** : une issue Plane, une
   ligne beads ou un fichier ; l'agent a le skill qui lit et met à jour la
   tâche, puis suit la méthode. Les treize statuts partent ; la tâche garde
   ceux dont elle a besoin pour elle-même.
3. ✅ **Checker et Inspector partent**, et avec eux les fiches de profils,
   que l'Owner juge inutiles et trop longues. L'Architect les a confirmées
   inutiles : la v1 tourne en production sans elles, et l'article cité
   recommande des skills plutôt que des sous-agents spécialisés.
4. ✅ **La suite part de `v2`.**

`CHARTER.md` est réécrite en conséquence. L'Owner : « Je te laisse faire
ça » ; l'alignement du socle sur la charte est ouvert comme tâche.

## Addendum 17 (2026-11-01) — la revue crit de l'Owner sur la charte et le workflow

L'Owner a relu en crit tout le travail de `v2` depuis la charte. Ce qu'il
a tranché :

- ✅ **Merger et publier dépendent du projet.** « Ça varie de repo en repo.
  Merger et publier peuvent être des actions finales. » Le glue gagne une
  section « I · Merge and publish » ; sans réglage, l'agent attend la
  parole explicite de l'humain, comme avant.
- ✅ **L'Architect est le chef de projet**, joué par le fil auquel on
  parle, de préférence long. Personne ne lance d'Architect. Les
  corrections d'après revue reviennent au Crewmate qui a écrit le code.
- ✅ **La charte dit ce qu'est chisel, pas son histoire.** « Ce qui part »
  relève du journal (entrée 36) ; les faits terrain restent à
  l'Addendum 15.
- ✅ **Une tâche peut être simplement le message du prompt.**
- ✅ **La session de secours sans sous-agent disparaît** : « Ça ne devrait
  plus arriver. »
- ✅ **Le journal s'appelle `JOURNAL.md`**, dans chisel et dans les repos
  équipés, pour lever la confusion avec un changelog de release.
  `chisel-upgrade` renomme `CHANGELOG.md` ou `LOG.md`.
- ✅ **Pas de consigne d'analyse du code pour juger si une tâche est
  claire** : un modèle frontier le fait de lui-même.

Reste ouvert : **l'Architect apporte-t-il de la valeur sur une tâche
seule ?** L'Owner l'utilise comme chef de projet qui pilote plusieurs
Crewmates, et propose de mesurer sur Crucible si un Crewmate en
sous-agent paie face au fil principal qui code lui-même, avec la revue en
sous-agents neufs.

## Addendum 18 (2026-11-03) — le Typist par défaut

Rapporté par Dédale, sur le coût de chisel-intentions (24 $, 383 appels,
tout en Opus, aucun Typist) : « logiquement Chisel a un rôle typist :
secondmate opus → crewmate opus → typist sonnet voire haiku. Ça devrait
être contrôlé par Chisel […], donc c'est bizarre que ça ne se fasse pas
automatiquement. » L'Owner a dit « ok » au nouveau défaut, dans une PR à
part. Ce qui remplace « Le Typist est optionnel » de l'Addendum 15 :

- ✅ **Le plan approuvé, le Crewmate lance un Typist** au tier *mid*, ou
  *cheap* si le plan est mécanique ; la cascade de `reference.md`, « Model
  tiers », résout le modèle.
- ✅ **Le Crewmate ne tape lui-même** qu'une retouche de quelques lignes, ou
  tant que le plan n'est pas arrêté, et il le dit dans le worklog du
  document de travail.
- ✅ **Les reviewers restent *frontier*.**

## Addendum 19 (2026-11-03) — le Crewmate devient le Mason

Dans le Harness, « crewmate » nomme la session par tâche lancée par un
secondmate, qui joue l'Architect de chisel. Un même mot pour deux rôles a
fait sauter une lecture de plan (tâche chisel-intentions). L'Owner :
« Chisel ne doit pas parler de crewmate. Architect → Mason → Typist. »

- ✅ **Le rôle s'appelle le Mason** partout hors historique ; l'acteur de
  `chisel-beads` devient `mason`. Ce qu'il fait ne change pas. Les addenda
  précédents gardent « Crewmate ».
- ✅ **Le Typist ne coche que ce qui a vraiment tourné**, sur la vraie
  cible ; un essai à blanc ou sur une copie va dans le worklog, la case
  reste ouverte (retour d'un projet équipé, tâche id-by-rivoli).

## Addendum 20 (2026-12-25) — le Mason sur demande, à l'essai

L'Owner : « Pour le moment je pense qu'on peut tester Chisel sans macon
oui. » C'est une première réponse à la question laissée ouverte par
l'Addendum 17. Les essais mesurent le coût du Mason et voient mal la
qualité : ils ne disent pas que le résultat est le même sans lui.

- ✅ **Par défaut, l'Architect mène la tâche** : plan, lancement du Typist,
  `code-review`, clôture. Le Typist et les reviewers neufs ne changent pas.
- ✅ **Le Mason reste, sur demande** de l'humain. Le second cas, plusieurs
  tâches ou slices à faire avancer en même temps, vient de l'agent, pas de
  l'Owner.
- ✅ **Celui qui a mené la tâche corrige les commentaires de la review
  humaine.** Cela remplace « The Mason who did the work fixes the comments »
  (« toujours le maçon qui a bossé ! Toujours. ») : la raison, garder celui
  qui a le contexte, reste.
- ✅ **Retour en arrière** : « Launch a Mason for every task. » dans
  l'`AGENTS.md` du projet.

Ces choix entrent en vigueur avec la fusion de la pull request, sur le go de
l'Owner.

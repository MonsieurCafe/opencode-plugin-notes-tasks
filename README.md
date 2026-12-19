# Notes & Tasks pour OpenCode

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![OpenCode](https://img.shields.io/badge/OpenCode-Desktop%202.6.4-blue)](https://opencode.ai)
[![Langues](https://img.shields.io/badge/langues-5-green)](#langues)

Un plugin pour **OpenCode Desktop** qui ajoute un panneau latéral d'**idées** et de **tâches**, par projet, avec un miroir Markdown et le suivi de consommation de tokens.

## Fonctionnalités

- **Panneau latéral droit** avec deux colonnes : Idées et Tâches.
- **Création, modification, suppression et validation** des éléments.
- **Date de création** et **date de validation** conservées séparément.
- **Transformation d'une idée en tâche** en un clic, sans perdre les dates.
- Les éléments validés deviennent grisés, barrés et descendent en bas de leur colonne.
- **Compteurs** dans la pastille au-dessus du composer : nombre d'idées et de tâches non validées.
- **Pastille de consommation** : tokens d'entrée, de sortie, de raisonnement, cache, coût de la session et total du projet.
- **Cinq langues** : français, anglais, espagnol, italien, vietnamien.
- **Détection automatique** de la langue d'OpenCode, avec choix manuel mémorisé.
- **Stockage par projet** dans `.opencode/notes/notes.json`.
- **Miroir Markdown** généré dans `.opencode/notes/NOTES.md`, dans la langue choisie.
- Accessible depuis la pastille, le menu **+**, la palette de commandes et la commande slash `/notes`.

## Installation

### Depuis GitHub

```sh
opencode plugin add github:MonsieurCafe/opencode-plugin-notes-tasks
```

### Depuis un dossier local

```sh
git clone https://github.com/MonsieurCafe/opencode-plugin-notes-tasks.git
```

Puis déclare le dossier dans le `opencode.json(c)` **global** de l'utilisateur, car OpenCode Desktop lit les parties GUI depuis ce fichier :

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["C:/path/to/opencode-plugin-notes-tasks"]
}
```

Après modification de la configuration, recharge OpenCode :

```sh
opencode reload
```

### Paquets prêts à l'emploi

Les paquets sont disponibles dans le dossier [`release/`](release/) :

- [Paquet npm (`.tgz`)](release/opencode-plugin-notes-tasks-0.2.0.tgz)
- [Archive ZIP](release/opencode-plugin-notes-tasks-0.2.0.zip)

L'archive ZIP contient le plugin complet, sans `node_modules`. Tu peux l'extraire et pointer la configuration vers le dossier extrait.

Lors de la première utilisation, OpenCode Desktop demande d'activer le plugin et d'autoriser la capacité **server-rpc** (appel des méthodes RPC du plugin serveur). L'approbation est liée à l'empreinte des fichiers du plugin : chaque modification du dossier `gui/` redemande une activation.

> Depuis OpenCode 2.6, l'interface graphique utilise le système de plugins **Psychoscript** (`gui/plugin.toml` + `gui/init.ts`). L'ancien bundle Electron `dist/gui-experimental.cjs` n'est plus chargé.

## Utilisation

- Clique sur la pastille **`3 idées · 4 tâches`** pour ouvrir ou fermer le panneau.
- Le panneau est aussi accessible depuis le menu **+** du panneau latéral, la palette de commandes (`Ouvrir le panneau Idées & tâches`) et la commande slash `/notes`.
- Clique sur la pastille de consommation pour voir le détail : entrée, sortie, raisonnement, cache, coût, total projet.
- Coche une case pour valider un élément : il devient grisé, barré et descend en bas de sa colonne.
- Chaque élément affiche sa **date de création** et, une fois validé, sa **date de validation**.
- Sur une idée, l'icône flèche (visible au survol de la carte) la transforme en tâche.
- Le bouton **téléchargement** régénère `NOTES.md` dans la langue choisie.
- Le bouton **rafraîchir** recharge les notes depuis le disque.

## Langues

- Langues disponibles : **français**, **anglais**, **espagnol**, **italien**, **vietnamien**.
- Par défaut, aucune langue n'est imposée : le plugin lit la langue de l'interface OpenCode (`I18n`) et la suit.
- Le choix explicite est mémorisé dans le store global du plugin (`prefs`) et s'applique à tous les projets.
- L'entrée **Automatique (OpenCode)** permet de revenir à la détection.
- Les dates, nombres et coûts utilisent la langue choisie.
- `NOTES.md` est régénéré dans la langue choisie lors des mutations, de l'export ou d'un changement de langue.

## Stockage

Par projet, à la racine canonique du projet (donc partagé entre worktrees) :

```text
<projet>/.opencode/notes/notes.json
<projet>/.opencode/notes/NOTES.md
```

`notes.json` est la source de vérité. `NOTES.md` est généré automatiquement après chaque modification ; il n'est pas relu. Les écritures JSON sont atomiques et sérialisées.

`notes.json` contient aussi `settings.locale`, la langue utilisée pour générer `NOTES.md`. La préférence globale de l'interface est stockée dans le store OpenCode du plugin ; `settings.locale` n'est qu'une copie par projet pour le miroir Markdown.

## Confidentialité

Les notes sont stockées **en clair dans le projet**. Si le projet est partagé ou public, ajoute `.opencode/notes/` au `.gitignore` du projet :

```gitignore
.opencode/notes/
```

Le plugin n'envoie aucune note sur le réseau. Il n'y a ni télémétrie, ni service externe.

## Compatibilité

- OpenCode Desktop **2.6.4** (GUI Psychoscript, contrat `1.22`).
- `@opencode/plugin` **2.6.4**.
- L'API GUI d'OpenCode est encore **expérimentale** : une future mise à jour d'OpenCode peut nécessiter une adaptation du plugin.
- `effect` est une peer dependency fournie par OpenCode.
- Les notes existantes (`.opencode/notes/notes.json`) sont compatibles sans migration.

## Développement

```sh
npm install
npm run typecheck
npm test
```

Le dossier `gui/` est chargé directement par OpenCode Desktop (TypeScript/JSX natif Psychoscript, aucune compilation Vite). Pour que Desktop prenne en compte un changement de `package.json` ou une nouvelle version du plugin, redémarre le service puis rouvre le panneau :

```sh
opencode service restart
```

En développement, OpenCode Desktop peut lancer un dossier de plugin isolé :

```sh
opencode-desktop --plugin-dir C:\chemin\vers\opencode-plugin-notes-tasks
```

## Structure

```text
src/
├── index.ts          # partie serveur : CRUD, stockage, RPC
├── rpc.ts            # contrat RPC
└── shared/           # stockage, types, tri, i18n du Markdown
gui/
├── plugin.toml       # manifeste Psychoscript (id, contrat 1.22, capacité server-rpc)
├── init.ts           # panneau, pastilles, commandes, menu de langue
└── tsconfig.json     # types OpenCode Desktop
test/                 # tests du stockage et des traductions
release/              # paquets .tgz et .zip
```

## Paquets

Pour reconstruire les paquets :

```sh
npm run typecheck
npm test
npm pack
```

Le fichier `.tgz` est généré à la racine (renomme-le puis place-le dans `release/`). L'archive ZIP peut être créée à partir du dossier du plugin en excluant `node_modules`, `.git` et `release`.

## Licence

MIT — © 2026 Phan Sensei. Voir [LICENSE](LICENSE).

## English

**Notes & Tasks for OpenCode** is an OpenCode Desktop plugin that adds a per-project ideas and tasks side panel, a Markdown mirror, and token usage counters. It supports French, English, Spanish, Italian and Vietnamese, with automatic language detection and a manual override. Notes are stored locally in `.opencode/notes/` and are never sent over the network.

---

Si ce plugin t'est utile, tu peux laisser une étoile sur le dépôt et ouvrir une issue pour proposer une amélioration.

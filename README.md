# OPTIMA Consulting — site vitrine

Prototype local bilingue basé sur le cahier des charges. Le dossier initial était vide. Il s'agit d'une démonstration privée, à compléter et valider avant publication officielle.

## Démarrer

Node.js est nécessaire. Aucune dépendance n'est à installer.

```bash
npm run build
npm test
npm run dev
```

Ouvrir http://localhost:3000/fr/ ; la version anglaise est sous `/en/`. Le site statique généré se trouve dans `dist/`. Pour héberger cette sortie, configurer le serveur pour servir `index.html` dans les répertoires et `404.html` en cas d'erreur. Ne pas déployer sur le domaine officiel sans autorisation.

## Contenus et fonctionnement

Les sept expertises sont centralisées dans `src/content.mjs` ; les textes de pages et les modèles sont dans `src/build.mjs`. Les styles et interactions sont dans `public/`. Relancer la compilation après modification. Le formulaire ouvre l'application e-mail du visiteur avec un message prérempli ; aucun envoi serveur ni stockage ne sont mis en place. Aucune confirmation d'envoi n'est affichée.

Le site est volontairement bloqué à l'indexation (`noindex` et `robots.txt`) pour la démonstration. Avant mise en production, confirmer l'URL canonique, produire un sitemap et des URLs `hreflang` absolues, puis adapter ces réglages. Les polices Google nécessitent un accès réseau ; des polices système sont prévues en repli.

La refonte emploie le logo lié depuis le cahier des charges et des images générées à titre illustratif. Voir `docs/REFONTE_ET_VERIFICATION.md` pour la provenance et les limites de vérification.

L'accueil est défini dans `src/home.mjs` et les pages d'expertise, À propos et Contact dans `src/secondary.mjs`. Leurs styles se trouvent dans `public/home.css` et `public/secondary.css`. Les images de personnes et de lieux sont des illustrations générées, et non des photographies des équipes ou réalisations d'OPTIMA.

Les icônes proviennent de Lucide et sont intégrées dans `public/icons/` avec leur licence. Le serveur local reconnaît les fichiers SVG. Si le port 3000 est occupé, sous PowerShell lancer `$env:PORT='3001'; npm run dev` et ouvrir http://localhost:3001/fr/.

## Vérifications

`npm test` vérifie la présence des pages, leur langue, leur titre principal, le blocage d'indexation et les liens internes. La compilation et ces tests ont réussi. Le contrôle visuel dans le navigateur n'a pas abouti dans cet environnement ; il reste à tester les interactions et les résolutions prévues dans le cahier des charges, ainsi que l'accessibilité, les performances et Lighthouse. Aucun score n'est revendiqué. Voir `docs/CONTENUS_A_VALIDER.md` et `docs/ROADMAP.md`.

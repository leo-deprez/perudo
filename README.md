<p align="center">
  <img src=".github/icon.png" width="96" alt="Icône Perudo">
</p>

<h1 align="center">Perudo – lanceur de dés</h1>

<p align="center">
  Une page web toute simple pour jouer au <strong>Perudo</strong> (aussi appelé Dudo ou jeu du menteur)<br>
  quand il manque des dés ou un gobelet : le téléphone fait office de dés cachés.
</p>

---

## Fonctionnalités

- **Jusqu'à 5 dés** lancés au hasard (`crypto.getRandomValues`), triés pour une lecture rapide.
- **Gobelet virtuel** : les dés restent cachés, on **maintient le doigt** sur le gobelet pour les regarder discrètement.
- **Révéler / Cacher** pour montrer ses dés à la table au moment du « Dudo », avec le récapitulatif (`2×4 · 1 Paco`).
- **Paco** (le 1, joker) dessiné en étoile jaune pour être repéré d'un coup d'œil.
- **Perdu −1 / Calza +1** pour gérer le nombre de dés au fil de la partie, jusqu'à l'élimination.
- **Reset** (double appui pour confirmer) pour repartir à 5 dés.
- **Tout sur un écran**, sans scroll : la taille des dés s'adapte à l'écran et au nombre de dés restants.
- **État sauvegardé** dans le navigateur (`localStorage`) : si l'écran se verrouille, on retrouve ses dés.
- **Écran maintenu allumé** quand le navigateur le permet (Wake Lock API).
- **Ajout à l'écran d'accueil** (iPhone et Android) avec icône et ouverture en plein écran.
- **Thème clair et sombre** automatique.

## Utilisation

1. Ouvrir la page sur son téléphone.
2. **Lancer** → les dés sont cachés sous le gobelet.
3. **Maintenir le doigt** sur le gobelet pour voir ses dés.
4. Au « Dudo », appuyer sur **Révéler** pour les montrer à tout le monde.
5. Si on perd la manche : **Perdu −1**. Si on réussit une calza : **Calza +1**.

Chaque joueur ouvre la page sur son propre téléphone : rien n'est partagé entre les appareils.

### Ajouter à l'écran d'accueil

- **iPhone** : ouvrir le site dans Safari → bouton Partager → *Sur l'écran d'accueil*.
- **Android** : ouvrir le site dans Chrome → menu ⋮ → *Ajouter à l'écran d'accueil*.

## Structure du projet

```
.
├── index.html             # Toute l'application (HTML, CSS et JS, sans dépendance)
├── manifest.webmanifest   # Manifest pour l'installation sur l'écran d'accueil
├── apple-touch-icon.png   # Icône iOS (180×180)
├── icon-192.png           # Icônes Android / navigateur
├── icon-512.png
└── netlify.toml           # Configuration Netlify (optionnelle)
```

Aucun build, aucune dépendance : c'est un site statique. Seule la police [Rubik](https://fonts.google.com/specimen/Rubik) est chargée depuis Google Fonts (avec repli sur la police système hors ligne).

## Lancer en local

Ouvrir `index.html` directement dans un navigateur suffit. Pour tester le manifest et l'écran d'accueil, servir le dossier en HTTP :

```bash
# Python
python3 -m http.server 8000

# ou Node
npx serve .
```

Puis ouvrir <http://localhost:8000>. Pour tester sur un téléphone du même réseau Wi‑Fi, utiliser l'adresse IP locale de l'ordinateur (ex. `http://192.168.1.20:8000`).

## Déploiement

Le site est 100 % statique, il peut être hébergé n'importe où.

### GitHub Pages (recommandé, gratuit)

1. Dans le dépôt : **Settings → Pages**.
2. *Source* : **Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Le site est disponible après une minute sur `https://<utilisateur>.github.io/perudo/`.

Chaque `git push` sur `main` met le site à jour automatiquement.

### Netlify

- **Avec Git** : *Add new site → Import an existing project* → choisir ce dépôt. Aucune commande de build, dossier de publication `.` (déjà défini dans `netlify.toml`). Chaque push redéploie le site.
- **Sans Git** : glisser le dossier du projet sur <https://app.netlify.com/drop>.

### Autres

Cloudflare Pages, Vercel, ou n'importe quel serveur web : il suffit de servir les fichiers tels quels.

## Personnaliser

Les couleurs sont des variables CSS en haut de `index.html` :

```css
--bg:   light-dark(#ff7a1a, #2a1205);  /* fond (clair, sombre) */
--deep: light-dark(#c24a00, #4a1f08);  /* plateau */
```

Le nombre maximum de dés (5) se change dans la fonction `change()` et dans `draw()` (`st.n>=5`).

## Règles du Perudo (rappel)

Chaque joueur a 5 dés cachés. À tour de rôle, on annonce une enchère sur le nombre total de dés d'une valeur sur la table (« cinq 4 »), en montant à chaque fois. Les **Pacos** (1) sont des jokers. Le joueur suivant peut surenchérir ou dire **« Dudo »** s'il pense que l'enchère est fausse : on révèle, et le perdant retire un dé. Le dernier joueur avec des dés gagne.

## Licence

[MIT](LICENSE) © 2026 Léo Déprez

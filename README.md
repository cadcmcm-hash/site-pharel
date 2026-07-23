# PHAREL'S CLUB — Site web officiel

Site vitrine pour un club de football, avec formulaire de contact relié à une base de données MySQL.

## 📁 Structure du projet

```
pharels-club/
├── index.html              → Structure de la page (HTML)
├── css/
│   └── style.css           → Tous les styles (couleurs, mise en page, animations)
├── js/
│   └── script.js           → Interactivité (menu, effectif, matchs, formulaire)
├── php/
│   ├── config.php          → Connexion à la base de données
│   └── contact.php         → Traite le formulaire et l'enregistre en base
└── database/
    └── pharels_club.sql    → Script de création de la base de données
```

## 🚀 Installation en local (avec XAMPP ou WAMP)

1. **Installez un serveur local** si ce n'est pas déjà fait : [XAMPP](https://www.apachefriends.org/) (Windows/Mac/Linux) ou WAMP (Windows).
2. **Copiez le dossier `pharels-club`** dans le dossier `htdocs` (XAMPP) ou `www` (WAMP).
3. **Démarrez Apache et MySQL** depuis le panneau de contrôle XAMPP/WAMP.
4. **Créez la base de données** :
   - Ouvrez `http://localhost/phpmyadmin`
   - Cliquez sur "Importer" et sélectionnez le fichier `database/pharels_club.sql`
   - (ou copiez/collez son contenu dans l'onglet SQL puis exécutez)
5. **Ouvrez le site** dans votre navigateur : `http://localhost/pharels-club/`

> ⚠️ Si vous ouvrez simplement `index.html` en double-cliquant dessus (sans serveur), le site s'affichera très bien, mais le **formulaire de contact ne pourra pas enregistrer les messages** car PHP a besoin d'un serveur (Apache) pour fonctionner.

## 🎨 Personnalisation rapide

- **Couleurs** : tout est centralisé en haut du fichier `css/style.css`, dans `:root { ... }`.
- **Joueurs et matchs** : modifiables directement dans `js/script.js` (tableaux `PLAYERS` et `MATCHES`), ou dans la base de données via les tables `joueurs` et `matchs`.
- **Identifiants de connexion à la base** : à modifier dans `php/config.php`.

## 🗄️ Base de données

La base `pharels_club` contient 3 tables :
- `messages` : les messages envoyés via le formulaire de contact
- `joueurs` : l'effectif du club
- `matchs` : le calendrier des rencontres

Bonne saison à PHAREL'S CLUB ! ⚽🟢⚫⚪

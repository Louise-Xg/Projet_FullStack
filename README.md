# Projet_FullStack

Dans le cadre de la formation DWWM. 04/12/2026.

Il s'agit d'un brief/mini-projet full-stack en tant que développeur/développeuse web et web mobile (front-end), initialiser un front, un back et une base de données pour faire un CRUD.

Ce dépôt contient plusieurs branches incluant le main, dev et les features user states (US).

# Thème du mini-projet (idées) :

Séismes, créer une page permettant de localiser des séismes sur une carte et de faire des projections 2D, chaque séisme a une fiche de présentation contenant les infos suivants : date, localisation 3D, magnitude, photos du lieu ou des dégâts + 1 zone permettant de donner son ressenti si la personne a été présente.

# Comment initialiser un projet fullstack... :

1. Créer un dossier nomduprojet (i.e. racine du projet) avec `mkdir nomduprojet` et créer un repo sur Github avec le nomduprojet
2. Créer un projet React avec Vite et le nommer frontend
3. git clone le repo du backend du formateur et le renommer backend avec `mv` tel que : `mv anciennomdurepo backend`
4. Supprimer le .git du dossier backend/, synchroniser avec le repo nomduprojet Github
5. Nettoyer les dossiers frontend/ et backend/ puis retourner sur le terminal racine du projet et `git add .`, `git commit -m "Initialization of the project"`et `git push` ou `git push --set-upstream origin nomdelabranche`
6. Créer une branche `dev`avec la commande : `git checkout -b dev` depuis la racine

# ... À faire le lien entre database, backend et frontend... :

7. Créer une database avec l'aide de SQLectron et lié + l'afficher dans le backend/ (Penser à dans le backend/ : (a) installer les packages `pg` et `@types/pg` tels que : `npm i pg` et `npm i -dev @types/pg`, et (b) créer un fichier .env)
8. Lier la database du backend/ en la lisant comme étant une API dans le frontend/ (le lien pour l'API == lien du backend/ dans le navigateur) + extraire les données et les exploiter

# ... À cibler une donnée spécifique... :

9. Définir un nouveau chemin avec `/:id` dans le backend/ avec app.get(){} et utiliser impérativement id=$1 lors dans la requête pour raison de sécurité
10. Définir des `Routes/Route/BrowserRouter/Link` du package "react-router" pour le nouveau chemin (et les autres nécessaires au projet)

# ... Et la supprimer !

11. Définir un nouveau chemin avec le même `/:id` dans le backend/ avec app.get(){} et une requête avec `DELETE`

# Insérer une nouvelle ligne dans la database du frontend/ au backend/

12. Définir un nouveau chemin dans le backend/ vers une nouvelle table et utiliser app.get() (car nouvelle table) puis app.post(), ce dernier précise vers quelle table l'on veut créer/insérer une nouvelle ligne, il est impérative d'ajouter `app.use(json());` en amont.
13. Créer un formulaire `hSubmit` qui est lié à un API avec fetch, il est important d'indiquer le `method: "POST",`, `headers` ainsi que le `body`.

# Modifier cette ligne du database du forntend/ au backend/

14. Définir le chemin dans le backend/ vers la nouvelle table et utiliser app.patch() ou app.put() (put() fait les 2), ce dernier précise vers quelle table l'on veut modifier/udpater une nouvelle ligne.
15. Créer un formulaire `hSubmit` qui est lié à un API avec fetch, il est important d'indiquer le `method: "PATCH",` (ou `"PUT"`), `headers` ainsi que le `body`.

# Problèmes rencontrés :

- Plusieurs erreurs 500
- Réinitialisation de la database visible depuis le frontend/
- Les options des fonctions du package `Leaflet`
- US déviés

# Note :

Possibilité de créer le repo de deux manières :

- Option 1 : Le monorepo, 1 repo = le projet
  ![Maquette_de_mobile_et_desktop](img/option1.png)

- Option 2 : Le deux repo dans le projet
  ![Maquette_de_mobile_et_desktop](img/option2.png)

  Ici, l'option 1 a été choisie et les readme des dossiers frontend/ et backend/ ont été supprimés

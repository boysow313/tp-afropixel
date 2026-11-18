let images = [
	{
		"id": 1,
		"nom": "Femme noire",
		"prix": 25000,
		"categorie": "art",
		"url": "images/blackness.jpg"
	},
	{
		"id": 2,
		"nom": "Girls in Tech",
		"prix": 18000,
		"categorie": "technologie",
		"url": "images/deux.jpg"
	},
	{
		"id": 3,
		"nom": "Femme musulmane",
		"prix": 27500,
		"categorie": "religion",
		"url": "images/muslima.jpg"
	},
	{
		"id": 4,
		"nom": "Jigeen ci Tech",
		"prix": 20000,
		"categorie": "technologie",
		"url": "images/trois.jpg"
	},
	{
		"id": 5,
		"nom": "Les gadgets high tech",
		"prix": 19500,
		"categorie": "technologie",
		"url": "images/un.jpeg"
	},
	{
		"id": 6,
		"nom": "Centre de controle",
		"prix": 12500,
		"categorie": "papier peint",
		"url": "images/wallpaper-1.jfif"
	},
	{
		"id": 17,
		"nom": "Dark Army",
		"prix": 17000,
		"categorie": "papier peint",
		"url": "images/wallpaper-2.jpeg"
	},
	{
		"id": 20,
		"nom": "Champions d'Afrique",
		"prix": 22000,
		"categorie": "papier peint",
		"url": "images/wallpaper-3.jpg"
	},
	{
		"id": 21,
		"nom": "Bureau Mac OS",
		"prix": 12000,
		"categorie": "papier peint",
		"url": "images/wallpaper-4.png"
	},
	{
		"id": 22,
		"nom": "Bureau Mac OS bleu",
		"prix": 12000,
		"categorie": "papier peint",
		"url": "images/wallpaper-5.jpg"
	},
	{
		"id": 23,
		"nom": "Logo Ubuntu",
		"prix": 12000,
		"categorie": "papier peint",
		"url": "images/wallpaper-6.jpg"
	},
	{
		"id": 24,
		"nom": "Cyber Task Force",
		"prix": 12000,
		"categorie": "papier peint",
		"url": "images/wallpaper-7.jpg"
	},
	{
		"id": 25,
		"nom": "Regard profond",
		"prix": 17500,
		"categorie": "papier peint",
		"url": "images/wallpaper-8.jpg"
	},
	{
		"id": 26,
		"nom": "Administrateur",
		"prix": 12000,
		"categorie": "papier peint",
		"url": "images/wallpaper-9.jpg"
	},
	{
		"id": 7,
		"nom": "Cybercriminalité",
		"prix": 120012000,
		"categorie": "papier peint",
		"url": "images/wallpaper-10.jfif"
	}
]

class ImageCard {
    constructor(id, nom, prix, url) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
        this.url = url;
        this.quantite = 0;
    }

    render() {
        return `
            <article class="carte" data-id="${this.id}">
                <img src="${this.url}" alt="${this.nom}">
                <h3>${this.nom}</h3>
                <p class="prix">${this.prix.toLocaleString('fr-FR')} CFA</p>
                <div class="commandes">
                    <button class="plus">+</button>
                    <span class="quantite">0</span>
                    <button class="moins">-</button>
                </div>
            </article>
        `;
    }

    activer(quandChange) {
        const carte = document.querySelector(`[data-id="${this.id}"]`);
        const affichage = carte.querySelector('.quantite');

        carte.querySelector('.plus').addEventListener('click', () => {
            this.quantite++;
            affichage.textContent = this.quantite;
            quandChange();
        });

        carte.querySelector('.moins').addEventListener('click', () => {
            if (this.quantite > 0) {
                this.quantite--;
                affichage.textContent = this.quantite;
                quandChange();
            }
        });
    }
}

class ImageCardList {
    constructor(images, conteneur, compteur) {
        this.conteneur = conteneur;
        this.compteur = compteur;
        this.cartes = [];

        for (const image of images) {
            this.cartes.push(new ImageCard(image.id, image.nom, image.prix, image.url));
        }
    }

    render() {
        let html = '';
        for (const carte of this.cartes) {
            html += carte.render();
        }
        this.conteneur.innerHTML = html;

        for (const carte of this.cartes) {
            carte.activer(() => this.majCompteur());
        }
    }

    majCompteur() {
        let total = 0;
        for (const carte of this.cartes) {
            total += carte.quantite;
        }
        this.compteur.textContent = total;
    }
}

const galerie = document.getElementById('galerie');
const compteur = document.getElementById('compteur');

const liste = new ImageCardList(images, galerie, compteur);
liste.render();

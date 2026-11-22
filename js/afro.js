import { images } from "../pictures.js";

class CarteProduit {
    constructor(id, nom, prix, categorie, url) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
        this.categorie = categorie;
        this.url = url;
        this.quantite = 0;
    }

    rendre(){
        return `
            <div class="shape_carte_produit">
                <img class="image_produit" src="${this.url}">
                <div>${this.nom}</div>
                <div>${this.prix} CFA</div>
                <div class="div_actions">
                    <button onclick="liste_produits.changer(${this.id}, 1)">+</button>
                    <span id="quantite_${this.id}">0</span>
                    <button onclick="liste_produits.changer(${this.id}, -1)">-</button>
                </div>
            </div>
        `
    }
}

class ListeProduit{
    constructor(images){
        this.carteProduits = []
        for (const picture of images) {
            this.carteProduits.push(
                new CarteProduit(picture.id, picture.nom, picture.prix, picture.categorie, picture.url)            )
        }
    }

    rendre(){
        let rendu = ''
        for (const carteProduit of this.carteProduits) {
            rendu += carteProduit.rendre()
        }

        return `<div class="liste_produits">${rendu}</div>`
    }

    changer(id, difference){
        let nombre = 0
        let total = 0
        let lignes = ''

        for (const carte of this.carteProduits) {
            if (carte.id === id && carte.quantite + difference >= 0) {
                carte.quantite += difference
                document.getElementById(`quantite_${id}`).textContent = carte.quantite
            }
            if (carte.quantite > 0) {
                nombre += carte.quantite
                total += carte.quantite * carte.prix
                lignes += `<li><span>${carte.nom}: ${carte.quantite}</span><span>${carte.quantite * carte.prix} CFA</span></li>`
            }
        }

        document.getElementById('compteur').textContent = nombre
        document.getElementById('panier_liste').innerHTML = lignes || '<li>Votre panier est vide</li>'
        document.getElementById('panier_total').textContent = total
    }
}

const liste_produits = new ListeProduit(images)
window.liste_produits = liste_produits

document.getElementById('app').innerHTML = liste_produits.rendre()

document.getElementById('panier_icone').onclick = () => {
    document.getElementById('panier_resume').classList.toggle('cache')
}
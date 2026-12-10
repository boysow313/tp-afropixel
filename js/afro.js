import { images } from '../pictures.js';
import { Panier } from './core/Panier.js';
import { ListeProduit } from './core/ListeProduit.js';

const panier = new Panier();
panier.mount(document.body);

const majPanier = (id, nom, prix, quantite) => {
    panier.maj(id, nom, prix, quantite);
    document.getElementById('compteur').textContent = panier.getNombre();
};

new ListeProduit({ images, majPanier }).mount(document.getElementById('app'));

document.getElementById('panier_icone').onclick = () => panier.basculer();

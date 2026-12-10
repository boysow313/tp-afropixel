import { Component } from './Component.js';

export class Panier extends Component {
    constructor(props) {
        super(props);
        this.state = { articles: new Map(), visible: false };
    }

    maj(id, nom, prix, quantite) {
        const articles = new Map(this.state.articles);
        if (quantite > 0) {
            articles.set(id, { nom, prix, quantite });
        } else {
            articles.delete(id);
        }
        this.setState({ articles });
    }

    getNombre() {
        let n = 0;
        for (const a of this.state.articles.values()) n += a.quantite;
        return n;
    }

    basculer() {
        this.setState({ visible: !this.state.visible });
    }

    template() {
        const { articles, visible } = this.state;
        let total = 0;
        let lignes = '';

        for (const a of articles.values()) {
            total += a.quantite * a.prix;
            lignes += `<li><span>${a.nom}: ${a.quantite}</span><span>${a.quantite * a.prix} CFA</span></li>`;
        }

        return `
            <div id="panier_resume" class="${visible ? '' : 'cache'}">
                <h3>Mon panier</h3>
                <ul id="panier_liste">${lignes || '<li>Votre panier est vide</li>'}</ul>
                <p class="panier_total">Total : <span id="panier_total">${total}</span> CFA</p>
            </div>
        `;
    }
}

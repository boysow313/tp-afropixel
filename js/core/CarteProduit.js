import { Component } from './Component.js';

export class CarteProduit extends Component {
    constructor(props) {
        super(props);
        this.state = { quantite: 0 };
    }

    template() {
        const { nom, prix, url } = this.props.image;
        return `
            <div class="carte_produit">
                <img class="image_produit" src="${url}" alt="${nom}">
                <div>${nom}</div>
                <div>${prix} CFA</div>
                <div class="div_actions">
                    <button data-action="ajouter">+</button>
                    <span class="quantite">${this.state.quantite}</span>
                    <button data-action="retirer">-</button>
                </div>
            </div>
        `;
    }

    bindEvents(element) {
        element.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;

            if (btn.dataset.action === 'ajouter') {
                this.setState(s => ({ quantite: s.quantite + 1 }));
            } else if (btn.dataset.action === 'retirer' && this.state.quantite > 0) {
                this.setState(s => ({ quantite: s.quantite - 1 }));
            } else {
                return;
            }

            const { id, nom, prix } = this.props.image;
            this.props.majPanier(id, nom, prix, this.state.quantite);
        });
    }
}

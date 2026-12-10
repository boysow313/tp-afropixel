import { Component } from './Component.js';
import { CarteProduit } from './CarteProduit.js';

export class ListeProduit extends Component {
    template() {
        return `<div class="liste_produits"></div>`;
    }

    mount(container) {
        super.mount(container);
        for (const image of this.props.images) {
            new CarteProduit({ image, majPanier: this.props.majPanier }).mount(this.element);
        }
    }
}

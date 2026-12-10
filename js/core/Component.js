export class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.element = null;
    }

    template() {
        throw new Error(`${this.constructor.name} doit définir template()`);
    }

    bindEvents(element) {}

    render() {
        const wrapper = document.createElement('template');
        wrapper.innerHTML = this.template().trim();
        if (wrapper.content.childElementCount !== 1) {
            throw new Error(`${this.constructor.name} : template() doit avoir un seul élément racine`);
        }
        this.element = wrapper.content.firstElementChild;
        this.bindEvents(this.element);
        return this.element;
    }

    mount(container) {
        container.appendChild(this.render());
    }

    update() {
        if (!this.element) return;
        const old = this.element;
        old.replaceWith(this.render());
    }

    setState(partial) {
        const changes = typeof partial === 'function' ? partial(this.state) : partial;
        this.state = { ...this.state, ...changes };
        this.update();
    }
}

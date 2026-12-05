import { Control, DomUtil } from 'leaflet';
import LocaleSelectElement from '../LocaleSelectElement.js';

const defaultOptions = {
	/**
	 * The position of the control (one of the map corners). Possible values
	 * are `'topleft'`, `'topright'`, `'bottomleft'` or `'bottomright'`
	 */
	position: 'topright',

	// initHooks: false
};

/**
 * Leaflet plugin that is a thin wrapper around the <locale-select> custom element.
 */
export default class LocaleSelectControlPlugin extends Control {
	#element;

  static defaultOptions = defaultOptions;

  onAdd (map) {
    const container = DomUtil.create('div', 'leaflet-control-locale');
    const element = this.#element = DomUtil.create('locale-select', '', container);

		element.setAttribute('noshadow', '');

		customElements.define('locale-select', LocaleSelectElement);

		// element.addEventListener('click', (ev) => element.togglePopover());

    return container;
  }
}

class HeaderComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
          <div class="header">
            <button class="js-home-button">Home</button>
            <button class="js-notes-button">Notes</button>
          </div>
  
          <div class="side-panel">
        <div class="side-panel-header">
          <button class="new-collection js-new-collection-button">
            &#10063;
          </button>
        </div>
  
        <div class="collection-container js-collection-container"></div>
      </div>
  
      <div class="second-side-panel">
        <div class="second-side-panel-header">
          <button class="new-note js-new-note">&#9998;</button>
        </div>
  
        <div class="notes-container js-notes-container"></div>
      </div>

          <!-- Context Menu -->
    <div id="contextMenu" class="context-menu">
      <button id="rename">Rename</button>
      <button id="delete">Delete</button>
    </div>

        `;
  }
}
customElements.define("header-component", HeaderComponent);

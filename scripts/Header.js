class Header {
  selectors = {
    root: "[data-js-header]",
    overlay: "[data-js-header-overlay]",
    burgerButton: "[data-js-header-burger-button]",
    menu: "[data-js-header-menu]",
  };

  stateClasses = {
    isActive: "is-active",
    isLock: "is-lock",
    isAddedNav: false,
  };

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.overlayElement = this.rootElement.querySelector(
      this.selectors.overlay
    );
    this.burgerButtonElement = this.rootElement.querySelector(
      this.selectors.burgerButton
    );
    this.menuElement = this.rootElement.querySelector(this.selectors.menu);
    this.bindEvents();
  }

  onBurgerButtonClick = () => {
    this.burgerButtonElement.classList.toggle(this.stateClasses.isActive);
    this.overlayElement.classList.toggle(this.stateClasses.isActive);
    document.body.classList.toggle(this.stateClasses.isActive);
  };

  onClickOutside = (el) => {
    if (!this.overlayElement.contains(el.target)) {
      this.burgerButtonElement.classList.remove(this.stateClasses.isActive);
      this.overlayElement.classList.remove(this.stateClasses.isActive);
      document.body.classList.remove(this.stateClasses.isActive);
    }
  };

  onCopyMenu = () => {
    const cloneMenu = this.menuElement.cloneNode(true);
    document.body.appendChild(cloneMenu);
  };

  onChangeDocument = (e) => {
    if (window.innerWidth <= 1132 && !this.stateClasses.isAddedNav) {
      this.onCopyMenu();
      this.stateClasses.isAddedNav = true;
    }
  };

  bindEvents() {
    this.burgerButtonElement.addEventListener(
      "click",
      this.onBurgerButtonClick
    );
    document.documentElement.addEventListener("click", this.onClickOutside);
    this.onChangeDocument();
    window.addEventListener("resize", this.onChangeDocument);
  }
}

export default Header;

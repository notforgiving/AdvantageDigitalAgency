class Header {
  selectors = {
    root: "[data-js-preloader]",
    loader: "[data-js-loader]",
    content: "[data-js-content]",
  };

  stateClasses = {
    timeOutLoading: 500,
    timeOutShowContent: 2000,
    isActive: "is-active",
    isLock: "is-lock",
  };

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.loaderElement = this.rootElement.querySelector(this.selectors.loader);
    this.contentElement = this.rootElement.querySelector(
      this.selectors.content
    );
    this.bindEvents();
  }

  onShowContent = () => {
    this.loaderElement.classList.add("hide");
    this.contentElement.classList.add("show");
  };

  onLoadingState = () => {
    this.loaderElement.classList.add("hiding");
  };

  bindEvents() {
    // this.burgerButtonElement.addEventListener(
    //   "click",
    //   this.onBurgerButtonClick
    // );
    // document.documentElement.addEventListener("click", this.onClickOutside);

    window.onload = () => {
      setTimeout(this.onLoadingState, this.stateClasses.timeOutLoading);
      setTimeout(this.onShowContent, this.stateClasses.timeOutShowContent);
    };
  }
}

export default Header;

class Partners {
  selectors = {
    root: "[data-js-partners]",
    container: "[data-js-partners-row]",
    list: "[data-js-partners-list]",
  };

  state = {
    started: false,
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.containerElement = this.rootElement.querySelector(
      this.selectors.container
    );
    this.listElements = this.rootElement.querySelectorAll(this.selectors.list);
    this.bindEvents();
  }

  onCopyList = () => {
    const cloneList = this.listElements[0].cloneNode(true);
    this.containerElement.appendChild(cloneList);
  };

  onChangeDocument = (e) => {
    if (window.innerWidth <= 744 && !this.state.started) {
      this.onCopyList();
      this.state.started = true;
    }
  };

  bindEvents() {
    this.onChangeDocument();
    window.addEventListener("resize", this.onChangeDocument);
  }
}

export default Partners;

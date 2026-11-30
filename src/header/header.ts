export class Header{
  private selectors: Record<string, string> = {
    root: '[data-header]',
    overlay: '[data-header-overlay]',
    button: '[data-header-burger]',
  }

  private state: Record<string, string> = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  private root: HTMLElement | null = null;
  private overlay: HTMLElement | null = null;
  private button: HTMLButtonElement | null = null;

  constructor(){
    this.root = document.querySelector(this.selectors.root);
    if (this.root) {
      this.overlay = this.root.querySelector(this.selectors.overlay);
      this.button = this.root.querySelector<HTMLButtonElement>(this.selectors.button);
      this.bindEvents();
    }
  }


  private bindEvents(): void{
    this.button?.addEventListener('click', this.onButtonClick);
  }

  private onButtonClick = () => {
    this.button?.classList.toggle(this.state.isActive);
    this.overlay?.classList.toggle(this.state.isActive);
    document.documentElement.classList.toggle(this.state.isLock);
  }

}
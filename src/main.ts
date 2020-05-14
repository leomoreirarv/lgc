import Template from './Template/Template.class';
import 'bootstrap';
import './components/main/main.scss';

class MainPage {
  html: HTMLElement;
  body: HTMLElement;

  constructor() {
    this.htmlFormater();
    this.bodyFormater();
    this.mainPageLoader();
  }

  htmlFormater() {
    this.html = document.querySelector('html');
    this.html.classList.add('h-100');
  }

  bodyFormater() {
    this.body = document.querySelector('body');
    this.body.classList.add('d-flex', 'flex-column', 'h-100');
  }

  mainPageLoader() {
    new Template('components/main/template.html', {
      pageTitle: 'LetsGetChecked',
      pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira'
    }).template.then(this.templateHandler.bind(this));
  }

  templateHandler(template: string) {
    this.body.innerHTML = template;
  }
}

new MainPage();
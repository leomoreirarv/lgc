import TemplateService from '../../services/Template/TemplateService.class';
import './main.scss';
import PostService from '../../services/Post/PostService.class';

export default class MainView {
  html: HTMLElement;
  body: HTMLElement;
  scope: Object;

  constructor() {
    this._templateLoader();
  }

  private async _scopeBuilder() {
   return {
      pageTitle: 'LetsGetChecked',
      pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira',
      posts: await PostService.loadAllPosts().then(data => data)
    };
  }

  private async _templateLoader() {
    TemplateService.init('components/main/template.html', await this._scopeBuilder()).template()
      .then(this._templateHandler.bind(this));
  }

  private _templateHandler(template: string) {
    const body = document.querySelector('body');
    document.title = 'LetsGetChecked Blog';
    body.innerHTML = template;
  }
}

import TemplateService from '../../services/Template/TemplateService.class';
import './main.scss';
import PostService from '../../services/Post/PostService.class';

export default class MainView {
  html: HTMLElement;
  body: HTMLElement;
  scope: Object;
  posts: Array<IPost>;
  sortOrder: SortOrder = SortOrder.desc;

  constructor() {
    this._init();
  }

  private async _init() {
    this.posts = await this._loadPosts();
    await this._templateLoader();
  }

  private _scopeBuilder() {
    return {
      pageTitle: 'LetsGetChecked',
      pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira',
      posts: this.posts
    };
  }

  private async _sortByDateDesc() {
    console.log('sorting by data desc');
    this.posts.sort((a, b) => {
      let order: number = 0;
      if (a.publish_date < b.publish_date) {
        order = 1;
      }
      else if (a.publish_date > b.publish_date) {
        order = -1;
      }
      return order;
    });
  }

  private async _sortByDateAsc() {
    console.log('sorting by data asc');
    this.posts.sort((a, b) => {
      let order: number = 0;
      if (a.publish_date > b.publish_date) {
        order = 1;
      }
      else if (a.publish_date < b.publish_date) {
        order = -1;
      }
      return order;
    });
  }

  private async _loadPosts(): Promise<Array<IPost>> {
    return await PostService.loadAllPosts().then(data => data as Array<IPost>);
  }

  private async _templateLoader(newScope: Object = {}): Promise<any> {
    return new Promise(async (resolve, reject) => {
      TemplateService
        .init('components/main/template.html', Object.assign(await this._scopeBuilder(), newScope))
        .template()
        .then((template) => {
          resolve();
          return this._templateHandler.bind(this, template).call();
        });
    });
  }

  private async _templateHandler(template: string): Promise<any> {
    return new Promise((resolve, reject) => {
      try {
        const body = document.querySelector('body');
        document.title = 'LetsGetChecked Blog';
        body.innerHTML = template;

        const btnSortByDate = document.querySelector('#sortByDate');
        btnSortByDate.addEventListener('click', this._sortByDateHandler.bind(this));
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  }

  private async _sortByDateHandler() {
    this.sortOrder === SortOrder.desc ? this._sortByDateDesc() : this._sortByDateAsc();
    await this._templateLoader();
    const btn = document.querySelector('#sortByDate');
    btn.classList.remove('btn-secondary');
    btn.classList.add('btn-primary');

    const icon: HTMLElement = btn.querySelector('span.fa');
    icon.classList.remove('d-none');
    icon.classList.add(this.sortOrder === SortOrder.desc ? 'fa-arrow-down' : 'fa-arrow-up');

    this.sortOrder === SortOrder.desc ? this.sortOrder = SortOrder.asc : this.sortOrder = SortOrder.desc;
  }
}

enum SortOrder {
  desc,
  asc
}


interface IPost {
  id: number;
  title: string;
  author: string;
  publish_date: Date;
  slug: string;
  description: string;
  content: string;
}
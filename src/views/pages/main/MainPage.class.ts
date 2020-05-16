import IScope from '../../../IScope';
import MainView from '../../factories/Main/MainView.class';
import SortView from '../../factories/Sort/SortView.class';
import { BlogEvents } from '../../../enums/BlogEvents.enum';
import PostService from '../../../services/Post/PostService.class';
import PostListView from '../../factories/PostList/PostListView.class';
import { IPage } from '../IPage';
import { IRoute } from '../../../helper/IRoute';

export default class MainPage implements IPage {
  scope: IScope;
  detail: CustomEventInit<IRoute>;

  constructor(_scope: IScope, ) {
    this.scope = _scope;
  }

  async init(_detail: CustomEventInit<IRoute> = {}) {
    this.detail = _detail;
    this.scope = Object.assign(this.scope, await this._scopeBuilder());

    const mainView = new MainView(this.scope);
    const sortView = new SortView(this.scope);
    const postView = new PostListView(this.scope);

    await mainView.init();
    await sortView.init();
    await postView.init();

    document.title = this.scope.pageTitle;

    window.addEventListener(BlogEvents.POSTISTUPDATE, (e: CustomEvent) => {
      postView.templateLoader(e.detail);
    });
  }

  private async _scopeBuilder() {
    return <IScope>{
      pageTitle: 'LetsGetChecked',
      pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira',
      posts: await this._loadAllPosts()
    };
  }

  private async _loadAllPosts() {
    return await PostService.loadAllPosts().then(response => response);
  }

}


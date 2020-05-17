import { IPost } from '../../factories/PostList/IPost';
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
  detail: IRoute;

  constructor(_scope: IScope, ) {
    this.scope = _scope;
  }

  async init(_detail: IRoute = null) {
    this.detail = _detail;
    await this._loadAllPosts().then(async posts => {
      this.scope = Object.assign(this.scope, { posts });

      const mainView = new MainView(this.scope);
      const sortView = new SortView(this.scope);
      const postView = new PostListView(this.scope.posts);

      await mainView.init();
      await sortView.init();
      await postView.init();

      document.title = this.scope.pageTitle;
      window.addEventListener(BlogEvents.POSTISTUPDATE, (e: CustomEvent) => {
        postView.templateLoader(e.detail.posts);
      });
    });
  }

  private async _loadAllPosts(): Promise<IPost[]> {
    return await PostService.loadAllPosts().then(response => response);
  }

}


import { IPage } from './../IPage';
import IScope from '../../../IScope';
import PostDetailView from '../../factories/PostDetail/PostDetailView.class';
import { IRoute } from '../../../helper/IRoute';
export default class PostPage implements IPage {

  scope: IScope;
  detail: CustomEventInit<IRoute>;

  constructor(_scope: IScope, ) {
    this.scope = _scope;
  }

  async init(_detail: CustomEventInit<IRoute> = {}) {
    this.detail = _detail;
    console.log(this.detail);
    const postDetailView = new PostDetailView(this.scope);
    await postDetailView.init();

    document.title = this.scope.pageTitle;
  }
}
import { IPage } from './../IPage';
import IScope from '../../../IScope';
import PostDetailView from '../../factories/PostDetail/PostDetailView.class';
export default class PostPage implements IPage {
  async init() {
    const scope: IScope = await this._scopeBuilder();

    const postDetailView = new PostDetailView(scope);
    await postDetailView.init();

    document.title = scope.pageTitle;
  }

  private async _scopeBuilder() {
    return <IScope>{
      pageTitle: 'LetsGetChecked',
      pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira',
      posts: []
    };
  }
}
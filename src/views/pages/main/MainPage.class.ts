import IScope from '../../../IScope';
import MainView from '../../factories/Main/MainView.class';
import SortView from '../../factories/Sort/SortView.class';
import { BlogEvents } from '../../../enums/BlogEvents.enum';
import PostService from '../../../services/Post/PostService.class';
import PostListView from '../../factories/PostList/PostListView.class';
import { IPage } from '../IPage';

export default class MainPage implements IPage {

  async init() {
    const scope: IScope = await this._scopeBuilder();

    const mainView = new MainView(scope);
    const sortView = new SortView(scope);
    const postView = new PostListView(scope);

    await mainView.init();
    await sortView.init();
    await postView.init();

    document.title = scope.pageTitle;

    window.addEventListener(BlogEvents.POSTLISTUPDATE, (e: CustomEvent) => {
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


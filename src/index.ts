import 'index.scss';
import 'bootstrap';
import MainView from './components/Main/MainView.class';
import PostListView from './components/PostList/PostListView.class';
import SortView from './components/Sort/SortView.class';
import PostService from './services/Post/PostService.class';
import IScope from './IScope';
import { BlogEvents } from './enums/BlogEvents.enum';

async function initViews() {
  const scope: IScope = await scopeBuilder();

  const mainView = new MainView(scope);
  const sortView = new SortView(scope);
  const postView = new PostListView(scope);

  await mainView.init();
  await sortView.init();
  await postView.init();

  window.addEventListener(BlogEvents.POSTLISTUPDATE, (e: CustomEvent) => {
    postView.templateLoader(e.detail);
  });
}

async function scopeBuilder() {
  return <IScope>{
    pageTitle: 'LetsGetChecked',
    pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira',
    posts: await loadAllPosts()
  };
}

async function loadAllPosts() {
  return await PostService.loadAllPosts().then(response => response);
}

initViews();
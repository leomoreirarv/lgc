import 'index.scss';
import 'bootstrap';
import MainPage from './views/pages/main/MainPage.class';
import PostPage from './views/pages/post/PostPage.class';
import Router from './helper/Router.class';
import { Routes } from './enums/Routes.emum';
import IScope from './IScope';

const scope: IScope = {
  pageTitle: 'LetsGetChecked',
  pageFooter: 'LetsGetChecked (C) Technical Assestment by Leonardo Moreira',
  posts: [],
  selected: null
};

const mainPage = new MainPage(scope);
const postPage = new PostPage(scope);

const router = new Router();

router.add({
  route: Routes.MAIN,
  path: '/#',
  data: {},
  page: mainPage,
  isDefault: true
});

router.add({
  route: Routes.POST,
  path: '/#/post',
  data: {},
  page: postPage,
  isDefault: false
});

router.init();
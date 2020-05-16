import 'index.scss';
import 'bootstrap';
import MainPage from './views/pages/main/MainPage.class';
import PostPage from './views/pages/post/PostPage.class';
import Router from './Router.class';
import { Routes } from './enums/Routes.emum';

const mainPage = new MainPage();
const postPage = new PostPage();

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
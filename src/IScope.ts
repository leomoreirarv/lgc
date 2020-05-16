import { IPost } from './components/PostList/IPost';

export default interface IScope {
  pageTitle: string;
  pageFooter: string;
  posts: IPost[];
}
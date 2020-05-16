import { IPost } from './views/factories/PostList/IPost';

export default interface IScope {
  pageTitle: string;
  pageFooter: string;
  posts: IPost[];
  selected: IPost;
}
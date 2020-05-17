import { IPost } from './views/factories/PostList/IPost';

export default interface IScope {
  pageTitle: string;
  pageFooter: string;
  posts: IPost[];
  selected: IPost;
  selectedComments: IComment[];
}

export interface IComment {
  id: number;
  postId: number;
  parent_id: number;
  user: string;
  date: Date;
  content: string;
  nested: IComment[];
}
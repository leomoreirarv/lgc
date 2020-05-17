import { IPost } from '../../views/factories/PostList/IPost';
import { IComment } from '../../IScope';
import { ICommentForm } from '../../views/factories/CommentForm/ICommentForm';

export default abstract class PostService {
  static readonly BASEURL: string = 'http://localhost:9001';

  static loadAllPosts(): Promise<IPost[]> {
    const ENDPOINT = '/posts';
    return fetch(this.BASEURL.concat(ENDPOINT), {
      method: 'GET'
    }).then(data => data.json())
      .catch(error => console.error(error));
  }

  static loadAPost(id: number): Promise<IPost> {
    const ENDPOINT = `/posts/${id}`;
    return fetch(this.BASEURL.concat(ENDPOINT), {
      method: 'GET'
    }).then(data => data.json())
      .catch(error => console.error(error));
  }

  static loadAPostComments(id: number): Promise<IComment[]> {
    const ENDPOINT = `/posts/${id}/comments`;
    return fetch(this.BASEURL.concat(ENDPOINT), {
      method: 'GET'
    }).then(data => data.json())
      .catch(error => console.error(error));
  }

  static addCommentAtPost(id: number, comment: ICommentForm): Promise<any> {
    const headers = new Headers();
    headers.append('Content-Type', 'application/json');

    const ENDPOINT = `/posts/${id}/comments`;
    return fetch(this.BASEURL.concat(ENDPOINT), {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(comment),
    }).then(data => data.json())
      .catch(error => console.error(error));
  }
}
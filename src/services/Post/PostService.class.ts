export default abstract class PostService {
  static readonly BASEURL: string = 'http://localhost:9001';

  static loadAllPosts(): Promise<Object[]> {
    const ENDPOINT = '/posts';
    return fetch(this.BASEURL.concat(ENDPOINT), {
      method: 'GET'
    }).then(data => data.json())
      .catch(error => console.error(error));
  }
}
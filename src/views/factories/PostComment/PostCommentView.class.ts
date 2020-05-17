import ViewBuilder from '../ViewBuilder/ViewBuilder.class';

export default class PostComment extends ViewBuilder {
  constructor(scope: Object = {}) {
    super('views/factories/PostComment/postcommentview.template.html', '#postCommentsList', scope);
  }
}
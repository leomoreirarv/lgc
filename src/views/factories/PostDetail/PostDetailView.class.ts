import ViewBuilder from '../ViewBuilder/ViewBuilder.class';

export default class PostDetailView extends ViewBuilder {
  constructor(scope: Object) {
    super('views/factories/PostDetail/postdetailview.template.html', 'body', scope);
  }
}

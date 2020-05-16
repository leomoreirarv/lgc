import ViewBuilder from '../../ViewBuilder/ViewBuilder.class';

export default class PortListView extends ViewBuilder {
  constructor(scope: Object = { posts: [] }) {
    super('components/PostList/postlistview.template.html', '#postsList', scope);
  }
}
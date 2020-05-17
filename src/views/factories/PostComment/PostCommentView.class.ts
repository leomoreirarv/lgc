import ViewBuilder from '../ViewBuilder/ViewBuilder.class';

export default class PostComment extends ViewBuilder {
  constructor(scope: any[] = [], target: string = '#postCommentsList', isList: boolean = true) {
    super('views/factories/PostComment/postcommentview.template.html', target, scope, isList);
  }

  async init() {
    await super.init();
    const isScopeAList = !this.scope.hasOwnProperty('id');
    if (isScopeAList) {
      Object.keys(this.scope).map(async key => {
        const scopeItem: any = (this.scope as any)[key];
        const scopeNest = scopeItem.nested;
        if (scopeNest.length > 0) {
          const nestedPostComment = new PostComment(scopeNest, `#commentsReplies-${scopeItem.id}`, true);
          await nestedPostComment.init();
        }
      });
    }
  }
}
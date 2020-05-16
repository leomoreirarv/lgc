import ViewBuilder from '../ViewBuilder/ViewBuilder.class';

export default class MainView extends ViewBuilder {
  constructor(scope: Object) {
    super('views/factories/Main/mainview.template.html', 'body', scope);
  }
}

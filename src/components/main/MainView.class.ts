import './main.scss';
import ViewBuilder from '../../ViewBuilder/ViewBuilder.class';

export default class MainView extends ViewBuilder {
  constructor(scope: Object) {
    super('components/Main/mainview.template.html', 'body', scope);
  }
}

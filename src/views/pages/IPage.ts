import { IRoute } from './../../helper/IRoute';
import IScope from '../../IScope';

export interface IPage {
  scope: IScope;
  detail: CustomEventInit<IRoute>;
  init(detail: CustomEventInit<IRoute>): void;
}

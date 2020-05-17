import { IRoute } from './../../helper/IRoute';
import IScope from '../../IScope';

export interface IPage {
  scope: IScope;
  detail: IRoute;
  init(detail: IRoute): void;
}

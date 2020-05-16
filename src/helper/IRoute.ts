import { IPage } from '../views/pages/IPage';
import { Routes } from '../enums/Routes.emum';
export interface IRoute {
  route: Routes;
  path: string;
  data: any;
  page: IPage;
  isDefault: Boolean;
}

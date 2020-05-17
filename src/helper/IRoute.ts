import { IPage } from '../views/pages/IPage';
import { Routes } from '../enums/Routes.emum';

export interface IRoute {
  route: Routes;
  path: string;
  data: IRouteData;
  page: IPage;
  isDefault: Boolean;
}

export interface IRouteData {
  id: number;
  slug: string;
}

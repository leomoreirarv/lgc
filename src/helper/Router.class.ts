import { IPage } from '../views/pages/IPage';
import { Routes } from '../enums/Routes.emum';
import { IRoute } from './IRoute';
import { BlogEvents } from '../enums/BlogEvents.enum';

export default class Router {
  routes: IRoute[] = [];

  constructor() {
  }

  add(route: IRoute) {
    this.routes.push(route);
  }

  init() {
    this.onLoadListener();
    this.popstateListener();
    this.navigateListener();
  }


  private onLoadListener() {
    window.addEventListener(BlogEvents.ONLOAD, this.routeTrigger.bind(this));
  }

  private routeTrigger(event: Event | CustomEvent<IRoute>) {
    let hash: string;

    if (event instanceof CustomEvent && event.detail) {
      hash = event.detail.path.toString().replace(/#\//, '');
    } else {
      hash = window.location.hash.toString().replace(/#\//, '');
    }

    if (!hash) {
      const defaultRoute = this.routes.filter(route => route.isDefault)[0];
      defaultRoute.page.init({});
      window.history.pushState({ route: defaultRoute.route }, null, defaultRoute.path);
    } else {

      const route = this.getRouteFromHash(hash);
      const slug = this.getSlugFromHash(hash);
      const id = this.getIdFromHash(slug);

      const currentRoute = this.routes.filter(r => (r.route).toString() === route)[0];
      const eventData: CustomEventInit<IRoute> = this.customEventInitBuilder(slug, id, `#/${route}/${slug}`, currentRoute.page, false);
      currentRoute.page.init(eventData);
      history.pushState({ route: route, detail: eventData.detail }, null, eventData.detail.path);
    }
  }

  private getRouteFromHash(hash: string) {
    return hash.split('/')[0];
  }

  private customEventInitBuilder(slug: string, id: string, path: string, page: IPage, isDefault: Boolean): CustomEventInit<IRoute> {
    return {
      detail: {
        route: Routes.POST,
        path,
        data: {
          id,
          slug
        },
        page,
        isDefault
      }
    };
  }

  private getIdFromHash(slug: string) {
    return slug.split('-')[slug.split('-').length - 1];
  }

  private getSlugFromHash(hash: string) {
    return hash.split('/')[1];
  }

  private popstateListener() {
    window.addEventListener(BlogEvents.ONPOPSTATE, this.routeTrigger.bind(this));
  }

  private navigateListener() {
    window.addEventListener(BlogEvents.ONNAVIGATE, this.routeTrigger.bind(this));
  }
}

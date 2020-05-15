export default abstract class TemplateService {
  static url: string;
  static scope: Object;

  public static init(_url: string, _scope: Object) {
    this.url = _url;
    this.scope = _scope;
    return this;
  }

  public static template(): Promise<string> {
    return fetch(this.url)
      .then(data => data.text())
      .then(result => this._processHTML(result));
  }

  private static _processHTML(_data: string): string {
    return (function(scope: Object, template: string) {
      'use strict';
      return eval('`' + template + '`');
    })(this.scope, _data);
  }
}

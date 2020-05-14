export default class Template {
  url: string;
  scope: Object;

  constructor(_url: string, _scope: Object = {}) {
    this.url = _url;
    this.scope = _scope;
  }

  get template(): Promise<string> {
    return fetch(this.url)
      .then(data => data.text())
      .then(result => this.processHTML(result));
  }

  processHTML(_data: string): string {
    return eval('"use strict"; const scope = this.scope; `' + _data + '`');
  }
}
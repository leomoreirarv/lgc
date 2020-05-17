export default abstract class TemplateService {
  static url: string;
  static scope: Object;
  static isList: boolean;

  public static init(_url: string, _scope: Object, _isList: boolean = false) {
    this.url = _url;
    this.scope = _scope;
    this.isList = _isList;
    return this;
  }

  public static template(): Promise<string> {
    return fetch(this.url)
      .then(data => data.text())
      .then(result => this._processHTML(result));
  }

  private static _processHTML(_templateRaw: string): string {
    const templateBuild = (scope: Object, template: string) => {
      return eval('`' + template + '`');
    };

    if (this.isList) {
      let templateProcessed = '';
      templateProcessed += Object.keys(this.scope).map(key => templateBuild.bind(null, (this.scope as any)[key], _templateRaw).call()).join('');
      return templateProcessed;
    }

    return templateBuild.bind(null, this.scope, _templateRaw).call();
  }
}

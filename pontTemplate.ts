import { Interface, BaseClass, Property, CodeGenerator } from 'pont-engine';

export default class MyGenerator extends CodeGenerator {

  getInterfaceContent(inter: Interface) {
    const method = inter.method.toUpperCase();
    const paramsCode = inter.getParamsCode();
    const bodyParamsCode = inter.getBodyParamsCode() || 'any';
    const relativePath = this.usingMultipleOrigins ? '../../../' : '../../';
    const requestParams = inter.getRequestParams(this.surrounding);
    let path = inter.path;
    if (path.match(/\{(.*?)}/g)) {
      path = path.replace(/\{/g, '${params?.').replace(/}/g, '}');
    }
    path = '`' + path + '`';
    if (['POST', "PUT", "DELETE"].includes(method) ) {
      return `
      /**
       * @desc ${inter.description}
       */

      import { request as Request } from '@umijs/max';
      import * as defs from '../../baseClass';

      export ${paramsCode};


      export const init = ${inter.response.initialValue};

      export function request(params?:Params={}, body?: ${bodyParamsCode} = {},  options?:any={} ) {
        return Request( ${path}, {
                method: "${method}",
                data: body,
                params,
                ...options
            });
      }`;
    }
    return `
    /**
     * @desc ${inter.description}
     */

    import { request as Request } from '@umijs/max';
    import * as defs from '../../baseClass';

    export ${paramsCode};

    export const init = ${inter.response.initialValue};

    export function request(params?:Params={}, options?:any={} ) {
      return Request( ${path}, {
              method: "${method}",
              params,
              data: params,
              ...options
          });
    }`;
  }
}

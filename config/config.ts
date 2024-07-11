// https://umijs.org/config/
import { defineConfig } from '@umijs/max';
import defaultSettings from './defaultSettings';
import proxy from './proxy';
import routes from './routes';
import UglifyJsPlugin from 'uglifyjs-webpack-plugin';
import postcsspxtoviewport from 'postcss-px-to-viewport-8-plugin';

const { REACT_APP_ENV = 'dev' } = process.env;

export default defineConfig({
  /**
   * @name 开启 hash 模式
   * @description 让 build 之后的产物包含 hash 后缀。通常用于增量发布和避免浏览器加载缓存。
   * @doc https://umijs.org/docs/api/config#hash
   */
  hash: true,

  /**
   * @name 兼容性设置
   * @description 设置 ie11 不一定完美兼容，需要检查自己使用的所有依赖
   * @doc https://umijs.org/docs/api/config#targets
   */
  // targets: {
  //   ie: 11,
  // },
  /**
   * @name 路由的配置，不在路由中引入的文件不会编译
   * @description 只支持 path，component，routes，redirect，wrappers，title 的配置
   * @doc https://umijs.org/docs/guides/routes
   */
  // umi routes: https://umijs.org/docs/routing
  routes,
  /**
   * @name 主题的配置
   * @description 虽然叫主题，但是其实只是 less 的变量设置
   * @doc antd的主题设置 https://ant.design/docs/react/customize-theme-cn
   * @doc umi 的theme 配置 https://umijs.org/docs/api/config#theme
   */
  theme: {
    // 如果不想要 configProvide 动态设置主题需要把这个设置为 default
    // 只有设置为 variable， 才能使用 configProvide 动态设置主色调
    'root-entry-name': 'variable',
  },
  /**
   * @name moment 的国际化配置
   * @description 如果对国际化没有要求，打开之后能减少js的包大小
   * @doc https://umijs.org/docs/api/config#ignoremomentlocale
   */
  ignoreMomentLocale: true,
  /**
   * @name 代理配置
   * @description 可以让你的本地服务器代理到你的服务器上，这样你就可以访问服务器的数据了
   * @see 要注意以下 代理只能在本地开发时使用，build 之后就无法使用了。
   * @doc 代理介绍 https://umijs.org/docs/guides/proxy
   * @doc 代理配置 https://umijs.org/docs/api/config#proxy
   */
  proxy: proxy[REACT_APP_ENV as keyof typeof proxy],
  /**
   * @name 快速热更新配置
   * @description 一个不错的热更新组件，更新时可以保留 state
   */
  fastRefresh: true,
  //============== 以下都是max的插件配置 ===============
  /**
   * @name 数据流插件
   * @@doc https://umijs.org/docs/max/data-flow
   */
  model: {},
  /**
   * 一个全局的初始数据流，可以用它在插件之间共享数据
   * @description 可以用来存放一些全局的数据，比如用户信息，或者一些全局的状态，全局初始状态在整个 Umi 项目的最开始创建。
   * @doc https://umijs.org/docs/max/data-flow#%E5%85%A8%E5%B1%80%E5%88%9D%E5%A7%8B%E7%8A%B6%E6%80%81
   */
  initialState: {},
  /**
   * @name layout 插件
   * @doc https://umijs.org/docs/max/layout-menu
   */
  title: '',
  layout: {
    locale: false,
    ...defaultSettings,
  },
  /**
   * @name moment2dayjs 插件
   * @description 将项目中的 moment 替换为 dayjs
   * @doc https://umijs.org/docs/max/moment2dayjs
   */
  moment2dayjs: {
    preset: 'antd',
    plugins: ['duration'],
  },
  /**
   * @name 国际化插件
   * @doc https://umijs.org/docs/max/i18n
   */
  locale: {
    // default zh-CN
    default: 'zh-CN',
    antd: true,
    // default true, when it is true, will use `navigator.language` overwrite default
    baseNavigator: false,
  },
  /**
   * @name antd 插件
   * @description 内置了 babel import 插件
   * @doc https://umijs.org/docs/max/antd#antd
   */
  antd: {},
  /**
   * @name 网络请求配置
   * @description 它基于 axios 和 ahooks 的 useRequest 提供了一套统一的网络请求和错误处理方案。
   * @doc https://umijs.org/docs/max/request
   */
  request: {},
  /**
   * @name 权限插件
   * @description 基于 initialState 的权限插件，必须先打开 initialState
   * @doc https://umijs.org/docs/max/access
   */
  access: {},
  /**
   * @name <head> 中额外的 script
   * @description 配置 <head> 中额外的 script
   */
  headScripts: [
    // 解决首次加载时白屏的问题
    { src: '/scripts/loading.js', async: true },
    // 加载腾讯验证码文件
    { src: 'https://turing.captcha.qcloud.com/TCaptcha.js', async: true },
  ],
  //================ pro 插件配置 =================
  presets: ['umi-presets-pro'],
  /**
   * @name openAPI 插件的配置
   * @description 基于 openapi 的规范生成serve 和mock，能减少很多样板代码
   * @doc https://pro.ant.design/zh-cn/docs/openapi/
   */
  openAPI: [],
  /**
   * styled-components-px2vw 处理styled-components中的样式px2vw
   *
   */
  extraBabelPlugins: [
    // [
    //   'styled-components-px2vw',
    //   {
    //     unitToConvert: 'px', // 需要转换的单位，默认为"px"
    //     viewportWidth: 1920, // 设计稿的视口宽度
    //     unitPrecision: 2, // 单位转换后保留的精度
    //     propList: ['*'], // 能转化为vw的属性列表
    //     viewportUnit: 'vw', // 希望使用的视口单位
    //     fontViewportUnit: 'vw', // 字体使用的视口单位
    //     selectorBlackList: [], // 需要忽略的CSS选择器，不会转为视口单位，使用原有的px等单位。
    //     minPixelValue: 1, // 设置最小的转换数值，如果为1的话，只有大于1的值会被转换
    //     mediaQuery: true, // 媒体查询里的单位是否需要转换单位
    //     replace: true, //  是否直接更换属性值，而不添加备用属性
    //     // exclude: [], // 忽略某些文件夹下的文件或特定文件，例如 'node_modules' 下的文件
    //     include: [/src\/pages\/Screen/, /src\/components\/Screen/], // 仅限这个路径下被转换
    //     landscape: false, // 是否添加根据 landscapeWidth 生成的媒体查询条件 @media (orientation: landscape)
    //     landscapeUnit: 'vw', // 横屏时使用的单位
    //     // landscapeWidth: 667 // 横屏时使用的视口宽度
    //   },
    // ],
  ],
  /**
   * postcsspxtoviewport 处理.less,.css中的样式px2vw
   *
   */
  extraPostCSSPlugins: [
    // postcsspxtoviewport({
    //   unitToConvert: 'px', // 需要转换的单位，默认为"px"
    //   viewportWidth: 1920, // 设计稿的视口宽度
    //   unitPrecision: 2, // 单位转换后保留的精度
    //   propList: ['*'], // 能转化为vw的属性列表
    //   viewportUnit: 'vw', // 希望使用的视口单位
    //   fontViewportUnit: 'vw', // 字体使用的视口单位
    //   selectorBlackList: [], // 需要忽略的CSS选择器，不会转为视口单位，使用原有的px等单位。
    //   minPixelValue: 1, // 设置最小的转换数值，如果为1的话，只有大于1的值会被转换
    //   mediaQuery: true, // 媒体查询里的单位是否需要转换单位
    //   replace: true, //  是否直接更换属性值，而不添加备用属性
    //   // exclude: [], // 忽略某些文件夹下的文件或特定文件，例如 'node_modules' 下的文件
    //   include: [/src\/pages\/Screen/, /src\/components\/Screen/], // 仅限这个路径下被转换
    //   landscape: false, // 是否添加根据 landscapeWidth 生成的媒体查询条件 @media (orientation: landscape)
    //   landscapeUnit: 'vw', // 横屏时使用的单位
    //   // landscapeWidth: 667 // 横屏时使用的视口宽度
    // }),
  ],
  chainWebpack: (config, { webpack }) => {
    if (process.env.NODE_ENV !== 'production') {
      return;
    }
    config.plugin('uglifyjs-webpack-plugin').use(UglifyJsPlugin).tap(arg => [
      {
        ...arg,
        uglifyOptions: {
          warnings: process.env.NODE_ENV !== 'production', // 屏蔽控制台的警告信息 旧版本的插件需要把属性放在这
          output: {
            comments: process.env.NODE_ENV !== 'production', // 删除注释
          },
          compress: {
            // warnings: process.env.NODE_ENV !== 'production', // 屏蔽控制台的警告信息 较新版本的插件需要把属性放在这
            drop_debugger: process.env.NODE_ENV === 'production',
            drop_console: process.env.NODE_ENV === 'production', //不打印log
          }
        },
      }
    ])
  },
  mfsu: {
    strategy: 'normal',
  },
  esbuildMinifyIIFE: true,
  requestRecord: {},
});

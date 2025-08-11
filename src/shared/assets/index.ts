// 全局静态资源配置
// 统一管理项目中的静态资源

// 直接导入资源文件
import LogoSvg from './images/logo.svg'
import LogoDarkSvg from './images/logo-dark.svg'
import EmptyStateSvg from './illustrations/empty-state.svg'
import DefaultAvatarSvg from './placeholders/avatar-default.svg'
import SearchSvg from './icons/search.svg'
import UserSvg from './icons/user.svg'
import ArrowRightSvg from './icons/arrow-right.svg'
import HomeSvg from './icons/home.svg'
import CartSvg from './icons/cart.svg'
import MenuSvg from './icons/menu.svg'
import CloseSvg from './icons/close.svg'

// 品牌相关图片
export const IMAGES = {
  LOGO: LogoSvg,
  LOGO_DARK: LogoDarkSvg,
} as const

// 通用图标
export const ICONS = {
  SEARCH: SearchSvg,
  USER: UserSvg,
  ARROW_RIGHT: ArrowRightSvg,
  HOME: HomeSvg,
  CART: CartSvg,
  MENU: MenuSvg,
  CLOSE: CloseSvg,
} as const

// 插画和装饰图片
export const ILLUSTRATIONS = {
  EMPTY_STATE: EmptyStateSvg,
} as const

// 占位符图片
export const PLACEHOLDERS = {
  DEFAULT_AVATAR: DefaultAvatarSvg,
} as const

// 类型定义
export type ImageKeys = keyof typeof IMAGES;
export type IconKeys = keyof typeof ICONS;
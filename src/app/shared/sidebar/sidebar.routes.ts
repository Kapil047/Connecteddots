export interface RouteInfo {
  path: string;
  title: string;
  pageName: string;
  type: string;
  icontype: string;
  collapse?: string;
  isCollapsed?: boolean;
  isCollapsing?: any;
  children?: ChildrenItems[];
  roles?: any[];
  display?: boolean;
  modes: string[];
}

export interface ChildrenItems {
  path: string;
  pageName: string;
  title: string;
  type?: string;
  collapse?: string;
  children?: ChildrenItems2[];
  isCollapsed?: boolean;
  icontype?: string;
  roles?: any[];
  display?: boolean;
  modes: string[];
}
export interface ChildrenItems2 {
  path?: string;
  titlePath: string;
  pageName: string;
  title?: string;
  type?: string;
  icontype?: string;
  roles?: any[];
  modes: string[];
  display?: boolean;
}


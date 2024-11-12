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

//Menu Items
export const ROUTES: RouteInfo[] = [
  {
    path: "/",
    title: "Dashboard",
    type: "sub",
    icontype: "ni-single-copy-04 text-danger",
    isCollapsed: true,
    pageName: "dashboard",
    modes: ["lite", "full"],
  },
  {
    path: "/customer/list",
    title: "Customers",
    type: "sub",
    icontype: "ni-cart text-primary",
    isCollapsed: true,
    pageName: "Customers",
    modes: ["lite", "full"],
  },
  {
    path: "",
    title: "Users",
    type: "sub",
    icontype: "ni-vector text-primary",
    isCollapsed: true,
    pageName: "Users",
    modes: ["lite", "full"],
    children: [
      {
        path: "/user/list",
        isCollapsed: true,
        title: "Users",
        type: "sub",
        collapse: "multilevel",
        pageName: "UsersList",
        modes: ["lite", "full"],
      },
      {
        path: "/pagesinroles",
        isCollapsed: true,
        title: "Pages in Roles",
        type: "sub",
        collapse: "multilevel",
        pageName: "Pages in Roles",
        modes: ["full"],
      },
    ],
  },
  {
    path: "/emailmanager/list",
    title: "Email Manager",
    pageName: "Email Manager",
    type: "sub",
    icontype: "ni-hat-3 text-primary",
    isCollapsed: true,
    roles: ["Rep", "Administrator", "SuperAdmin"],
    modes: ["lite", "full", "whitelabel"],
  },
  {
    path: " ",
    title: "Content Management",
    type: "sub",
    icontype: "ni-vector text-primary",
    isCollapsed: true,
    pageName: "Content Management",
    modes: ["lite", "full", "whitelabel"],
    children: [
      {
        path: "/topic/list",
        isCollapsed: true,
        title: "Users",
        type: "sub",
        collapse: "multilevel",
        pageName: "Topics",
        modes: ["lite", "full"],
      },
    ],
  },

  {
    path: "/leads/list",
    title: "Leads",
    pageName: "Leads",
    type: "sub",
    icontype: "ni-hat-3 text-primary",
    isCollapsed: true,
    roles: ["Rep", "Administrator", "SuperAdmin"],
    modes: ["lite", "full", "whitelabel"],
  },
  {
    path: "/properties/list",
    title: "Properties",
    pageName: "Properties",
    type: "sub",
    icontype: "ni-hat-3 text-primary",
    isCollapsed: true,
    roles: ["Rep", "Administrator", "SuperAdmin"],
    modes: ["lite", "full", "whitelabel"],
  },
  {
    path: "/po/list",
    title: "Purchase Order",
    pageName: "Purchase Order",
    type: "sub",
    icontype: "ni-hat-3 text-primary",
    isCollapsed: true,
    roles: ["Rep", "Administrator", "SuperAdmin"],
    modes: ["lite", "full", "whitelabel"],
  },
  {
    path: " ",
    title: "Settings",
    type: "sub",
    icontype: "ni-vector text-primary",
    isCollapsed: true,
    pageName: "Settings",
    modes: ["lite", "full", "whitelabel"],
    children: [
      {
        path: "/category/list",
        isCollapsed: true,
        title: "Categories",
        type: "sub",
        collapse: "multilevel",
        pageName: "Categories",
        modes: ["lite", "full"],
      },
      {
        path: "/product/list",
        isCollapsed: true,
        title: "Products",
        type: "sub",
        collapse: "multilevel",
        pageName: "products",
        modes: ["lite", "full"],
      },
      {
        path: "/assignrole/list",
        isCollapsed: true,
        title: "Assign Role",
        type: "sub",
        collapse: "multilevel",
        pageName: "assign-role",
        modes: ["lite", "full"],
      },
      {
        path: "/allSettings/list",
        isCollapsed: true,
        title: "All Settings",
        type: "sub",
        collapse: "multilevel",
        pageName: "settings",
        modes: ["lite", "full"],
      },
    ],
  },
  {
    path: "/traceability/list",
    title: "Traceability",
    pageName: "Traceability",
    type: "sub",
    icontype: "ni-hat-3 text-primary",
    isCollapsed: true,
    roles: ["Rep", "Administrator", "SuperAdmin"],
    modes:["lite", "full", "whitelabel"],
  },
];

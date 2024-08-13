export interface ITopicRequest {
    id?: number;
    systemName: string;
    published: boolean;
    includeInSitemap: boolean;
    includeInTopMenu: boolean;
    includeInFooterColumn1: boolean;
    includeInFooterColumn2: boolean;
    includeInFooterColumn3: boolean;
    displayOrder: number;
    isPasswordProtected: boolean;
    password?: string;
    title: string;
    body: string;
    metaKeywords: string;
    metaDescription: string;
    metaTitle: string;
    slug: string;
  }
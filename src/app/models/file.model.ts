export interface IAddDownloadRequest {
  blobUrl: string;
  filename: string;
  entityName: string;
  entityGuid?: string;
  entityId?: number;
}
export interface IUploadUsingLinkRequest {
  blobUrl: any;
  filename: any;
  entityName: string;
  entityGuid?: string;
  extension:any
}
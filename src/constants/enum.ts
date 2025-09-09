export enum Role {
  SuperAdmin = "SUPER_ADMIN",
  Admin = "ADMIN",
  User = "USER",
}

export enum DocumentStatus {
  Pending = 1,
  Progressing = 2,
  Done = 3,
}

export enum AllowedFileTypes {
  pdf = "application/pdf",
  docx = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}

export enum Permission {
  Document_Get = "DOCUMENT_GET",
  Document_Create = "DOCUMENT_CREATE",
  Document_Update = "DOCUMENT_UPDATE",
  Document_Delete = "DOCUMENT_DELETE",

  Role_Get = "ROLE_GET",
  Role_Create = "ROLE_CREATE",
  Role_Update = "ROLE_UPDATE",
  Role_Delete = "ROLE_DELETE",

  User_Get = "USER_GET",
  User_Create = "USER_CREATE",
  User_Update = "USER_UPDATE",
  User_Delete = "USER_DELETE",
}

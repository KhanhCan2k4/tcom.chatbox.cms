export enum Role {
  SuperAdmin = "Super Admin",
  Admin = "Admin",
  User = "User",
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

  File_Get = "FILE_GET",
  File_Create = "FILE_CREATE",
  File_Update = "FILE_UPDATE",
  File_Delete = "FILE_DELETE",

  Role_Get = "ROLE_GET",
  Role_Create = "ROLE_CREATE",
  Role_Update = "ROLE_UPDATE",
  Role_Delete = "ROLE_DELETE",

  User_Get = "USER_GET",
  User_Create = "USER_CREATE",
  User_Update = "USER_UPDATE",
  User_Delete = "USER_DELETE",

  Setting_Get = "SETTING_GET",
  Setting_Update = "SETTING_UPDATE",
}

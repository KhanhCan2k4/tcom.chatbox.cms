export type TButton = {
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "circle" | "pill" | "default" | "outline" | "icon";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
  size?: "sm" | "md" | "lg";
};

export type TFileItem = {
  id: number;
  name: string;
  size: string;
  chunks: number;
  status: string;
  updated: string;
};

export type TDocumentTableState = {
  files: TFileItem[];
  setFiles: React.Dispatch<React.SetStateAction<TFileItem[]>>;
};

export type TCheckboxVariant = "default" | "success" | "danger";

export type TAction = {
  label: string;
  onClick?: () => void;
};

export type TCard = {
  title?: string;
  actions?: TAction[];
  children: React.ReactNode;
  className?: string;
};

export type TStatusBadge = {
  status: "Indexed" | "Uploading" | "Error" | string;
};

export type TTagPage = {
  title: string;
};

export type TPaginationProps = {
  page: number;
  size: number;
  total: number;
  onPageChange: (page: number) => void;
};

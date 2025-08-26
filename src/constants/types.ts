export type TButton = {
  label?: string;
  onClick?: () => void;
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

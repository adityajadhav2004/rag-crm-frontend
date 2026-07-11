export interface Permission {
  id: string;
  code: string;
  name: string;
  description: string;
  module: string;
}

export interface Role {
  id: string;
  code: string;
  name: string;
  description: string;
  permissions: string[]; // permission codes
}



export interface User {
    id: string;
    full_name: string;
    email: string;
    mobile_primary?: string;
    mobile?: string;
    
    role?: string;
    created_at?: string;
    is_active:boolean;
}


export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailResponse {
  success: boolean;
  message: string;
}
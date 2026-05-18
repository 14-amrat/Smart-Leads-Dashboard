export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Sales';
  token?: string;
}

export interface Lead {
  _id: string;
  name: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Instagram' | 'Referral';
  createdAt: string;
}

export interface PaginatedResponse<T> {
  leads: T[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
}

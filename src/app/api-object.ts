export interface ApiObject {
  id?: string;          
  name: string;         
  data?: {
    color?: string;
    price?: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

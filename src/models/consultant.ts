export interface Consultant {
  id?: string;
  firstName: string;
  lastName: string;
  accountId: string;
  email: string;
  phoneNumber: string;
  dn: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ConsultantFormData {
  id: string;
  firstName: string;
  lastName: string;
  accountId: string;
  email: string;
  phoneNumber: string;
  dn: string;
}

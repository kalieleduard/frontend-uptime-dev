export interface SignedRevision {
  id: string;
  accountId: string;
  reviewDate: Date;
  reviewName: string;
  chassis: string;
  dealerId: string;
  dealerName: string;
  odometer: number;
}
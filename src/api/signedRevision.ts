import ApiService from "../services/api";
import { SignedRevision } from "../models/signedRevision";
import { fetchUser } from "./fetchUser";
import { useSelector } from "react-redux";
import { getUserProfile } from "../configuration/login/loginSlice";

export const signRevision = async (signedRevision: Partial<SignedRevision>): Promise<boolean> => {
  const apiService = new ApiService();
  try {
    const userProfile = useSelector(getUserProfile);
    if (!userProfile?.account) return false;

    const response = await apiService.post<any>(`/signed-revision/v1/reviews`, {
      ...signedRevision,
      accountId: userProfile?.account ?? '',
    });

    return response.status >= 200 && response.status < 300;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const getSignedRevisions = async (chassis: string): Promise<SignedRevision[]> => {
    const apiService = new ApiService();
    try {
        const response = await apiService.get<any>(`/signed-revision/v1/reviews`, { params: {chassis} });
        return response.status >= 200 && response.status < 300 ? response.data as SignedRevision[] : [];
    } catch (error) {
        console.error(error);
        return [];
    }
};

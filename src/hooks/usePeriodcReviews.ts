import { useEffect, useState } from "react";
import { getSignedRevisions } from "../api/signedRevision";
import { SignedRevision } from "../models/signedRevision";

interface IUsePeriodicReviewsProps {
    chassis: string;
}

function usePeriodicReviews({ chassis }: IUsePeriodicReviewsProps) {
    const [activeTab, setActiveTab] = useState<"revisoes" | "trocaDeOleo">("revisoes");

    const [signedRevisions, setSignedRevisions] = useState<SignedRevision[]>([]);

    useEffect(() => {
        getSignedRevisions(chassis).then(setSignedRevisions);
    }, [chassis]);

    return { activeTab, setActiveTab, signedRevisions };
}

export default usePeriodicReviews;
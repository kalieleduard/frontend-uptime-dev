import { fetchUserRole } from "../api/fetchUser";
import { UserRoleEnum } from "../enums/role";

export const checkRole = async (roleToCheck: UserRoleEnum) => {
    const role = await fetchUserRole();
    if (role === roleToCheck) return;

    if (role === UserRoleEnum.CONSULTANT) {
        window.location.href = "/dealership";
        return;
    }

    if (role === UserRoleEnum.MANAGER) {
        window.location.href = "/fleet-manager";
        return;
    }

    if (role === UserRoleEnum.TOWER) {
        window.location.href = "/control-tower";
        return;
    }
}
export interface ScheduleCheckup {
    id: string;
    checkup: Checkup;
    odometer: number;
    hourmeter: number;
    os: string;
    date: Date;
    done: boolean;
    isSigned: boolean;
}

export interface Checkup {
    id: string;
    name: string;
    description: string;
    odometer: number;
    hourmeter: number | null;
    services: CheckupService[];
}

export interface CheckupService {
    description: string;
    isOilChange: boolean;
}
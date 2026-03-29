import type { User, UserRole } from '../store/authStore';
import { calculateBaseTrustScore } from './trustScore';

export interface Report {
    id: string;
    timestamp: number;
    targetType: 'UAV' | 'AIRCRAFT' | 'OTHER';
    lat: number;
    lng: number;
    heading: number;
    bearing: number;
    locationName: string;
    reporterId: string;
    reporterRole: UserRole;
    trustScore: number;
    status: 'NEW' | 'CLUSTERED' | 'REJECTED' | 'VALIDATED';
    clusterId?: string;
}

const CENTER_LAT = 21.028511;
const CENTER_LNG = 105.804817;

const LOCATION_NAMES = ['Son Tay', 'Hoa Lac', 'Ba Vi', 'Thach That', 'Dong Da', 'San bay Noi Bai'];

export const generateMockReports = (count: number): Report[] => {
    const roles: UserRole[] = ['CITIZEN', 'OPERATOR', 'WARD_ADMIN'];
    const types: ('UAV' | 'AIRCRAFT' | 'OTHER')[] = ['UAV', 'AIRCRAFT', 'OTHER'];

    return Array.from({ length: count }).map((_, i) => {
        const role = roles[Math.floor(Math.random() * roles.length)];
        const heading = Math.floor(Math.random() * 360);
        const report: Report = {
            id: `REP-${Math.floor(Date.now() / 1000)}-${i}`,
            timestamp: Date.now() - Math.floor(Math.random() * 3600000),
            targetType: types[Math.floor(Math.random() * types.length)],
            lat: CENTER_LAT + (Math.random() - 0.5) * 0.1,
            lng: CENTER_LNG + (Math.random() - 0.5) * 0.1,
            heading,
            bearing: heading,
            locationName: LOCATION_NAMES[Math.floor(Math.random() * LOCATION_NAMES.length)],
            reporterId: `USR-${Math.floor(Math.random() * 1000)}`,
            reporterRole: role,
            trustScore: calculateBaseTrustScore(role),
            status: 'NEW',
        };
        return report;
    }).sort((a, b) => b.timestamp - a.timestamp);
};

export const clusterReports = (reports: Report[]): Report[] => {
    const clustered = [...reports];
    let clusterCounter = 1;

    for (let i = 0; i < clustered.length; i++) {
        if (clustered[i].status !== 'NEW') continue;

        let foundGroup = false;
        for (let j = i + 1; j < clustered.length; j++) {
            if (clustered[j].status !== 'NEW') continue;

            const timeDiff = Math.abs(clustered[i].timestamp - clustered[j].timestamp) / 1000 / 60;
            const latDiff = Math.abs(clustered[i].lat - clustered[j].lat);
            const lngDiff = Math.abs(clustered[i].lng - clustered[j].lng);

            if (timeDiff <= 5 && latDiff <= 0.02 && lngDiff <= 0.02 && clustered[i].targetType === clustered[j].targetType) {
                if (!foundGroup) {
                    clustered[i].clusterId = `CLS-${clusterCounter}`;
                    clustered[i].status = 'CLUSTERED';
                    foundGroup = true;
                }
                clustered[j].clusterId = `CLS-${clusterCounter}`;
                clustered[j].status = 'CLUSTERED';
            }
        }
        if (foundGroup) clusterCounter++;
    }

    return clustered;
};

export const MOCK_USERS: User[] = [
    {
        id: 1,
        username: 'nguyen.van.a',
        fullName: 'Nguyen Van A',
        email: 'vana@uav.vn',
        role: 'NATIONAL_ADMIN',
        isKYCVerified: true,
        active: true,
        locked: false,
    },
    {
        id: 2,
        username: 'tran.thi.b',
        fullName: 'Tran Thi B',
        email: 'thib@uav.vn',
        role: 'PROVINCE_ADMIN',
        provinceCode: 'HN',
        isKYCVerified: true,
        active: true,
        locked: false,
    },
    {
        id: 3,
        username: 'le.van.c',
        fullName: 'Le Van C',
        email: 'vanc@uav.vn',
        role: 'WARD_ADMIN',
        provinceCode: 'HN',
        wardCode: 'HK',
        isKYCVerified: false,
        active: true,
        locked: false,
    },
    {
        id: 4,
        username: 'pham.van.d',
        fullName: 'Pham Van D',
        email: 'vand@uav.vn',
        role: 'OPERATOR',
        provinceCode: 'HCM',
        isKYCVerified: true,
        active: true,
        locked: false,
    },
    {
        id: 5,
        username: 'hoang.thi.e',
        fullName: 'Hoang Thi E',
        email: 'thie@uav.vn',
        role: 'PROVINCE_ADMIN',
        provinceCode: 'HCM',
        isKYCVerified: false,
        active: false,
        locked: false,
    }
];

export const generateMockUsers = (count: number): User[] => {
    const roles: UserRole[] = ['NATIONAL_ADMIN', 'PROVINCE_ADMIN', 'WARD_ADMIN', 'OPERATOR'];
    const provinces = ['HN', 'HCM', 'DN', 'HP', 'CT'];
    const surnames = ['Nguyen', 'Tran', 'Le', 'Pham', 'Hoang', 'Phan', 'Vu', 'Dang'];
    const middleNames = ['Van', 'Thi', 'Huu', 'Dinh', 'Thanh', 'Minh'];
    const names = ['Anh', 'Binh', 'Chi', 'Dung', 'Em', 'Giang', 'Ha', 'Hung', 'Linh', 'Nam'];

    const PROCEDURAL_USERS: User[] = Array.from({ length: count - MOCK_USERS.length }).map((_, i) => {
        const id = i + 6;
        const role = roles[Math.floor(Math.random() * roles.length)];
        const surname = surnames[Math.floor(Math.random() * surnames.length)];
        const middle = middleNames[Math.floor(Math.random() * middleNames.length)];
        const name = names[Math.floor(Math.random() * names.length)];
        const fullName = `${surname} ${middle} ${name}`;
        const username = `${name.toLowerCase()}.${i + 6}`;

        return {
            id,
            username,
            fullName,
            email: `${username}@uav.vn`,
            role,
            provinceCode: role !== 'NATIONAL_ADMIN' ? provinces[Math.floor(Math.random() * provinces.length)] : undefined,
            wardCode: role === 'WARD_ADMIN' || role === 'OPERATOR' ? 'W' + Math.floor(Math.random() * 10) : undefined,
            isKYCVerified: Math.random() > 0.3,
            active: Math.random() > 0.1,
            locked: Math.random() > 0.85,
        };
    });

    return [...MOCK_USERS, ...PROCEDURAL_USERS];
};

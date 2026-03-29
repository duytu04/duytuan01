import apiClient from './apiClient';
import type { CategoryGroup, CategoryValue } from '../../types/Category';

export interface Province {
    id: string;
    code: string;
    name: string;
}

export interface District {
    id: string;
    code: string;
    name: string;
    provinceCode: string;
}

export interface Ward {
    id: string;
    code: string;
    name: string;
    districtCode: string;
    provinceCode: string;
}

const categoryService = {
    // Category Groups
    getGroups: async (): Promise<CategoryGroup[]> => {
        const { data } = await apiClient.get('/api/category-groups');
        return data.data ?? [];
    },

    createGroup: async (group: Omit<CategoryGroup, 'id'>): Promise<CategoryGroup> => {
        const { data } = await apiClient.post('/api/category-groups', group);
        return data.data;
    },

    updateGroup: async (id: string, group: Omit<CategoryGroup, 'id'>): Promise<CategoryGroup> => {
        const { data } = await apiClient.put(`/api/category-groups/${id}`, group);
        return data.data;
    },

    deleteGroup: async (id: string): Promise<void> => {
        await apiClient.delete(`/api/category-groups/${id}`);
    },

    // Category Values
    getValues: async (groupId: string): Promise<CategoryValue[]> => {
        const { data } = await apiClient.get('/api/category-values', { params: { groupId } });
        return data.data ?? [];
    },

    getValuesByGroupCode: async (groupCode: string): Promise<CategoryValue[]> => {
        const { data } = await apiClient.get(`/api/category-values/group-code/${groupCode}`);
        return data.data ?? [];
    },

    createValue: async (value: Omit<CategoryValue, 'id'>): Promise<CategoryValue> => {
        const { data } = await apiClient.post('/api/category-values', value);
        return data.data;
    },

    updateValue: async (id: string, value: Omit<CategoryValue, 'id'>): Promise<CategoryValue> => {
        const { data } = await apiClient.put(`/api/category-values/${id}`, value);
        return data.data;
    },

    deleteValue: async (id: string): Promise<void> => {
        await apiClient.delete(`/api/category-values/${id}`);
    },

    // Provinces
    getProvinces: async (): Promise<Province[]> => {
        const { data } = await apiClient.get('/api/regions/provinces');
        return data.data;
    },

    createProvince: async (province: Omit<Province, 'id'>): Promise<Province> => {
        const { data } = await apiClient.post('/api/regions/provinces', province);
        return data.data;
    },

    updateProvince: async (id: string, province: Omit<Province, 'id'>): Promise<Province> => {
        const { data } = await apiClient.put(`/api/regions/provinces/${id}`, province);
        return data.data;
    },

    deleteProvince: async (id: string): Promise<void> => {
        await apiClient.delete(`/api/regions/provinces/${id}`);
    },

    // Districts
    getDistricts: async (provinceCode?: string): Promise<District[]> => {
        const { data } = await apiClient.get('/api/regions/districts', { params: { provinceCode } });
        return data.data;
    },

    // Wards
    getWards: async (districtCode?: string): Promise<Ward[]> => {
        const { data } = await apiClient.get('/api/regions/wards', { params: { districtCode } });
        return data.data;
    },

    createWard: async (ward: Omit<Ward, 'id'>): Promise<Ward> => {
        const { data } = await apiClient.post('/api/regions/wards', ward);
        return data.data;
    },

    updateWard: async (id: string, ward: Omit<Ward, 'id'>): Promise<Ward> => {
        const { data } = await apiClient.put(`/api/regions/wards/${id}`, ward);
        return data.data;
    },

    deleteWard: async (id: string): Promise<void> => {
        await apiClient.delete(`/api/regions/wards/${id}`);
    }
};

export default categoryService;

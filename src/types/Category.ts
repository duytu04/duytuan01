export interface CategoryGroup {
    id: string;
    code: string;
    name: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CategoryValue {
    id: string;
    code: string;
    name: string;
    description?: string;
    groupId: string;
    groupName?: string;
    createdAt?: string;
    updatedAt?: string;
}

// Giữ lại Category để tương thích ngược nếu cần, hoặc xóa dần
export type Category = CategoryValue;

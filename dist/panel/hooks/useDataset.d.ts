export type DatasetUser = {
    id: number;
    name: string;
    role: string;
};
export declare function readDatasetUser(rootId: string): DatasetUser | null;
export declare function readDatasetFeatures<T extends Record<string, boolean>>(rootId: string, padrao: T): T;

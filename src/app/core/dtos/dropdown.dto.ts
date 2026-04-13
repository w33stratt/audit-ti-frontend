export interface DropdownDTO {
    id: number;
    uniqueId: string;
    name: string;
    color?: string;
    icon?: string;
    createdAt: Date;
    updatedAt: Date;
    findingClassId?: number;
    FindingClass?: {
        id: 1;
        uniqueId: string;
        name: string;
        color: string;
        createdAt: Date;
        updatedAt: Date;
    };
}
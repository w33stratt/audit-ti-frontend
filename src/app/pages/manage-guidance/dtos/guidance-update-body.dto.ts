export interface GuidanceUpdateBodyDTO {
    title: string;
    images: Array<{
        uniqueId?: string;
        id?: number;
        guidanceid: number;
        image: string;
    }>;
}
export interface GuidanceImagesDTO {
    id: number;
    uniqueId: string;
    guidanceId: number;
    image: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface GuidanceDTO {
    id: number;
    uniqueId: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
    guidanceImages: Array<GuidanceImagesDTO>;
  }
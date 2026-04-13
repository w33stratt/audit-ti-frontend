export interface TemporaryFindingRequestBodyDTO {
    programId: number;
    title: string;
    condition: string;
    impact: string;
    criteria: string;
    rootCause: string;
    findingClassId: number;
    subFindingClassId: number;
    currency: string;
    proposeRecommendation: Array<string>;
    value: number;
    auditeeId: Array<number>;
    createdBy: string;
}
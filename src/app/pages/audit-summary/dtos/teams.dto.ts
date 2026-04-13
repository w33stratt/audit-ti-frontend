const position = {
    PENANGGUNG_JAWAB: 'Penanggung Jawab',
    PENYELIA: 'Penyelia',
    KETUA: 'Ketua',
    ANGGOTA: 'Anggota'
} as const;

export type positionNameType = typeof position[keyof typeof position];

export interface TeamsDTO {
    summaryId: number;
    personalNumber: string;
    positions: {
        name: positionNameType;
    };
    personalName: string;
    email: string;
    picture: string;
    unit?: string;
}

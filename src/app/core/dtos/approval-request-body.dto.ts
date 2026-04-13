export interface ApprovalRequestBodyDTO {
    roleUser: string;
    approvalStatus: 'Rejected' | 'Approved';
    reason?: string;
}
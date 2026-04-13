export interface AuditProgramDashboardDTO {
    statusOpen: number;
    statusTested: number;
    statusNeedUpdate: number;
    statusAproved: number;
    conclusionOpen: number;
    conclusionStatisfactory: number;
    conclusionUnstatisfactory: number;
    
    statusNeedReview: number;
    statusNeedUpdateByLead: number;
    statusNeedUpdateBySupervisor: number;
    statusRejected: number;
    statusReviewed: number;
    statusWaitingOfTesting: number;
    statusWaitingOfApproval: number;
    statusApproved: number;
}
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NotFoundComponent } from './shared/components/pages/not-found/not-found.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    title: 'Audit TI - Dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.module').then(m => m.DashboardModule),
    data: {
      breadcrumb: {
        label: 'Dashboard'
      },
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'audit-plan',
    title: 'Audit TI - Audit Plan',
    loadChildren: () => import('./pages/audit-plan/audit-plan.module').then(m => m.AuditPlanModule),
    data: {
      breadcrumb: {
        label: 'Audit Plan'
      },
      roles: ['supervisor', 'leader', 'member', 'cae']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'audit-summary',
    title: 'Audit TI - Audit Summary',
    loadChildren: () => import('./pages/audit-summary/audit-summary.module').then(m => m.AuditSummaryModule),
    data: {
      breadcrumb: {
        label: 'Audit Summary'
      },
      roles: ['supervisor', 'leader', 'member', 'cae']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'audit-program',
    title: 'Audit TI - Audit Program',
    loadChildren: () => import('./pages/audit-program/audit-program.module').then(m => m.AuditProgramModule),
    data: {
      breadcrumb: {
        label: 'Audit Program'
      },
      roles: ['supervisor', 'leader', 'member', 'cae']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'audit-testing',
    title: 'Audit TI - Audit Testing',
    loadChildren: () => import('./pages/audit-testing/audit-testing.module').then(m => m.AuditTestingModule),
    data: {
      breadcrumb: {
        label: 'Audit Testing'
      },
      roles: ['supervisor', 'leader', 'member', 'cae']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'audit-finding',
    title: 'Audit TI - Audit Finding',
    loadChildren: () => import('./pages/audit-finding/audit-finding.module').then(m => m.AuditFindingModule),
    data: {
      breadcrumb: {
        label: 'Audit Finding'
      },
      roles: ['supervisor', 'leader', 'member', 'auditee', 'dt', 'cae']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'summary-category',
    title: 'Audit TI - Summary Category',
    loadChildren: () => import('./pages/master-data/summary-category/summary-category.module').then(m => m.SummaryCategoryModule),
    data: {
      breadcrumb: {
        label: 'Summary Category'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'summary-status',
    title: 'Audit TI - Summary Status',
    loadChildren: () => import('./pages/master-data/summary-status/summary-status.module').then(m => m.SummaryStatusModule),
    data: {
      breadcrumb: {
        label: 'Summary Status'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'member-type',
    title: 'Audit TI - Member Type',
    loadChildren: () => import('./pages/master-data/member-type/member-type.module').then(m => m.MemberTypeModule),
    data: {
      breadcrumb: {
        label: 'Member Type'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'program-classification',
    title: 'Audit TI - Program Classification',
    loadChildren: () => import('./pages/master-data/program-classification/program-classification.module').then(m => m.ProgramClassificationModule),
    data: {
      breadcrumb: {
        label: 'Program Classification'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'program-subclassification',
    title: 'Audit TI - Program Sub Classification',
    loadChildren: () => import('./pages/master-data/program-subclassification/program-subclassification.module').then(m => m.ProgramSubclassificationModule),
    data: {
      breadcrumb: {
        label: 'Program Sub Classification'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'progress-media',
    title: 'Audit TI - Progress Media',
    loadChildren: () => import('./pages/master-data/progress-media/progress-media.module').then(m => m.ProgressMediaModule),
    data: {
      breadcrumb: {
        label: 'Progress Media'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'users',
    title: 'Audit TI - Users',
    loadChildren: () => import('./pages/master-data/users/users.module').then(m => m.UsersModule),
    data: {
      breadcrumb: {
        label: 'Users'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'guidance',
    title: 'Audit TI - Guidance',
    loadChildren: () => import('./pages/guidance/guidance.module').then(m => m.GuidanceModule),
    data: {
      breadcrumb: {
        label: 'Guidance Application'
      },
      roles: ['supervisor', 'leader', 'member', 'auditee', 'dt', 'cae']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'manage-guidance',
    title: 'Audit TI - Manage Guidance',
    loadChildren: () => import('./pages/manage-guidance/manage-guidance.module').then(m => m.ManageGuidanceModule),
    data: {
      breadcrumb: {
        label: 'Manage Guidance'
      },
      roles: ['administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'feedback',
    title: 'Audit TI - Feedback',
    loadChildren: () => import('./pages/feedback/feedback.module').then(m => m.FeedbackModule),
    data: {
      breadcrumb: {
        label: 'Feedback Application'
      },
      roles: ['supervisor', 'leader', 'member', 'auditee', 'dt', 'cae', 'administrator']
    },
    canActivate: [AuthGuard],
  },
  {
    path: '**',
    title: 'Page Not Found',
    component: NotFoundComponent,
  },
];

@NgModule({
  imports: [RouterModule, RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

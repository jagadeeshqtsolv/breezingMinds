import { test as base, expect } from "@playwright/test";
import { AddPage } from "../pageobjects/AddPage";
import { AddPerformanceReviewPage } from "../pageobjects/AddPerformanceReviewPage";
import { AnnouncementPage } from "../pageobjects/AnnouncementPage";
import { ApplyLeavePage } from "../pageobjects/ApplyLeavePage";
import { AttendancePage } from "../pageobjects/AttendancePage";
import { ClaimRequestsPage } from "../pageobjects/ClaimRequestsPage";
import { CommonPage } from "../pageobjects/CommonPage";
import { CompanyPoliciesPage } from "../pageobjects/CompanyPoliciesPage";
import { DashboardDashboardPage } from "../pageobjects/DashboardDashboardPage";
import { DashboardPage } from "../pageobjects/DashboardPage";
import { DownloadDocumentsPage } from "../pageobjects/DownloadDocumentsPage";
import { EmployeeDirectoryPage } from "../pageobjects/EmployeeDirectoryPage";
import { EmployeeReferralsPage } from "../pageobjects/EmployeeReferralsPage";
import { EscalationMatrixPage } from "../pageobjects/EscalationMatrixPage";
import { FillTimeSheetPage } from "../pageobjects/FillTimeSheetPage";
import { FlexiBenefitPlanPage } from "../pageobjects/FlexiBenefitPlanPage";
import { InvestmentDeclarationPage } from "../pageobjects/InvestmentDeclarationPage";
import { LeaveApprovalsPage } from "../pageobjects/LeaveApprovalsPage";
import { MyAttendancePage } from "../pageobjects/MyAttendancePage";
import { MyClaimPage } from "../pageobjects/MyClaimPage";
import { MyWorkSpacePage } from "../pageobjects/MyWorkSpacePage";
import { ProbationReviewsPage } from "../pageobjects/ProbationReviewsPage";
import { ResignationFormPage } from "../pageobjects/ResignationFormPage";
import { SetGoalsKrakpiPage } from "../pageobjects/SetGoalsKrakpiPage";
import { TeamAttendancePage } from "../pageobjects/TeamAttendancePage";
import { TeamResignationPage } from "../pageobjects/TeamResignationPage";
import { TeamReviewsPage } from "../pageobjects/TeamReviewsPage";
import { TimesheetPage } from "../pageobjects/TimesheetPage";
import { TimesheetsPage } from "../pageobjects/TimesheetsPage";
import { TimesheetUnlockApprovalsPage } from "../pageobjects/TimesheetUnlockApprovalsPage";
import { TimesheetUnlockRequestsPage } from "../pageobjects/TimesheetUnlockRequestsPage";

type AppFixtures = {
  addPage: AddPage;
  addPerformanceReviewPage: AddPerformanceReviewPage;
  announcementPage: AnnouncementPage;
  applyLeavePage: ApplyLeavePage;
  attendancePage: AttendancePage;
  claimRequestsPage: ClaimRequestsPage;
  commonPage: CommonPage;
  companyPoliciesPage: CompanyPoliciesPage;
  dashboardDashboardPage: DashboardDashboardPage;
  dashboardPage: DashboardPage;
  downloadDocumentsPage: DownloadDocumentsPage;
  employeeDirectoryPage: EmployeeDirectoryPage;
  employeeReferralsPage: EmployeeReferralsPage;
  escalationMatrixPage: EscalationMatrixPage;
  fillTimeSheetPage: FillTimeSheetPage;
  flexiBenefitPlanPage: FlexiBenefitPlanPage;
  investmentDeclarationPage: InvestmentDeclarationPage;
  leaveApprovalsPage: LeaveApprovalsPage;
  myAttendancePage: MyAttendancePage;
  myClaimPage: MyClaimPage;
  myWorkSpacePage: MyWorkSpacePage;
  probationReviewsPage: ProbationReviewsPage;
  resignationFormPage: ResignationFormPage;
  setGoalsKrakpiPage: SetGoalsKrakpiPage;
  teamAttendancePage: TeamAttendancePage;
  teamResignationPage: TeamResignationPage;
  teamReviewsPage: TeamReviewsPage;
  timesheetPage: TimesheetPage;
  timesheetsPage: TimesheetsPage;
  timesheetUnlockApprovalsPage: TimesheetUnlockApprovalsPage;
  timesheetUnlockRequestsPage: TimesheetUnlockRequestsPage;
};

export const test = base.extend<AppFixtures>({
  addPage: async ({ page }, use) => {
    await use(new AddPage(page));
  },
  addPerformanceReviewPage: async ({ page }, use) => {
    await use(new AddPerformanceReviewPage(page));
  },
  announcementPage: async ({ page }, use) => {
    await use(new AnnouncementPage(page));
  },
  applyLeavePage: async ({ page }, use) => {
    await use(new ApplyLeavePage(page));
  },
  attendancePage: async ({ page }, use) => {
    await use(new AttendancePage(page));
  },
  claimRequestsPage: async ({ page }, use) => {
    await use(new ClaimRequestsPage(page));
  },
  commonPage: async ({ page }, use) => {
    await use(new CommonPage(page));
  },
  companyPoliciesPage: async ({ page }, use) => {
    await use(new CompanyPoliciesPage(page));
  },
  dashboardDashboardPage: async ({ page }, use) => {
    await use(new DashboardDashboardPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  downloadDocumentsPage: async ({ page }, use) => {
    await use(new DownloadDocumentsPage(page));
  },
  employeeDirectoryPage: async ({ page }, use) => {
    await use(new EmployeeDirectoryPage(page));
  },
  employeeReferralsPage: async ({ page }, use) => {
    await use(new EmployeeReferralsPage(page));
  },
  escalationMatrixPage: async ({ page }, use) => {
    await use(new EscalationMatrixPage(page));
  },
  fillTimeSheetPage: async ({ page }, use) => {
    await use(new FillTimeSheetPage(page));
  },
  flexiBenefitPlanPage: async ({ page }, use) => {
    await use(new FlexiBenefitPlanPage(page));
  },
  investmentDeclarationPage: async ({ page }, use) => {
    await use(new InvestmentDeclarationPage(page));
  },
  leaveApprovalsPage: async ({ page }, use) => {
    await use(new LeaveApprovalsPage(page));
  },
  myAttendancePage: async ({ page }, use) => {
    await use(new MyAttendancePage(page));
  },
  myClaimPage: async ({ page }, use) => {
    await use(new MyClaimPage(page));
  },
  myWorkSpacePage: async ({ page }, use) => {
    await use(new MyWorkSpacePage(page));
  },
  probationReviewsPage: async ({ page }, use) => {
    await use(new ProbationReviewsPage(page));
  },
  resignationFormPage: async ({ page }, use) => {
    await use(new ResignationFormPage(page));
  },
  setGoalsKrakpiPage: async ({ page }, use) => {
    await use(new SetGoalsKrakpiPage(page));
  },
  teamAttendancePage: async ({ page }, use) => {
    await use(new TeamAttendancePage(page));
  },
  teamResignationPage: async ({ page }, use) => {
    await use(new TeamResignationPage(page));
  },
  teamReviewsPage: async ({ page }, use) => {
    await use(new TeamReviewsPage(page));
  },
  timesheetPage: async ({ page }, use) => {
    await use(new TimesheetPage(page));
  },
  timesheetsPage: async ({ page }, use) => {
    await use(new TimesheetsPage(page));
  },
  timesheetUnlockApprovalsPage: async ({ page }, use) => {
    await use(new TimesheetUnlockApprovalsPage(page));
  },
  timesheetUnlockRequestsPage: async ({ page }, use) => {
    await use(new TimesheetUnlockRequestsPage(page));
  },
});

export { expect };

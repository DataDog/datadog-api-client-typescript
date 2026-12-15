import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { ErrorTrackingIngestionSummary } from "./ErrorTrackingIngestionSummary";
import { ErrorTrackingIngestionSummaryAttributes } from "./ErrorTrackingIngestionSummaryAttributes";
import { ErrorTrackingIngestionSummaryResponse } from "./ErrorTrackingIngestionSummaryResponse";
import { ErrorTrackingIngestionTop } from "./ErrorTrackingIngestionTop";
import { ErrorTrackingIngestionTopValue } from "./ErrorTrackingIngestionTopValue";
import { ErrorTrackingSkipReason } from "./ErrorTrackingSkipReason";
import { ErrorTrackingSkipReasonAttributes } from "./ErrorTrackingSkipReasonAttributes";
import { ErrorTrackingSkipReasonExplanation } from "./ErrorTrackingSkipReasonExplanation";
import { ErrorTrackingSkipReasonLink } from "./ErrorTrackingSkipReasonLink";
import { ErrorTrackingSkipReasonsResponse } from "./ErrorTrackingSkipReasonsResponse";
import { ErrorTrackingSkippedErrors } from "./ErrorTrackingSkippedErrors";
import { ErrorTrackingTrackedErrors } from "./ErrorTrackingTrackedErrors";
import { Issue } from "./Issue";
import { IssueAddTeamOwnerRequest } from "./IssueAddTeamOwnerRequest";
import { IssueAddTeamOwnerRequestData } from "./IssueAddTeamOwnerRequestData";
import { IssueAssigneeRelationship } from "./IssueAssigneeRelationship";
import { IssueAttributes } from "./IssueAttributes";
import { IssueBitsInvestigationReference } from "./IssueBitsInvestigationReference";
import { IssueBitsInvestigationRelationship } from "./IssueBitsInvestigationRelationship";
import { IssueCase } from "./IssueCase";
import { IssueCaseAttributes } from "./IssueCaseAttributes";
import { IssueCaseInsight } from "./IssueCaseInsight";
import { IssueCaseJiraIssue } from "./IssueCaseJiraIssue";
import { IssueCaseJiraIssueResult } from "./IssueCaseJiraIssueResult";
import { IssueCaseLinearIssue } from "./IssueCaseLinearIssue";
import { IssueCaseLinearIssueResult } from "./IssueCaseLinearIssueResult";
import { IssueCaseReference } from "./IssueCaseReference";
import { IssueCaseRelationship } from "./IssueCaseRelationship";
import { IssueCaseRelationships } from "./IssueCaseRelationships";
import { IssueImpact } from "./IssueImpact";
import { IssueImpactAccount } from "./IssueImpactAccount";
import { IssueImpactAccounts } from "./IssueImpactAccounts";
import { IssueImpactAttributes } from "./IssueImpactAttributes";
import { IssueImpactEndpoint } from "./IssueImpactEndpoint";
import { IssueImpactEndpoints } from "./IssueImpactEndpoints";
import { IssueImpactErrorCounts } from "./IssueImpactErrorCounts";
import { IssueImpactResponse } from "./IssueImpactResponse";
import { IssueImpactSession } from "./IssueImpactSession";
import { IssueImpactSessions } from "./IssueImpactSessions";
import { IssueImpactUser } from "./IssueImpactUser";
import { IssueImpactUsers } from "./IssueImpactUsers";
import { IssueImpactView } from "./IssueImpactView";
import { IssueImpactViewCounts } from "./IssueImpactViewCounts";
import { IssueImpactViews } from "./IssueImpactViews";
import { IssueLifecycleEventReference } from "./IssueLifecycleEventReference";
import { IssueLifecycleRelationship } from "./IssueLifecycleRelationship";
import { IssuePullRequest } from "./IssuePullRequest";
import { IssuePullRequestAttributes } from "./IssuePullRequestAttributes";
import { IssuePullRequestReference } from "./IssuePullRequestReference";
import { IssuePullRequestsRelationship } from "./IssuePullRequestsRelationship";
import { IssueReference } from "./IssueReference";
import { IssueRegression } from "./IssueRegression";
import { IssueRelationships } from "./IssueRelationships";
import { IssueResponse } from "./IssueResponse";
import { IssueSample } from "./IssueSample";
import { IssueSampleAttributes } from "./IssueSampleAttributes";
import { IssueSampleCodeSnippet } from "./IssueSampleCodeSnippet";
import { IssueSampleErrorStack } from "./IssueSampleErrorStack";
import { IssueSampleFrameLink } from "./IssueSampleFrameLink";
import { IssueSampleGitFileLocation } from "./IssueSampleGitFileLocation";
import { IssueSampleReference } from "./IssueSampleReference";
import { IssueSampleStackFrame } from "./IssueSampleStackFrame";
import { IssueSamplesRelationship } from "./IssueSamplesRelationship";
import { IssueSnoozeRequest } from "./IssueSnoozeRequest";
import { IssueSnoozeRequestData } from "./IssueSnoozeRequestData";
import { IssueSnoozeRequestDataAttributes } from "./IssueSnoozeRequestDataAttributes";
import { IssueStateChange } from "./IssueStateChange";
import { IssueStateChangeAuthorRelationship } from "./IssueStateChangeAuthorRelationship";
import { IssueStateChangeByAssignmentAttributes } from "./IssueStateChangeByAssignmentAttributes";
import { IssueStateChangeByAutoResolveNaiveAttributes } from "./IssueStateChangeByAutoResolveNaiveAttributes";
import { IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes } from "./IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes";
import { IssueStateChangeByAutoResolveVersionAwareAttributes } from "./IssueStateChangeByAutoResolveVersionAwareAttributes";
import { IssueStateChangeByBitsErrorTrackingAttributes } from "./IssueStateChangeByBitsErrorTrackingAttributes";
import { IssueStateChangeByCaseCreationAttributes } from "./IssueStateChangeByCaseCreationAttributes";
import { IssueStateChangeByCaseSyncAttributes } from "./IssueStateChangeByCaseSyncAttributes";
import { IssueStateChangeByIssueWatchAttributes } from "./IssueStateChangeByIssueWatchAttributes";
import { IssueStateChangeByPublicApiAttributes } from "./IssueStateChangeByPublicApiAttributes";
import { IssueStateChangeByPullRequestLinkAttributes } from "./IssueStateChangeByPullRequestLinkAttributes";
import { IssueStateChangeByRegressionNaiveAttributes } from "./IssueStateChangeByRegressionNaiveAttributes";
import { IssueStateChangeByRegressionVersionAwareAttributes } from "./IssueStateChangeByRegressionVersionAwareAttributes";
import { IssueStateChangeByUnknownAttributes } from "./IssueStateChangeByUnknownAttributes";
import { IssueStateChangeByUserAttributes } from "./IssueStateChangeByUserAttributes";
import { IssueStateChangePullRequest } from "./IssueStateChangePullRequest";
import { IssueStateChangeRegression } from "./IssueStateChangeRegression";
import { IssueStateChangeRelationships } from "./IssueStateChangeRelationships";
import { IssueStateChangeWatchCondition } from "./IssueStateChangeWatchCondition";
import { IssueTeam } from "./IssueTeam";
import { IssueTeamAttributes } from "./IssueTeamAttributes";
import { IssueTeamOwnersRelationship } from "./IssueTeamOwnersRelationship";
import { IssueTeamReference } from "./IssueTeamReference";
import { IssueTeamReferenceMeta } from "./IssueTeamReferenceMeta";
import { IssueUpdateAssigneeRequest } from "./IssueUpdateAssigneeRequest";
import { IssueUpdateAssigneeRequestData } from "./IssueUpdateAssigneeRequestData";
import { IssueUpdateStateRequest } from "./IssueUpdateStateRequest";
import { IssueUpdateStateRequestData } from "./IssueUpdateStateRequestData";
import { IssueUpdateStateRequestDataAttributes } from "./IssueUpdateStateRequestDataAttributes";
import { IssueUser } from "./IssueUser";
import { IssueUserAttributes } from "./IssueUserAttributes";
import { IssueUserReference } from "./IssueUserReference";
import { IssueWatch } from "./IssueWatch";
import { IssueWatchAction } from "./IssueWatchAction";
import { IssueWatchAttributes } from "./IssueWatchAttributes";
import { IssueWatchCondition } from "./IssueWatchCondition";
import { IssueWatchReference } from "./IssueWatchReference";
import { IssueWatchesRelationship } from "./IssueWatchesRelationship";
import { IssuesSearchRequest } from "./IssuesSearchRequest";
import { IssuesSearchRequestData } from "./IssuesSearchRequestData";
import { IssuesSearchRequestDataAttributes } from "./IssuesSearchRequestDataAttributes";
import { IssuesSearchResponse } from "./IssuesSearchResponse";
import { IssuesSearchResult } from "./IssuesSearchResult";
import { IssuesSearchResultAttributes } from "./IssuesSearchResultAttributes";
import { IssuesSearchResultIssueRelationship } from "./IssuesSearchResultIssueRelationship";
import { IssuesSearchResultRelationships } from "./IssuesSearchResultRelationships";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { NullableUserRelationship } from "./NullableUserRelationship";
import { NullableUserRelationshipData } from "./NullableUserRelationshipData";
import { ProjectRelationship } from "./ProjectRelationship";
import { ProjectRelationshipData } from "./ProjectRelationshipData";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    CasePriority: ["NOT_DEFINED", "P1", "P2", "P3", "P4", "P5"],
    CaseStatus: ["OPEN", "IN_PROGRESS", "CLOSED"],
    CaseStatusGroup: ["SG_OPEN", "SG_IN_PROGRESS", "SG_CLOSED"],
    ErrorTrackingIngestionSource: ["apm", "logs", "rum", "llmobs"],
    ErrorTrackingIngestionSummaryType: ["error_tracking_ingestion_summary"],
    ErrorTrackingSkipReasonManagedIn: ["rules", "rate_limits"],
    ErrorTrackingSkipReasonSeverity: ["needs_attention", "by_design"],
    ErrorTrackingSkipReasonType: ["error_tracking_skip_reason"],
    GetIssueIncludeQueryParameterItem: [
      "assignee",
      "bits_investigation",
      "case",
      "lifecycle",
      "pull_requests",
      "samples",
      "team_owners",
      "watches",
    ],
    IssueBitsInvestigationType: ["bits_investigation"],
    IssueCaseResourceType: ["case"],
    IssueImpactType: ["error_tracking_issue_impact"],
    IssueLanguage: [
      "BRIGHTSCRIPT",
      "C",
      "C_PLUS_PLUS",
      "C_SHARP",
      "CLOJURE",
      "DOT_NET",
      "ELIXIR",
      "ERLANG",
      "GO",
      "GROOVY",
      "HASKELL",
      "HCL",
      "JAVA",
      "JAVASCRIPT",
      "JVM",
      "KOTLIN",
      "OBJECTIVE_C",
      "PERL",
      "PHP",
      "PYTHON",
      "RUBY",
      "RUST",
      "SCALA",
      "SWIFT",
      "TERRAFORM",
      "TF",
      "TYPESCRIPT",
      "UNKNOWN",
    ],
    IssueLifecycleEventType: ["error_tracking_issue_state_change"],
    IssuePlatform: [
      "ANDROID",
      "BACKEND",
      "BROWSER",
      "ELECTRON",
      "FLUTTER",
      "IOS",
      "REACT_NATIVE",
      "ROKU",
      "UNKNOWN",
    ],
    IssuePullRequestReason: ["unknown", "fix", "trigger"],
    IssuePullRequestType: ["error_tracking_pull_request"],
    IssueSampleBias: [
      "latest",
      "git_metadata",
      "trace",
      "session_replay",
      "exception_replay",
    ],
    IssueSampleDataSource: [
      "APM",
      "LOGS",
      "RUM",
      "LLMOBS",
      "SYNTHETICS",
      "NONE",
    ],
    IssueSampleType: ["error_tracking_issue_sample"],
    IssueSnoozeRequestDataType: ["error_tracking_issue"],
    IssueState: ["OPEN", "ACKNOWLEDGED", "RESOLVED", "IGNORED", "EXCLUDED"],
    IssueStateChangeByAssignmentReason: ["ASSIGNMENT"],
    IssueStateChangeByAutoResolveNaiveReason: ["AUTO_RESOLVE_NAIVE"],
    IssueStateChangeByAutoResolveUndetectedRecommendationsReason: [
      "AUTO_RESOLVE_UNDETECTED_RECOMMENDATIONS",
    ],
    IssueStateChangeByAutoResolveVersionAwareReason: [
      "AUTO_RESOLVE_VERSION_AWARE",
    ],
    IssueStateChangeByBitsErrorTrackingReason: ["BITS_ERROR_TRACKING"],
    IssueStateChangeByCaseCreationReason: ["CASE_CREATION"],
    IssueStateChangeByCaseSyncReason: ["CASE_SYNC"],
    IssueStateChangeByIssueWatchReason: ["ISSUE_WATCH"],
    IssueStateChangeByPublicApiReason: ["PUBLIC_API"],
    IssueStateChangeByPullRequestLinkReason: ["PULL_REQUEST_LINK"],
    IssueStateChangeByRegressionNaiveReason: ["REGRESSION_NAIVE"],
    IssueStateChangeByRegressionVersionAwareReason: [
      "REGRESSION_VERSION_AWARE",
    ],
    IssueStateChangeByUnknownReason: ["UNKNOWN"],
    IssueStateChangeByUserReason: ["USER"],
    IssueStateChangePullRequestEvent: [
      "linked",
      "unlinked",
      "merged",
      "closed",
      "reopened",
    ],
    IssueStateChangeType: ["error_tracking_issue_state_change"],
    IssueStateChangeWatchConditionKind: [
      "OCCURRENCES",
      "CARDINALITY",
      "ELAPSED_TIME",
    ],
    IssueTeamOwnershipReason: ["manual", "codeowners", "attribute"],
    IssueTeamType: ["team"],
    IssueType: ["issue"],
    IssueUpdateAssigneeRequestDataType: ["assignee"],
    IssueUpdateStateRequestDataType: ["error_tracking_issue"],
    IssueUserType: ["user"],
    IssueWatchActionKind: ["CHANGE_ISSUE_STATE"],
    IssueWatchConditionKind: [
      "OCCURRENCES",
      "CARDINALITY",
      "ELAPSED_TIME",
      "ANY",
      "ALL",
    ],
    IssueWatchStatus: ["ACTIVE"],
    IssueWatchType: ["error_tracking_issue_watch"],
    IssuesSearchRequestDataAttributesOrderBy: [
      "TOTAL_COUNT",
      "FIRST_SEEN",
      "IMPACTED_SESSIONS",
      "PRIORITY",
      "IMPACTED_ACCOUNTS",
    ],
    IssuesSearchRequestDataAttributesPersona: [
      "ALL",
      "BROWSER",
      "MOBILE",
      "BACKEND",
      "AGENT",
    ],
    IssuesSearchRequestDataAttributesTrack: ["trace", "logs", "rum", "llmobs"],
    IssuesSearchRequestDataType: ["search_request"],
    IssuesSearchResultType: ["error_tracking_search_result"],
    ProjectResourceType: ["project"],
    SearchIssuesIncludeQueryParameterItem: [
      "issue",
      "issue.assignee",
      "issue.bits_investigation",
      "issue.case",
      "issue.impacted_sessions",
      "issue.impacted_users",
      "issue.pull_requests",
      "issue.team_owners",
      "issue.watches",
    ],
    UserResourceType: ["user"],
  },
  oneOfMap: {
    IssueIncluded: [
      "IssueCase",
      "IssueUser",
      "IssueTeam",
      "IssuePullRequest",
      "IssueWatch",
      "IssueSample",
      "IssueStateChange",
    ],
    IssueStateChangeAttributes: [
      "IssueStateChangeByUnknownAttributes",
      "IssueStateChangeByUserAttributes",
      "IssueStateChangeByPublicApiAttributes",
      "IssueStateChangeByBitsErrorTrackingAttributes",
      "IssueStateChangeByAssignmentAttributes",
      "IssueStateChangeByCaseCreationAttributes",
      "IssueStateChangeByCaseSyncAttributes",
      "IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes",
      "IssueStateChangeByAutoResolveNaiveAttributes",
      "IssueStateChangeByAutoResolveVersionAwareAttributes",
      "IssueStateChangeByRegressionNaiveAttributes",
      "IssueStateChangeByRegressionVersionAwareAttributes",
      "IssueStateChangeByIssueWatchAttributes",
      "IssueStateChangeByPullRequestLinkAttributes",
    ],
    IssuesSearchResultIncluded: [
      "Issue",
      "IssueCase",
      "IssueUser",
      "IssueTeam",
      "IssuePullRequest",
      "IssueWatch",
    ],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    ErrorTrackingIngestionSummary: ErrorTrackingIngestionSummary,
    ErrorTrackingIngestionSummaryAttributes:
      ErrorTrackingIngestionSummaryAttributes,
    ErrorTrackingIngestionSummaryResponse:
      ErrorTrackingIngestionSummaryResponse,
    ErrorTrackingIngestionTop: ErrorTrackingIngestionTop,
    ErrorTrackingIngestionTopValue: ErrorTrackingIngestionTopValue,
    ErrorTrackingSkipReason: ErrorTrackingSkipReason,
    ErrorTrackingSkipReasonAttributes: ErrorTrackingSkipReasonAttributes,
    ErrorTrackingSkipReasonExplanation: ErrorTrackingSkipReasonExplanation,
    ErrorTrackingSkipReasonLink: ErrorTrackingSkipReasonLink,
    ErrorTrackingSkipReasonsResponse: ErrorTrackingSkipReasonsResponse,
    ErrorTrackingSkippedErrors: ErrorTrackingSkippedErrors,
    ErrorTrackingTrackedErrors: ErrorTrackingTrackedErrors,
    Issue: Issue,
    IssueAddTeamOwnerRequest: IssueAddTeamOwnerRequest,
    IssueAddTeamOwnerRequestData: IssueAddTeamOwnerRequestData,
    IssueAssigneeRelationship: IssueAssigneeRelationship,
    IssueAttributes: IssueAttributes,
    IssueBitsInvestigationReference: IssueBitsInvestigationReference,
    IssueBitsInvestigationRelationship: IssueBitsInvestigationRelationship,
    IssueCase: IssueCase,
    IssueCaseAttributes: IssueCaseAttributes,
    IssueCaseInsight: IssueCaseInsight,
    IssueCaseJiraIssue: IssueCaseJiraIssue,
    IssueCaseJiraIssueResult: IssueCaseJiraIssueResult,
    IssueCaseLinearIssue: IssueCaseLinearIssue,
    IssueCaseLinearIssueResult: IssueCaseLinearIssueResult,
    IssueCaseReference: IssueCaseReference,
    IssueCaseRelationship: IssueCaseRelationship,
    IssueCaseRelationships: IssueCaseRelationships,
    IssueImpact: IssueImpact,
    IssueImpactAccount: IssueImpactAccount,
    IssueImpactAccounts: IssueImpactAccounts,
    IssueImpactAttributes: IssueImpactAttributes,
    IssueImpactEndpoint: IssueImpactEndpoint,
    IssueImpactEndpoints: IssueImpactEndpoints,
    IssueImpactErrorCounts: IssueImpactErrorCounts,
    IssueImpactResponse: IssueImpactResponse,
    IssueImpactSession: IssueImpactSession,
    IssueImpactSessions: IssueImpactSessions,
    IssueImpactUser: IssueImpactUser,
    IssueImpactUsers: IssueImpactUsers,
    IssueImpactView: IssueImpactView,
    IssueImpactViewCounts: IssueImpactViewCounts,
    IssueImpactViews: IssueImpactViews,
    IssueLifecycleEventReference: IssueLifecycleEventReference,
    IssueLifecycleRelationship: IssueLifecycleRelationship,
    IssuePullRequest: IssuePullRequest,
    IssuePullRequestAttributes: IssuePullRequestAttributes,
    IssuePullRequestReference: IssuePullRequestReference,
    IssuePullRequestsRelationship: IssuePullRequestsRelationship,
    IssueReference: IssueReference,
    IssueRegression: IssueRegression,
    IssueRelationships: IssueRelationships,
    IssueResponse: IssueResponse,
    IssueSample: IssueSample,
    IssueSampleAttributes: IssueSampleAttributes,
    IssueSampleCodeSnippet: IssueSampleCodeSnippet,
    IssueSampleErrorStack: IssueSampleErrorStack,
    IssueSampleFrameLink: IssueSampleFrameLink,
    IssueSampleGitFileLocation: IssueSampleGitFileLocation,
    IssueSampleReference: IssueSampleReference,
    IssueSampleStackFrame: IssueSampleStackFrame,
    IssueSamplesRelationship: IssueSamplesRelationship,
    IssueSnoozeRequest: IssueSnoozeRequest,
    IssueSnoozeRequestData: IssueSnoozeRequestData,
    IssueSnoozeRequestDataAttributes: IssueSnoozeRequestDataAttributes,
    IssueStateChange: IssueStateChange,
    IssueStateChangeAuthorRelationship: IssueStateChangeAuthorRelationship,
    IssueStateChangeByAssignmentAttributes:
      IssueStateChangeByAssignmentAttributes,
    IssueStateChangeByAutoResolveNaiveAttributes:
      IssueStateChangeByAutoResolveNaiveAttributes,
    IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes:
      IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes,
    IssueStateChangeByAutoResolveVersionAwareAttributes:
      IssueStateChangeByAutoResolveVersionAwareAttributes,
    IssueStateChangeByBitsErrorTrackingAttributes:
      IssueStateChangeByBitsErrorTrackingAttributes,
    IssueStateChangeByCaseCreationAttributes:
      IssueStateChangeByCaseCreationAttributes,
    IssueStateChangeByCaseSyncAttributes: IssueStateChangeByCaseSyncAttributes,
    IssueStateChangeByIssueWatchAttributes:
      IssueStateChangeByIssueWatchAttributes,
    IssueStateChangeByPublicApiAttributes:
      IssueStateChangeByPublicApiAttributes,
    IssueStateChangeByPullRequestLinkAttributes:
      IssueStateChangeByPullRequestLinkAttributes,
    IssueStateChangeByRegressionNaiveAttributes:
      IssueStateChangeByRegressionNaiveAttributes,
    IssueStateChangeByRegressionVersionAwareAttributes:
      IssueStateChangeByRegressionVersionAwareAttributes,
    IssueStateChangeByUnknownAttributes: IssueStateChangeByUnknownAttributes,
    IssueStateChangeByUserAttributes: IssueStateChangeByUserAttributes,
    IssueStateChangePullRequest: IssueStateChangePullRequest,
    IssueStateChangeRegression: IssueStateChangeRegression,
    IssueStateChangeRelationships: IssueStateChangeRelationships,
    IssueStateChangeWatchCondition: IssueStateChangeWatchCondition,
    IssueTeam: IssueTeam,
    IssueTeamAttributes: IssueTeamAttributes,
    IssueTeamOwnersRelationship: IssueTeamOwnersRelationship,
    IssueTeamReference: IssueTeamReference,
    IssueTeamReferenceMeta: IssueTeamReferenceMeta,
    IssueUpdateAssigneeRequest: IssueUpdateAssigneeRequest,
    IssueUpdateAssigneeRequestData: IssueUpdateAssigneeRequestData,
    IssueUpdateStateRequest: IssueUpdateStateRequest,
    IssueUpdateStateRequestData: IssueUpdateStateRequestData,
    IssueUpdateStateRequestDataAttributes:
      IssueUpdateStateRequestDataAttributes,
    IssueUser: IssueUser,
    IssueUserAttributes: IssueUserAttributes,
    IssueUserReference: IssueUserReference,
    IssueWatch: IssueWatch,
    IssueWatchAction: IssueWatchAction,
    IssueWatchAttributes: IssueWatchAttributes,
    IssueWatchCondition: IssueWatchCondition,
    IssueWatchReference: IssueWatchReference,
    IssueWatchesRelationship: IssueWatchesRelationship,
    IssuesSearchRequest: IssuesSearchRequest,
    IssuesSearchRequestData: IssuesSearchRequestData,
    IssuesSearchRequestDataAttributes: IssuesSearchRequestDataAttributes,
    IssuesSearchResponse: IssuesSearchResponse,
    IssuesSearchResult: IssuesSearchResult,
    IssuesSearchResultAttributes: IssuesSearchResultAttributes,
    IssuesSearchResultIssueRelationship: IssuesSearchResultIssueRelationship,
    IssuesSearchResultRelationships: IssuesSearchResultRelationships,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    NullableUserRelationship: NullableUserRelationship,
    NullableUserRelationshipData: NullableUserRelationshipData,
    ProjectRelationship: ProjectRelationship,
    ProjectRelationshipData: ProjectRelationshipData,
  },
};

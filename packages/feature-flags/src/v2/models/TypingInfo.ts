import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { Allocation } from "./Allocation";
import { AllocationDataRequest } from "./AllocationDataRequest";
import { AllocationDataResponse } from "./AllocationDataResponse";
import { AllocationExposureGuardrailTrigger } from "./AllocationExposureGuardrailTrigger";
import { AllocationExposureRolloutStep } from "./AllocationExposureRolloutStep";
import { AllocationExposureSchedule } from "./AllocationExposureSchedule";
import { AllocationExposureScheduleData } from "./AllocationExposureScheduleData";
import { AllocationExposureScheduleResponse } from "./AllocationExposureScheduleResponse";
import { AllocationResponse } from "./AllocationResponse";
import { ApproveFlagSuggestionAttributes } from "./ApproveFlagSuggestionAttributes";
import { ApproveFlagSuggestionData } from "./ApproveFlagSuggestionData";
import { ApproveFlagSuggestionRequest } from "./ApproveFlagSuggestionRequest";
import { Condition } from "./Condition";
import { ConditionRequest } from "./ConditionRequest";
import { CreateAllocationsRequest } from "./CreateAllocationsRequest";
import { CreateEnvironmentAttributes } from "./CreateEnvironmentAttributes";
import { CreateEnvironmentData } from "./CreateEnvironmentData";
import { CreateEnvironmentRequest } from "./CreateEnvironmentRequest";
import { CreateFeatureFlagAttributes } from "./CreateFeatureFlagAttributes";
import { CreateFeatureFlagData } from "./CreateFeatureFlagData";
import { CreateFeatureFlagRequest } from "./CreateFeatureFlagRequest";
import { CreateFlagSuggestionAttributes } from "./CreateFlagSuggestionAttributes";
import { CreateFlagSuggestionData } from "./CreateFlagSuggestionData";
import { CreateFlagSuggestionRequest } from "./CreateFlagSuggestionRequest";
import { CreateSavedFilterAttributes } from "./CreateSavedFilterAttributes";
import { CreateSavedFilterData } from "./CreateSavedFilterData";
import { CreateSavedFilterRequest } from "./CreateSavedFilterRequest";
import { CreateVariant } from "./CreateVariant";
import { CreateVariantData } from "./CreateVariantData";
import { CreateVariantRequest } from "./CreateVariantRequest";
import { Environment } from "./Environment";
import { EnvironmentAttributes } from "./EnvironmentAttributes";
import { EnvironmentResponse } from "./EnvironmentResponse";
import { EnvironmentsPaginationMeta } from "./EnvironmentsPaginationMeta";
import { EnvironmentsPaginationMetaPage } from "./EnvironmentsPaginationMetaPage";
import { ExposureRolloutStepRequest } from "./ExposureRolloutStepRequest";
import { ExposureScheduleRequest } from "./ExposureScheduleRequest";
import { FeatureFlag } from "./FeatureFlag";
import { FeatureFlagAPIErrorResponse } from "./FeatureFlagAPIErrorResponse";
import { FeatureFlagApprovalRequired } from "./FeatureFlagApprovalRequired";
import { FeatureFlagApprovalRequiredAttributes } from "./FeatureFlagApprovalRequiredAttributes";
import { FeatureFlagApprovalRequiredResponse } from "./FeatureFlagApprovalRequiredResponse";
import { FeatureFlagAttributes } from "./FeatureFlagAttributes";
import { FeatureFlagChangeEvent } from "./FeatureFlagChangeEvent";
import { FeatureFlagChangeEventAttributes } from "./FeatureFlagChangeEventAttributes";
import { FeatureFlagChangeEventEnvironment } from "./FeatureFlagChangeEventEnvironment";
import { FeatureFlagChangeEventFlag } from "./FeatureFlagChangeEventFlag";
import { FeatureFlagChangeEventSuggestionReview } from "./FeatureFlagChangeEventSuggestionReview";
import { FeatureFlagEnvironment } from "./FeatureFlagEnvironment";
import { FeatureFlagEnvironmentListItem } from "./FeatureFlagEnvironmentListItem";
import { FeatureFlagHistoryPaginationMeta } from "./FeatureFlagHistoryPaginationMeta";
import { FeatureFlagHistoryPaginationMetaPage } from "./FeatureFlagHistoryPaginationMetaPage";
import { FeatureFlagJSONAPIErrorResponse } from "./FeatureFlagJSONAPIErrorResponse";
import { FeatureFlagListItem } from "./FeatureFlagListItem";
import { FeatureFlagListItemAttributes } from "./FeatureFlagListItemAttributes";
import { FeatureFlagResponse } from "./FeatureFlagResponse";
import { FeatureFlagStalenessCodeReference } from "./FeatureFlagStalenessCodeReference";
import { FeatureFlagStalenessDetails } from "./FeatureFlagStalenessDetails";
import { FeatureFlagStalenessRecommendedAction } from "./FeatureFlagStalenessRecommendedAction";
import { FeatureFlagSuggestion } from "./FeatureFlagSuggestion";
import { FeatureFlagSuggestionAttributes } from "./FeatureFlagSuggestionAttributes";
import { FeatureFlagSuggestionExperimentAction } from "./FeatureFlagSuggestionExperimentAction";
import { FeatureFlagSuggestionMetadata } from "./FeatureFlagSuggestionMetadata";
import { FeatureFlagSuggestionMetadataRequest } from "./FeatureFlagSuggestionMetadataRequest";
import { FeatureFlagSuggestionResponse } from "./FeatureFlagSuggestionResponse";
import { FeatureFlagsPaginationLinks } from "./FeatureFlagsPaginationLinks";
import { FeatureFlagsPaginationMeta } from "./FeatureFlagsPaginationMeta";
import { FeatureFlagsPaginationMetaPage } from "./FeatureFlagsPaginationMetaPage";
import { GuardrailMetric } from "./GuardrailMetric";
import { GuardrailMetricRequest } from "./GuardrailMetricRequest";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { ListAllocationsResponse } from "./ListAllocationsResponse";
import { ListEnvironmentsResponse } from "./ListEnvironmentsResponse";
import { ListFeatureFlagHistoryResponse } from "./ListFeatureFlagHistoryResponse";
import { ListFeatureFlagsResponse } from "./ListFeatureFlagsResponse";
import { OverwriteAllocationsRequest } from "./OverwriteAllocationsRequest";
import { PatchSavedFilterAttributes } from "./PatchSavedFilterAttributes";
import { PatchSavedFilterData } from "./PatchSavedFilterData";
import { PatchSavedFilterRequest } from "./PatchSavedFilterRequest";
import { RejectFlagSuggestionAttributes } from "./RejectFlagSuggestionAttributes";
import { RejectFlagSuggestionData } from "./RejectFlagSuggestionData";
import { RejectFlagSuggestionRequest } from "./RejectFlagSuggestionRequest";
import { RolloutOptions } from "./RolloutOptions";
import { RolloutOptionsRequest } from "./RolloutOptionsRequest";
import { SavedFilterAPIErrorResponse } from "./SavedFilterAPIErrorResponse";
import { SavedFilterApprovalConflictAttributes } from "./SavedFilterApprovalConflictAttributes";
import { SavedFilterApprovalConflictData } from "./SavedFilterApprovalConflictData";
import { SavedFilterApprovalConflictResponse } from "./SavedFilterApprovalConflictResponse";
import { SavedFilterAttributes } from "./SavedFilterAttributes";
import { SavedFilterCondition } from "./SavedFilterCondition";
import { SavedFilterConditionRequest } from "./SavedFilterConditionRequest";
import { SavedFilterData } from "./SavedFilterData";
import { SavedFilterEnvironmentReference } from "./SavedFilterEnvironmentReference";
import { SavedFilterFlagReference } from "./SavedFilterFlagReference";
import { SavedFilterJSONAPIErrorResponse } from "./SavedFilterJSONAPIErrorResponse";
import { SavedFilterPermissionDeniedAttributes } from "./SavedFilterPermissionDeniedAttributes";
import { SavedFilterPermissionDeniedData } from "./SavedFilterPermissionDeniedData";
import { SavedFilterPermissionDeniedResponse } from "./SavedFilterPermissionDeniedResponse";
import { SavedFilterResponse } from "./SavedFilterResponse";
import { SavedFilterSummaryAttributes } from "./SavedFilterSummaryAttributes";
import { SavedFilterSummaryData } from "./SavedFilterSummaryData";
import { SavedFilterTargetingRule } from "./SavedFilterTargetingRule";
import { SavedFilterTargetingRuleRequest } from "./SavedFilterTargetingRuleRequest";
import { SavedFiltersListMeta } from "./SavedFiltersListMeta";
import { SavedFiltersListResponse } from "./SavedFiltersListResponse";
import { TargetingRule } from "./TargetingRule";
import { TargetingRuleRequest } from "./TargetingRuleRequest";
import { UpdateEnvironmentAttributes } from "./UpdateEnvironmentAttributes";
import { UpdateEnvironmentData } from "./UpdateEnvironmentData";
import { UpdateEnvironmentRequest } from "./UpdateEnvironmentRequest";
import { UpdateFeatureFlagApprovalsAttributes } from "./UpdateFeatureFlagApprovalsAttributes";
import { UpdateFeatureFlagApprovalsData } from "./UpdateFeatureFlagApprovalsData";
import { UpdateFeatureFlagApprovalsRequest } from "./UpdateFeatureFlagApprovalsRequest";
import { UpdateFeatureFlagAttributes } from "./UpdateFeatureFlagAttributes";
import { UpdateFeatureFlagData } from "./UpdateFeatureFlagData";
import { UpdateFeatureFlagRequest } from "./UpdateFeatureFlagRequest";
import { UpdateVariantAttributes } from "./UpdateVariantAttributes";
import { UpdateVariantData } from "./UpdateVariantData";
import { UpdateVariantRequest } from "./UpdateVariantRequest";
import { UpsertAllocationRequest } from "./UpsertAllocationRequest";
import { Variant } from "./Variant";
import { VariantResponse } from "./VariantResponse";
import { VariantResponseAttributes } from "./VariantResponseAttributes";
import { VariantResponseData } from "./VariantResponseData";
import { VariantWeight } from "./VariantWeight";
import { VariantWeightRequest } from "./VariantWeightRequest";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    AllocationDataType: ["allocations"],
    AllocationExposureScheduleDataType: ["allocation_exposure_schedules"],
    AllocationType: ["FEATURE_GATE", "CANARY"],
    ConditionOperator: [
      "LT",
      "LTE",
      "GT",
      "GTE",
      "MATCHES",
      "NOT_MATCHES",
      "ONE_OF",
      "NOT_ONE_OF",
      "IS_NULL",
      "EQUALS",
    ],
    CreateEnvironmentDataType: ["environments"],
    CreateFeatureFlagDataType: ["feature-flags"],
    CreateFeatureFlagStalenessStatus: ["ACTIVE", "PERMANENT"],
    EnvironmentSubjectAuthorizationState: ["disabled", "enabled"],
    FeatureFlagApprovalRequiredDataType: ["approval-required"],
    FeatureFlagApprovalsDataType: ["feature-flag-approvals"],
    FeatureFlagBucketingMode: ["DATADOG", "EPPO"],
    FeatureFlagChangeEventAction: [
      "created",
      "updated",
      "deleted",
      "archived",
      "unarchived",
      "scheduled",
      "started",
      "paused",
      "unpaused",
      "stopped",
    ],
    FeatureFlagChangeEventCreationSource: ["UI", "MCP", "TF"],
    FeatureFlagChangeEventProperty: [
      "FLAG",
      "FLAG_NAME",
      "FLAG_DESCRIPTION",
      "JSON_SCHEMA",
      "DISTRIBUTION_CHANNEL",
      "REQUIRE_APPROVAL",
      "VARIANT",
      "VARIANT_NAME",
      "VARIANT_VALUE",
      "ALLOCATIONS",
      "ROLLOUT",
      "ENVIRONMENT_STATUS",
      "DEFAULT_VARIANT",
      "OVERRIDE_VARIANT",
      "STALENESS_STATUS",
      "SAVED_FILTER",
    ],
    FeatureFlagChangeEventSuggestionLifecycleStatus: [
      "pending",
      "approved",
      "applied",
      "rejected",
      "discarded",
    ],
    FeatureFlagChangeEventSuggestionStatus: ["pending", "approved", "rejected"],
    FeatureFlagChangeEventType: ["change-events"],
    FeatureFlagCreationSource: ["UI", "MCP", "TF"],
    FeatureFlagDistributionChannel: ["ALL", "CLIENT", "SERVER"],
    FeatureFlagProductionStatus: ["ENABLED", "DISABLED", "OVERRIDDEN"],
    FeatureFlagStalenessStatus: ["ACTIVE", "STALE", "PERMANENT"],
    FeatureFlagStalenessStatusOverride: ["STALE", "PERMANENT"],
    FeatureFlagStatus: ["ENABLED", "DISABLED"],
    FeatureFlagSuggestionAttributesCurrentStatus: [
      "pending",
      "approved",
      "rejected",
    ],
    FeatureFlagSuggestionAttributesLifecycleStatus: [
      "pending",
      "approved",
      "applied",
      "rejected",
      "discarded",
    ],
    FeatureFlagSuggestionDataType: ["flag-suggestions"],
    GuardrailTriggerAction: ["PAUSE", "ABORT"],
    ReviewFlagSuggestionDataType: ["flag-suggestion-events"],
    RolloutStrategy: ["UNIFORM_INTERVALS", "NO_ROLLOUT"],
    SavedFilterApprovalConflictType: ["update-approval-conflict"],
    SavedFilterConditionOperator: [
      "LT",
      "LTE",
      "GT",
      "GTE",
      "MATCHES",
      "NOT_MATCHES",
      "ONE_OF",
      "NOT_ONE_OF",
      "IS_NULL",
      "EQUALS",
      "SEMVER_EQ",
      "SEMVER_NEQ",
      "SEMVER_LT",
      "SEMVER_LTE",
      "SEMVER_GT",
      "SEMVER_GTE",
    ],
    SavedFilterCreationType: ["RULES", "LIST"],
    SavedFilterDataType: ["saved-filters"],
    SavedFilterPermissionDeniedType: ["update-grace-denied"],
    UpdateEnvironmentDataType: ["environments"],
    UpdateFeatureFlagDataType: ["feature-flags"],
    UpdateFeatureFlagStalenessStatus: ["ACTIVE", "PERMANENT"],
    ValueType: ["BOOLEAN", "INTEGER", "NUMERIC", "STRING", "JSON"],
    VariantDataType: ["variants"],
  },
  oneOfMap: {
    FeatureFlagForbiddenResponse: [
      "FeatureFlagAPIErrorResponse",
      "FeatureFlagJSONAPIErrorResponse",
    ],
    PatchSavedFilterConflictResponse: [
      "SavedFilterJSONAPIErrorResponse",
      "SavedFilterApprovalConflictResponse",
    ],
    PatchSavedFilterForbiddenResponse: [
      "SavedFilterAPIErrorResponse",
      "SavedFilterJSONAPIErrorResponse",
      "SavedFilterPermissionDeniedResponse",
    ],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    Allocation: Allocation,
    AllocationDataRequest: AllocationDataRequest,
    AllocationDataResponse: AllocationDataResponse,
    AllocationExposureGuardrailTrigger: AllocationExposureGuardrailTrigger,
    AllocationExposureRolloutStep: AllocationExposureRolloutStep,
    AllocationExposureSchedule: AllocationExposureSchedule,
    AllocationExposureScheduleData: AllocationExposureScheduleData,
    AllocationExposureScheduleResponse: AllocationExposureScheduleResponse,
    AllocationResponse: AllocationResponse,
    ApproveFlagSuggestionAttributes: ApproveFlagSuggestionAttributes,
    ApproveFlagSuggestionData: ApproveFlagSuggestionData,
    ApproveFlagSuggestionRequest: ApproveFlagSuggestionRequest,
    Condition: Condition,
    ConditionRequest: ConditionRequest,
    CreateAllocationsRequest: CreateAllocationsRequest,
    CreateEnvironmentAttributes: CreateEnvironmentAttributes,
    CreateEnvironmentData: CreateEnvironmentData,
    CreateEnvironmentRequest: CreateEnvironmentRequest,
    CreateFeatureFlagAttributes: CreateFeatureFlagAttributes,
    CreateFeatureFlagData: CreateFeatureFlagData,
    CreateFeatureFlagRequest: CreateFeatureFlagRequest,
    CreateFlagSuggestionAttributes: CreateFlagSuggestionAttributes,
    CreateFlagSuggestionData: CreateFlagSuggestionData,
    CreateFlagSuggestionRequest: CreateFlagSuggestionRequest,
    CreateSavedFilterAttributes: CreateSavedFilterAttributes,
    CreateSavedFilterData: CreateSavedFilterData,
    CreateSavedFilterRequest: CreateSavedFilterRequest,
    CreateVariant: CreateVariant,
    CreateVariantData: CreateVariantData,
    CreateVariantRequest: CreateVariantRequest,
    Environment: Environment,
    EnvironmentAttributes: EnvironmentAttributes,
    EnvironmentResponse: EnvironmentResponse,
    EnvironmentsPaginationMeta: EnvironmentsPaginationMeta,
    EnvironmentsPaginationMetaPage: EnvironmentsPaginationMetaPage,
    ExposureRolloutStepRequest: ExposureRolloutStepRequest,
    ExposureScheduleRequest: ExposureScheduleRequest,
    FeatureFlag: FeatureFlag,
    FeatureFlagAPIErrorResponse: FeatureFlagAPIErrorResponse,
    FeatureFlagApprovalRequired: FeatureFlagApprovalRequired,
    FeatureFlagApprovalRequiredAttributes:
      FeatureFlagApprovalRequiredAttributes,
    FeatureFlagApprovalRequiredResponse: FeatureFlagApprovalRequiredResponse,
    FeatureFlagAttributes: FeatureFlagAttributes,
    FeatureFlagChangeEvent: FeatureFlagChangeEvent,
    FeatureFlagChangeEventAttributes: FeatureFlagChangeEventAttributes,
    FeatureFlagChangeEventEnvironment: FeatureFlagChangeEventEnvironment,
    FeatureFlagChangeEventFlag: FeatureFlagChangeEventFlag,
    FeatureFlagChangeEventSuggestionReview:
      FeatureFlagChangeEventSuggestionReview,
    FeatureFlagEnvironment: FeatureFlagEnvironment,
    FeatureFlagEnvironmentListItem: FeatureFlagEnvironmentListItem,
    FeatureFlagHistoryPaginationMeta: FeatureFlagHistoryPaginationMeta,
    FeatureFlagHistoryPaginationMetaPage: FeatureFlagHistoryPaginationMetaPage,
    FeatureFlagJSONAPIErrorResponse: FeatureFlagJSONAPIErrorResponse,
    FeatureFlagListItem: FeatureFlagListItem,
    FeatureFlagListItemAttributes: FeatureFlagListItemAttributes,
    FeatureFlagResponse: FeatureFlagResponse,
    FeatureFlagStalenessCodeReference: FeatureFlagStalenessCodeReference,
    FeatureFlagStalenessDetails: FeatureFlagStalenessDetails,
    FeatureFlagStalenessRecommendedAction:
      FeatureFlagStalenessRecommendedAction,
    FeatureFlagSuggestion: FeatureFlagSuggestion,
    FeatureFlagSuggestionAttributes: FeatureFlagSuggestionAttributes,
    FeatureFlagSuggestionExperimentAction:
      FeatureFlagSuggestionExperimentAction,
    FeatureFlagSuggestionMetadata: FeatureFlagSuggestionMetadata,
    FeatureFlagSuggestionMetadataRequest: FeatureFlagSuggestionMetadataRequest,
    FeatureFlagSuggestionResponse: FeatureFlagSuggestionResponse,
    FeatureFlagsPaginationLinks: FeatureFlagsPaginationLinks,
    FeatureFlagsPaginationMeta: FeatureFlagsPaginationMeta,
    FeatureFlagsPaginationMetaPage: FeatureFlagsPaginationMetaPage,
    GuardrailMetric: GuardrailMetric,
    GuardrailMetricRequest: GuardrailMetricRequest,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    ListAllocationsResponse: ListAllocationsResponse,
    ListEnvironmentsResponse: ListEnvironmentsResponse,
    ListFeatureFlagHistoryResponse: ListFeatureFlagHistoryResponse,
    ListFeatureFlagsResponse: ListFeatureFlagsResponse,
    OverwriteAllocationsRequest: OverwriteAllocationsRequest,
    PatchSavedFilterAttributes: PatchSavedFilterAttributes,
    PatchSavedFilterData: PatchSavedFilterData,
    PatchSavedFilterRequest: PatchSavedFilterRequest,
    RejectFlagSuggestionAttributes: RejectFlagSuggestionAttributes,
    RejectFlagSuggestionData: RejectFlagSuggestionData,
    RejectFlagSuggestionRequest: RejectFlagSuggestionRequest,
    RolloutOptions: RolloutOptions,
    RolloutOptionsRequest: RolloutOptionsRequest,
    SavedFilterAPIErrorResponse: SavedFilterAPIErrorResponse,
    SavedFilterApprovalConflictAttributes:
      SavedFilterApprovalConflictAttributes,
    SavedFilterApprovalConflictData: SavedFilterApprovalConflictData,
    SavedFilterApprovalConflictResponse: SavedFilterApprovalConflictResponse,
    SavedFilterAttributes: SavedFilterAttributes,
    SavedFilterCondition: SavedFilterCondition,
    SavedFilterConditionRequest: SavedFilterConditionRequest,
    SavedFilterData: SavedFilterData,
    SavedFilterEnvironmentReference: SavedFilterEnvironmentReference,
    SavedFilterFlagReference: SavedFilterFlagReference,
    SavedFilterJSONAPIErrorResponse: SavedFilterJSONAPIErrorResponse,
    SavedFilterPermissionDeniedAttributes:
      SavedFilterPermissionDeniedAttributes,
    SavedFilterPermissionDeniedData: SavedFilterPermissionDeniedData,
    SavedFilterPermissionDeniedResponse: SavedFilterPermissionDeniedResponse,
    SavedFilterResponse: SavedFilterResponse,
    SavedFilterSummaryAttributes: SavedFilterSummaryAttributes,
    SavedFilterSummaryData: SavedFilterSummaryData,
    SavedFilterTargetingRule: SavedFilterTargetingRule,
    SavedFilterTargetingRuleRequest: SavedFilterTargetingRuleRequest,
    SavedFiltersListMeta: SavedFiltersListMeta,
    SavedFiltersListResponse: SavedFiltersListResponse,
    TargetingRule: TargetingRule,
    TargetingRuleRequest: TargetingRuleRequest,
    UpdateEnvironmentAttributes: UpdateEnvironmentAttributes,
    UpdateEnvironmentData: UpdateEnvironmentData,
    UpdateEnvironmentRequest: UpdateEnvironmentRequest,
    UpdateFeatureFlagApprovalsAttributes: UpdateFeatureFlagApprovalsAttributes,
    UpdateFeatureFlagApprovalsData: UpdateFeatureFlagApprovalsData,
    UpdateFeatureFlagApprovalsRequest: UpdateFeatureFlagApprovalsRequest,
    UpdateFeatureFlagAttributes: UpdateFeatureFlagAttributes,
    UpdateFeatureFlagData: UpdateFeatureFlagData,
    UpdateFeatureFlagRequest: UpdateFeatureFlagRequest,
    UpdateVariantAttributes: UpdateVariantAttributes,
    UpdateVariantData: UpdateVariantData,
    UpdateVariantRequest: UpdateVariantRequest,
    UpsertAllocationRequest: UpsertAllocationRequest,
    Variant: Variant,
    VariantResponse: VariantResponse,
    VariantResponseAttributes: VariantResponseAttributes,
    VariantResponseData: VariantResponseData,
    VariantWeight: VariantWeight,
    VariantWeightRequest: VariantWeightRequest,
  },
};

import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { DowntimeCreateRequest } from "./DowntimeCreateRequest";
import { DowntimeCreateRequestAttributes } from "./DowntimeCreateRequestAttributes";
import { DowntimeCreateRequestData } from "./DowntimeCreateRequestData";
import { DowntimeMeta } from "./DowntimeMeta";
import { DowntimeMetaPage } from "./DowntimeMetaPage";
import { DowntimeMonitorIdentifierId } from "./DowntimeMonitorIdentifierId";
import { DowntimeMonitorIdentifierTags } from "./DowntimeMonitorIdentifierTags";
import { DowntimeMonitorIncludedAttributes } from "./DowntimeMonitorIncludedAttributes";
import { DowntimeMonitorIncludedItem } from "./DowntimeMonitorIncludedItem";
import { DowntimeRelationships } from "./DowntimeRelationships";
import { DowntimeRelationshipsCreatedBy } from "./DowntimeRelationshipsCreatedBy";
import { DowntimeRelationshipsCreatedByData } from "./DowntimeRelationshipsCreatedByData";
import { DowntimeRelationshipsMonitor } from "./DowntimeRelationshipsMonitor";
import { DowntimeRelationshipsMonitorData } from "./DowntimeRelationshipsMonitorData";
import { DowntimeResponse } from "./DowntimeResponse";
import { DowntimeResponseAttributes } from "./DowntimeResponseAttributes";
import { DowntimeResponseData } from "./DowntimeResponseData";
import { DowntimeRunAsItem } from "./DowntimeRunAsItem";
import { DowntimeScheduleCurrentDowntimeResponse } from "./DowntimeScheduleCurrentDowntimeResponse";
import { DowntimeScheduleOneTimeCreateUpdateRequest } from "./DowntimeScheduleOneTimeCreateUpdateRequest";
import { DowntimeScheduleOneTimeResponse } from "./DowntimeScheduleOneTimeResponse";
import { DowntimeScheduleRecurrenceCreateUpdateRequest } from "./DowntimeScheduleRecurrenceCreateUpdateRequest";
import { DowntimeScheduleRecurrenceResponse } from "./DowntimeScheduleRecurrenceResponse";
import { DowntimeScheduleRecurrencesCreateRequest } from "./DowntimeScheduleRecurrencesCreateRequest";
import { DowntimeScheduleRecurrencesResponse } from "./DowntimeScheduleRecurrencesResponse";
import { DowntimeScheduleRecurrencesUpdateRequest } from "./DowntimeScheduleRecurrencesUpdateRequest";
import { DowntimeUpdateRequest } from "./DowntimeUpdateRequest";
import { DowntimeUpdateRequestAttributes } from "./DowntimeUpdateRequestAttributes";
import { DowntimeUpdateRequestData } from "./DowntimeUpdateRequestData";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { ListDowntimesResponse } from "./ListDowntimesResponse";
import { MonitorConfigPolicyAttributeCreateRequest } from "./MonitorConfigPolicyAttributeCreateRequest";
import { MonitorConfigPolicyAttributeEditRequest } from "./MonitorConfigPolicyAttributeEditRequest";
import { MonitorConfigPolicyAttributeResponse } from "./MonitorConfigPolicyAttributeResponse";
import { MonitorConfigPolicyCreateData } from "./MonitorConfigPolicyCreateData";
import { MonitorConfigPolicyCreateRequest } from "./MonitorConfigPolicyCreateRequest";
import { MonitorConfigPolicyDowntimePolicy } from "./MonitorConfigPolicyDowntimePolicy";
import { MonitorConfigPolicyDowntimePolicyCreateRequest } from "./MonitorConfigPolicyDowntimePolicyCreateRequest";
import { MonitorConfigPolicyEditData } from "./MonitorConfigPolicyEditData";
import { MonitorConfigPolicyEditRequest } from "./MonitorConfigPolicyEditRequest";
import { MonitorConfigPolicyListResponse } from "./MonitorConfigPolicyListResponse";
import { MonitorConfigPolicyResponse } from "./MonitorConfigPolicyResponse";
import { MonitorConfigPolicyResponseData } from "./MonitorConfigPolicyResponseData";
import { MonitorConfigPolicyTagPolicy } from "./MonitorConfigPolicyTagPolicy";
import { MonitorConfigPolicyTagPolicyCreateRequest } from "./MonitorConfigPolicyTagPolicyCreateRequest";
import { MonitorDowntimeMatchResponse } from "./MonitorDowntimeMatchResponse";
import { MonitorDowntimeMatchResponseAttributes } from "./MonitorDowntimeMatchResponseAttributes";
import { MonitorDowntimeMatchResponseData } from "./MonitorDowntimeMatchResponseData";
import { MonitorNotificationRuleAttributes } from "./MonitorNotificationRuleAttributes";
import { MonitorNotificationRuleBundleConfig } from "./MonitorNotificationRuleBundleConfig";
import { MonitorNotificationRuleCondition } from "./MonitorNotificationRuleCondition";
import { MonitorNotificationRuleConditionalRecipients } from "./MonitorNotificationRuleConditionalRecipients";
import { MonitorNotificationRuleCreateRequest } from "./MonitorNotificationRuleCreateRequest";
import { MonitorNotificationRuleCreateRequestData } from "./MonitorNotificationRuleCreateRequestData";
import { MonitorNotificationRuleData } from "./MonitorNotificationRuleData";
import { MonitorNotificationRuleFilterScope } from "./MonitorNotificationRuleFilterScope";
import { MonitorNotificationRuleFilterTags } from "./MonitorNotificationRuleFilterTags";
import { MonitorNotificationRuleListResponse } from "./MonitorNotificationRuleListResponse";
import { MonitorNotificationRuleOptions } from "./MonitorNotificationRuleOptions";
import { MonitorNotificationRuleRelationships } from "./MonitorNotificationRuleRelationships";
import { MonitorNotificationRuleRelationshipsCreatedBy } from "./MonitorNotificationRuleRelationshipsCreatedBy";
import { MonitorNotificationRuleRelationshipsCreatedByData } from "./MonitorNotificationRuleRelationshipsCreatedByData";
import { MonitorNotificationRuleResponse } from "./MonitorNotificationRuleResponse";
import { MonitorNotificationRuleResponseAttributes } from "./MonitorNotificationRuleResponseAttributes";
import { MonitorNotificationRuleUpdateRequest } from "./MonitorNotificationRuleUpdateRequest";
import { MonitorNotificationRuleUpdateRequestData } from "./MonitorNotificationRuleUpdateRequestData";
import { MonitorUserTemplate } from "./MonitorUserTemplate";
import { MonitorUserTemplateCreateData } from "./MonitorUserTemplateCreateData";
import { MonitorUserTemplateCreateRequest } from "./MonitorUserTemplateCreateRequest";
import { MonitorUserTemplateCreateResponse } from "./MonitorUserTemplateCreateResponse";
import { MonitorUserTemplateListResponse } from "./MonitorUserTemplateListResponse";
import { MonitorUserTemplateRequestAttributes } from "./MonitorUserTemplateRequestAttributes";
import { MonitorUserTemplateResponse } from "./MonitorUserTemplateResponse";
import { MonitorUserTemplateResponseAttributes } from "./MonitorUserTemplateResponseAttributes";
import { MonitorUserTemplateResponseData } from "./MonitorUserTemplateResponseData";
import { MonitorUserTemplateResponseDataWithVersions } from "./MonitorUserTemplateResponseDataWithVersions";
import { MonitorUserTemplateTemplateVariablesItems } from "./MonitorUserTemplateTemplateVariablesItems";
import { MonitorUserTemplateUpdateData } from "./MonitorUserTemplateUpdateData";
import { MonitorUserTemplateUpdateRequest } from "./MonitorUserTemplateUpdateRequest";
import { RelationshipToOrganization } from "./RelationshipToOrganization";
import { RelationshipToOrganizationData } from "./RelationshipToOrganizationData";
import { RelationshipToOrganizations } from "./RelationshipToOrganizations";
import { RelationshipToRoleData } from "./RelationshipToRoleData";
import { RelationshipToRoles } from "./RelationshipToRoles";
import { RelationshipToUserData } from "./RelationshipToUserData";
import { RelationshipToUsers } from "./RelationshipToUsers";
import { SimpleMonitorUserTemplate } from "./SimpleMonitorUserTemplate";
import { User } from "./User";
import { UserAttributes } from "./UserAttributes";
import { UserResponseRelationships } from "./UserResponseRelationships";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    DowntimeIncludedMonitorType: ["monitors"],
    DowntimeNotifyEndStateActions: ["canceled", "expired"],
    DowntimeNotifyEndStateTypes: ["alert", "no data", "warn"],
    DowntimeResourceType: ["downtime"],
    DowntimeStatus: ["active", "canceled", "ended", "scheduled"],
    MonitorConfigPolicyResourceType: ["monitor-config-policy"],
    MonitorConfigPolicyType: ["tag", "downtime"],
    MonitorDowntimeMatchResourceType: ["downtime_match"],
    MonitorNotificationRuleResourceType: ["monitor-notification-rule"],
    MonitorUserTemplateResourceType: ["monitor-user-template"],
    OrganizationsType: ["orgs"],
    RolesType: ["roles"],
    UsersType: ["users"],
  },
  oneOfMap: {
    DowntimeMonitorIdentifier: [
      "DowntimeMonitorIdentifierId",
      "DowntimeMonitorIdentifierTags",
    ],
    DowntimeResponseIncludedItem: ["User", "DowntimeMonitorIncludedItem"],
    DowntimeScheduleCreateRequest: [
      "DowntimeScheduleRecurrencesCreateRequest",
      "DowntimeScheduleOneTimeCreateUpdateRequest",
    ],
    DowntimeScheduleResponse: [
      "DowntimeScheduleRecurrencesResponse",
      "DowntimeScheduleOneTimeResponse",
    ],
    DowntimeScheduleUpdateRequest: [
      "DowntimeScheduleRecurrencesUpdateRequest",
      "DowntimeScheduleOneTimeCreateUpdateRequest",
    ],
    MonitorConfigPolicyPolicy: [
      "MonitorConfigPolicyTagPolicy",
      "MonitorConfigPolicyDowntimePolicy",
    ],
    MonitorConfigPolicyPolicyCreateRequest: [
      "MonitorConfigPolicyTagPolicyCreateRequest",
      "MonitorConfigPolicyDowntimePolicyCreateRequest",
    ],
    MonitorNotificationRuleFilter: [
      "MonitorNotificationRuleFilterTags",
      "MonitorNotificationRuleFilterScope",
    ],
    MonitorNotificationRuleResponseIncludedItem: ["User"],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    DowntimeCreateRequest: DowntimeCreateRequest,
    DowntimeCreateRequestAttributes: DowntimeCreateRequestAttributes,
    DowntimeCreateRequestData: DowntimeCreateRequestData,
    DowntimeMeta: DowntimeMeta,
    DowntimeMetaPage: DowntimeMetaPage,
    DowntimeMonitorIdentifierId: DowntimeMonitorIdentifierId,
    DowntimeMonitorIdentifierTags: DowntimeMonitorIdentifierTags,
    DowntimeMonitorIncludedAttributes: DowntimeMonitorIncludedAttributes,
    DowntimeMonitorIncludedItem: DowntimeMonitorIncludedItem,
    DowntimeRelationships: DowntimeRelationships,
    DowntimeRelationshipsCreatedBy: DowntimeRelationshipsCreatedBy,
    DowntimeRelationshipsCreatedByData: DowntimeRelationshipsCreatedByData,
    DowntimeRelationshipsMonitor: DowntimeRelationshipsMonitor,
    DowntimeRelationshipsMonitorData: DowntimeRelationshipsMonitorData,
    DowntimeResponse: DowntimeResponse,
    DowntimeResponseAttributes: DowntimeResponseAttributes,
    DowntimeResponseData: DowntimeResponseData,
    DowntimeRunAsItem: DowntimeRunAsItem,
    DowntimeScheduleCurrentDowntimeResponse:
      DowntimeScheduleCurrentDowntimeResponse,
    DowntimeScheduleOneTimeCreateUpdateRequest:
      DowntimeScheduleOneTimeCreateUpdateRequest,
    DowntimeScheduleOneTimeResponse: DowntimeScheduleOneTimeResponse,
    DowntimeScheduleRecurrenceCreateUpdateRequest:
      DowntimeScheduleRecurrenceCreateUpdateRequest,
    DowntimeScheduleRecurrenceResponse: DowntimeScheduleRecurrenceResponse,
    DowntimeScheduleRecurrencesCreateRequest:
      DowntimeScheduleRecurrencesCreateRequest,
    DowntimeScheduleRecurrencesResponse: DowntimeScheduleRecurrencesResponse,
    DowntimeScheduleRecurrencesUpdateRequest:
      DowntimeScheduleRecurrencesUpdateRequest,
    DowntimeUpdateRequest: DowntimeUpdateRequest,
    DowntimeUpdateRequestAttributes: DowntimeUpdateRequestAttributes,
    DowntimeUpdateRequestData: DowntimeUpdateRequestData,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    ListDowntimesResponse: ListDowntimesResponse,
    MonitorConfigPolicyAttributeCreateRequest:
      MonitorConfigPolicyAttributeCreateRequest,
    MonitorConfigPolicyAttributeEditRequest:
      MonitorConfigPolicyAttributeEditRequest,
    MonitorConfigPolicyAttributeResponse: MonitorConfigPolicyAttributeResponse,
    MonitorConfigPolicyCreateData: MonitorConfigPolicyCreateData,
    MonitorConfigPolicyCreateRequest: MonitorConfigPolicyCreateRequest,
    MonitorConfigPolicyDowntimePolicy: MonitorConfigPolicyDowntimePolicy,
    MonitorConfigPolicyDowntimePolicyCreateRequest:
      MonitorConfigPolicyDowntimePolicyCreateRequest,
    MonitorConfigPolicyEditData: MonitorConfigPolicyEditData,
    MonitorConfigPolicyEditRequest: MonitorConfigPolicyEditRequest,
    MonitorConfigPolicyListResponse: MonitorConfigPolicyListResponse,
    MonitorConfigPolicyResponse: MonitorConfigPolicyResponse,
    MonitorConfigPolicyResponseData: MonitorConfigPolicyResponseData,
    MonitorConfigPolicyTagPolicy: MonitorConfigPolicyTagPolicy,
    MonitorConfigPolicyTagPolicyCreateRequest:
      MonitorConfigPolicyTagPolicyCreateRequest,
    MonitorDowntimeMatchResponse: MonitorDowntimeMatchResponse,
    MonitorDowntimeMatchResponseAttributes:
      MonitorDowntimeMatchResponseAttributes,
    MonitorDowntimeMatchResponseData: MonitorDowntimeMatchResponseData,
    MonitorNotificationRuleAttributes: MonitorNotificationRuleAttributes,
    MonitorNotificationRuleBundleConfig: MonitorNotificationRuleBundleConfig,
    MonitorNotificationRuleCondition: MonitorNotificationRuleCondition,
    MonitorNotificationRuleConditionalRecipients:
      MonitorNotificationRuleConditionalRecipients,
    MonitorNotificationRuleCreateRequest: MonitorNotificationRuleCreateRequest,
    MonitorNotificationRuleCreateRequestData:
      MonitorNotificationRuleCreateRequestData,
    MonitorNotificationRuleData: MonitorNotificationRuleData,
    MonitorNotificationRuleFilterScope: MonitorNotificationRuleFilterScope,
    MonitorNotificationRuleFilterTags: MonitorNotificationRuleFilterTags,
    MonitorNotificationRuleListResponse: MonitorNotificationRuleListResponse,
    MonitorNotificationRuleOptions: MonitorNotificationRuleOptions,
    MonitorNotificationRuleRelationships: MonitorNotificationRuleRelationships,
    MonitorNotificationRuleRelationshipsCreatedBy:
      MonitorNotificationRuleRelationshipsCreatedBy,
    MonitorNotificationRuleRelationshipsCreatedByData:
      MonitorNotificationRuleRelationshipsCreatedByData,
    MonitorNotificationRuleResponse: MonitorNotificationRuleResponse,
    MonitorNotificationRuleResponseAttributes:
      MonitorNotificationRuleResponseAttributes,
    MonitorNotificationRuleUpdateRequest: MonitorNotificationRuleUpdateRequest,
    MonitorNotificationRuleUpdateRequestData:
      MonitorNotificationRuleUpdateRequestData,
    MonitorUserTemplate: MonitorUserTemplate,
    MonitorUserTemplateCreateData: MonitorUserTemplateCreateData,
    MonitorUserTemplateCreateRequest: MonitorUserTemplateCreateRequest,
    MonitorUserTemplateCreateResponse: MonitorUserTemplateCreateResponse,
    MonitorUserTemplateListResponse: MonitorUserTemplateListResponse,
    MonitorUserTemplateRequestAttributes: MonitorUserTemplateRequestAttributes,
    MonitorUserTemplateResponse: MonitorUserTemplateResponse,
    MonitorUserTemplateResponseAttributes:
      MonitorUserTemplateResponseAttributes,
    MonitorUserTemplateResponseData: MonitorUserTemplateResponseData,
    MonitorUserTemplateResponseDataWithVersions:
      MonitorUserTemplateResponseDataWithVersions,
    MonitorUserTemplateTemplateVariablesItems:
      MonitorUserTemplateTemplateVariablesItems,
    MonitorUserTemplateUpdateData: MonitorUserTemplateUpdateData,
    MonitorUserTemplateUpdateRequest: MonitorUserTemplateUpdateRequest,
    RelationshipToOrganization: RelationshipToOrganization,
    RelationshipToOrganizationData: RelationshipToOrganizationData,
    RelationshipToOrganizations: RelationshipToOrganizations,
    RelationshipToRoleData: RelationshipToRoleData,
    RelationshipToRoles: RelationshipToRoles,
    RelationshipToUserData: RelationshipToUserData,
    RelationshipToUsers: RelationshipToUsers,
    SimpleMonitorUserTemplate: SimpleMonitorUserTemplate,
    User: User,
    UserAttributes: UserAttributes,
    UserResponseRelationships: UserResponseRelationships,
  },
};

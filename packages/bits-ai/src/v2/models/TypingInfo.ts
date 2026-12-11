import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { GeneralInvestigationAttributesWithTimeBounds } from "./GeneralInvestigationAttributesWithTimeBounds";
import { GeneralInvestigationAttributesWithoutTimeBounds } from "./GeneralInvestigationAttributesWithoutTimeBounds";
import { GeneralInvestigationTrigger } from "./GeneralInvestigationTrigger";
import { GetInvestigationResponse } from "./GetInvestigationResponse";
import { GetInvestigationResponseData } from "./GetInvestigationResponseData";
import { GetInvestigationResponseDataAttributes } from "./GetInvestigationResponseDataAttributes";
import { GetInvestigationResponseLinks } from "./GetInvestigationResponseLinks";
import { InvestigationConclusion } from "./InvestigationConclusion";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { ListInvestigationsResponse } from "./ListInvestigationsResponse";
import { ListInvestigationsResponseData } from "./ListInvestigationsResponseData";
import { ListInvestigationsResponseDataAttributes } from "./ListInvestigationsResponseDataAttributes";
import { ListInvestigationsResponseLinks } from "./ListInvestigationsResponseLinks";
import { ListInvestigationsResponseMeta } from "./ListInvestigationsResponseMeta";
import { ListInvestigationsResponseMetaPage } from "./ListInvestigationsResponseMetaPage";
import { MonitorAlertTrigger } from "./MonitorAlertTrigger";
import { MonitorAlertTriggerAttributes } from "./MonitorAlertTriggerAttributes";
import { SecurityAgentInvestigationAttributes } from "./SecurityAgentInvestigationAttributes";
import { SecurityAgentInvestigationContextKnowledge } from "./SecurityAgentInvestigationContextKnowledge";
import { SecurityAgentInvestigationCount } from "./SecurityAgentInvestigationCount";
import { SecurityAgentInvestigationCountsAttributes } from "./SecurityAgentInvestigationCountsAttributes";
import { SecurityAgentInvestigationCountsData } from "./SecurityAgentInvestigationCountsData";
import { SecurityAgentInvestigationCountsResponse } from "./SecurityAgentInvestigationCountsResponse";
import { SecurityAgentInvestigationCreateAttributes } from "./SecurityAgentInvestigationCreateAttributes";
import { SecurityAgentInvestigationCreateData } from "./SecurityAgentInvestigationCreateData";
import { SecurityAgentInvestigationCreateRequest } from "./SecurityAgentInvestigationCreateRequest";
import { SecurityAgentInvestigationData } from "./SecurityAgentInvestigationData";
import { SecurityAgentInvestigationEntity } from "./SecurityAgentInvestigationEntity";
import { SecurityAgentInvestigationKeyEntities } from "./SecurityAgentInvestigationKeyEntities";
import { SecurityAgentInvestigationKeyEvidence } from "./SecurityAgentInvestigationKeyEvidence";
import { SecurityAgentInvestigationLineageProcess } from "./SecurityAgentInvestigationLineageProcess";
import { SecurityAgentInvestigationListItem } from "./SecurityAgentInvestigationListItem";
import { SecurityAgentInvestigationListItemAttributes } from "./SecurityAgentInvestigationListItemAttributes";
import { SecurityAgentInvestigationMitigationAction } from "./SecurityAgentInvestigationMitigationAction";
import { SecurityAgentInvestigationMitigationSuggestion } from "./SecurityAgentInvestigationMitigationSuggestion";
import { SecurityAgentInvestigationProcessLineage } from "./SecurityAgentInvestigationProcessLineage";
import { SecurityAgentInvestigationResponse } from "./SecurityAgentInvestigationResponse";
import { SecurityAgentInvestigationResponseSuggestions } from "./SecurityAgentInvestigationResponseSuggestions";
import { SecurityAgentInvestigationRuleTuningCondition } from "./SecurityAgentInvestigationRuleTuningCondition";
import { SecurityAgentInvestigationRuleTuningSuggestion } from "./SecurityAgentInvestigationRuleTuningSuggestion";
import { SecurityAgentInvestigationRuleTuningSuggestions } from "./SecurityAgentInvestigationRuleTuningSuggestions";
import { SecurityAgentInvestigationSignal } from "./SecurityAgentInvestigationSignal";
import { SecurityAgentInvestigationSignalOccurrences } from "./SecurityAgentInvestigationSignalOccurrences";
import { SecurityAgentInvestigationStep } from "./SecurityAgentInvestigationStep";
import { SecurityAgentInvestigationStepDetail } from "./SecurityAgentInvestigationStepDetail";
import { SecurityAgentInvestigationStepEntity } from "./SecurityAgentInvestigationStepEntity";
import { SecurityAgentInvestigationsListMeta } from "./SecurityAgentInvestigationsListMeta";
import { SecurityAgentInvestigationsListResponse } from "./SecurityAgentInvestigationsListResponse";
import { SecurityAgentOutreachDomainAddRequest } from "./SecurityAgentOutreachDomainAddRequest";
import { SecurityAgentOutreachDomainAddRequestData } from "./SecurityAgentOutreachDomainAddRequestData";
import { SecurityAgentOutreachDomainAddRequestDataAttributes } from "./SecurityAgentOutreachDomainAddRequestDataAttributes";
import { SecurityAgentOutreachModeAttributes } from "./SecurityAgentOutreachModeAttributes";
import { SecurityAgentOutreachModeResponse } from "./SecurityAgentOutreachModeResponse";
import { SecurityAgentOutreachModeResponseData } from "./SecurityAgentOutreachModeResponseData";
import { SecurityAgentOutreachModeUpdateData } from "./SecurityAgentOutreachModeUpdateData";
import { SecurityAgentOutreachModeUpdateRequest } from "./SecurityAgentOutreachModeUpdateRequest";
import { SecurityAgentOutreachPolicy } from "./SecurityAgentOutreachPolicy";
import { SecurityAgentOutreachPolicyAttributes } from "./SecurityAgentOutreachPolicyAttributes";
import { SecurityAgentOutreachPolicyResponse } from "./SecurityAgentOutreachPolicyResponse";
import { SecurityAgentOutreachRule } from "./SecurityAgentOutreachRule";
import { SecurityAgentOutreachRuleUpdate } from "./SecurityAgentOutreachRuleUpdate";
import { SecurityAgentOutreachRulesUpdateAttributes } from "./SecurityAgentOutreachRulesUpdateAttributes";
import { SecurityAgentOutreachRulesUpdateRequest } from "./SecurityAgentOutreachRulesUpdateRequest";
import { SecurityAgentOutreachRulesUpdateRequestData } from "./SecurityAgentOutreachRulesUpdateRequestData";
import { TriggerInvestigationRequest } from "./TriggerInvestigationRequest";
import { TriggerInvestigationRequestData } from "./TriggerInvestigationRequestData";
import { TriggerInvestigationRequestDataAttributes } from "./TriggerInvestigationRequestDataAttributes";
import { TriggerInvestigationResponse } from "./TriggerInvestigationResponse";
import { TriggerInvestigationResponseData } from "./TriggerInvestigationResponseData";
import { TriggerInvestigationResponseDataAttributes } from "./TriggerInvestigationResponseDataAttributes";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    GeneralInvestigationTriggerType: ["general_investigation"],
    InvestigationType: ["investigation"],
    MonitorAlertTriggerType: ["monitor_alert_trigger"],
    SecurityAgentInvestigationCountField: [
      "verdict",
      "rule_type",
      "signal_source",
      "entity",
    ],
    SecurityAgentInvestigationCountsType: ["investigation_counts"],
    SecurityAgentInvestigationField: [
      "signal_id",
      "rule_id",
      "state",
      "verdict",
      "verdict_category",
      "conclusion",
      "verdict_reasoning",
      "signal",
      "signal_occurrences",
      "key_entities",
      "key_evidence",
      "steps",
      "step_details",
      "process_lineage",
      "context_knowledge",
      "response_suggestions",
      "created_at",
      "updated_at",
    ],
    SecurityAgentInvestigationLineageProcessVerdict: [
      "benign",
      "suspicious",
      "uninvestigated",
    ],
    SecurityAgentInvestigationNoRunReason: [
      "investigation_not_started",
      "not_investigated",
      "rule_not_enabled",
      "signal_not_found",
      "org_not_activated",
    ],
    SecurityAgentInvestigationState: ["investigating", "completed", "failed"],
    SecurityAgentInvestigationType: ["investigations"],
    SecurityAgentInvestigationVerdict: ["benign", "suspicious", "malicious"],
    SecurityAgentOutreachDomainAddType: ["outreach_policy_domain_add"],
    SecurityAgentOutreachMode: ["off", "manual", "automated"],
    SecurityAgentOutreachPolicyType: ["outreach_policy"],
    SecurityAgentOutreachRulesUpdateType: ["outreach_policy_rules_update"],
    TriggerInvestigationRequestType: ["trigger_investigation_request"],
    TriggerInvestigationResponseType: ["trigger_investigation_response"],
  },
  oneOfMap: {
    GeneralInvestigationAttributes: [
      "GeneralInvestigationAttributesWithoutTimeBounds",
      "GeneralInvestigationAttributesWithTimeBounds",
    ],
    TriggerAttributes: ["MonitorAlertTrigger", "GeneralInvestigationTrigger"],
  },
  typeMap: {
    GeneralInvestigationAttributesWithTimeBounds:
      GeneralInvestigationAttributesWithTimeBounds,
    GeneralInvestigationAttributesWithoutTimeBounds:
      GeneralInvestigationAttributesWithoutTimeBounds,
    GeneralInvestigationTrigger: GeneralInvestigationTrigger,
    GetInvestigationResponse: GetInvestigationResponse,
    GetInvestigationResponseData: GetInvestigationResponseData,
    GetInvestigationResponseDataAttributes:
      GetInvestigationResponseDataAttributes,
    GetInvestigationResponseLinks: GetInvestigationResponseLinks,
    InvestigationConclusion: InvestigationConclusion,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    ListInvestigationsResponse: ListInvestigationsResponse,
    ListInvestigationsResponseData: ListInvestigationsResponseData,
    ListInvestigationsResponseDataAttributes:
      ListInvestigationsResponseDataAttributes,
    ListInvestigationsResponseLinks: ListInvestigationsResponseLinks,
    ListInvestigationsResponseMeta: ListInvestigationsResponseMeta,
    ListInvestigationsResponseMetaPage: ListInvestigationsResponseMetaPage,
    MonitorAlertTrigger: MonitorAlertTrigger,
    MonitorAlertTriggerAttributes: MonitorAlertTriggerAttributes,
    SecurityAgentInvestigationAttributes: SecurityAgentInvestigationAttributes,
    SecurityAgentInvestigationContextKnowledge:
      SecurityAgentInvestigationContextKnowledge,
    SecurityAgentInvestigationCount: SecurityAgentInvestigationCount,
    SecurityAgentInvestigationCountsAttributes:
      SecurityAgentInvestigationCountsAttributes,
    SecurityAgentInvestigationCountsData: SecurityAgentInvestigationCountsData,
    SecurityAgentInvestigationCountsResponse:
      SecurityAgentInvestigationCountsResponse,
    SecurityAgentInvestigationCreateAttributes:
      SecurityAgentInvestigationCreateAttributes,
    SecurityAgentInvestigationCreateData: SecurityAgentInvestigationCreateData,
    SecurityAgentInvestigationCreateRequest:
      SecurityAgentInvestigationCreateRequest,
    SecurityAgentInvestigationData: SecurityAgentInvestigationData,
    SecurityAgentInvestigationEntity: SecurityAgentInvestigationEntity,
    SecurityAgentInvestigationKeyEntities:
      SecurityAgentInvestigationKeyEntities,
    SecurityAgentInvestigationKeyEvidence:
      SecurityAgentInvestigationKeyEvidence,
    SecurityAgentInvestigationLineageProcess:
      SecurityAgentInvestigationLineageProcess,
    SecurityAgentInvestigationListItem: SecurityAgentInvestigationListItem,
    SecurityAgentInvestigationListItemAttributes:
      SecurityAgentInvestigationListItemAttributes,
    SecurityAgentInvestigationMitigationAction:
      SecurityAgentInvestigationMitigationAction,
    SecurityAgentInvestigationMitigationSuggestion:
      SecurityAgentInvestigationMitigationSuggestion,
    SecurityAgentInvestigationProcessLineage:
      SecurityAgentInvestigationProcessLineage,
    SecurityAgentInvestigationResponse: SecurityAgentInvestigationResponse,
    SecurityAgentInvestigationResponseSuggestions:
      SecurityAgentInvestigationResponseSuggestions,
    SecurityAgentInvestigationRuleTuningCondition:
      SecurityAgentInvestigationRuleTuningCondition,
    SecurityAgentInvestigationRuleTuningSuggestion:
      SecurityAgentInvestigationRuleTuningSuggestion,
    SecurityAgentInvestigationRuleTuningSuggestions:
      SecurityAgentInvestigationRuleTuningSuggestions,
    SecurityAgentInvestigationSignal: SecurityAgentInvestigationSignal,
    SecurityAgentInvestigationSignalOccurrences:
      SecurityAgentInvestigationSignalOccurrences,
    SecurityAgentInvestigationStep: SecurityAgentInvestigationStep,
    SecurityAgentInvestigationStepDetail: SecurityAgentInvestigationStepDetail,
    SecurityAgentInvestigationStepEntity: SecurityAgentInvestigationStepEntity,
    SecurityAgentInvestigationsListMeta: SecurityAgentInvestigationsListMeta,
    SecurityAgentInvestigationsListResponse:
      SecurityAgentInvestigationsListResponse,
    SecurityAgentOutreachDomainAddRequest:
      SecurityAgentOutreachDomainAddRequest,
    SecurityAgentOutreachDomainAddRequestData:
      SecurityAgentOutreachDomainAddRequestData,
    SecurityAgentOutreachDomainAddRequestDataAttributes:
      SecurityAgentOutreachDomainAddRequestDataAttributes,
    SecurityAgentOutreachModeAttributes: SecurityAgentOutreachModeAttributes,
    SecurityAgentOutreachModeResponse: SecurityAgentOutreachModeResponse,
    SecurityAgentOutreachModeResponseData:
      SecurityAgentOutreachModeResponseData,
    SecurityAgentOutreachModeUpdateData: SecurityAgentOutreachModeUpdateData,
    SecurityAgentOutreachModeUpdateRequest:
      SecurityAgentOutreachModeUpdateRequest,
    SecurityAgentOutreachPolicy: SecurityAgentOutreachPolicy,
    SecurityAgentOutreachPolicyAttributes:
      SecurityAgentOutreachPolicyAttributes,
    SecurityAgentOutreachPolicyResponse: SecurityAgentOutreachPolicyResponse,
    SecurityAgentOutreachRule: SecurityAgentOutreachRule,
    SecurityAgentOutreachRuleUpdate: SecurityAgentOutreachRuleUpdate,
    SecurityAgentOutreachRulesUpdateAttributes:
      SecurityAgentOutreachRulesUpdateAttributes,
    SecurityAgentOutreachRulesUpdateRequest:
      SecurityAgentOutreachRulesUpdateRequest,
    SecurityAgentOutreachRulesUpdateRequestData:
      SecurityAgentOutreachRulesUpdateRequestData,
    TriggerInvestigationRequest: TriggerInvestigationRequest,
    TriggerInvestigationRequestData: TriggerInvestigationRequestData,
    TriggerInvestigationRequestDataAttributes:
      TriggerInvestigationRequestDataAttributes,
    TriggerInvestigationResponse: TriggerInvestigationResponse,
    TriggerInvestigationResponseData: TriggerInvestigationResponseData,
    TriggerInvestigationResponseDataAttributes:
      TriggerInvestigationResponseDataAttributes,
  },
};

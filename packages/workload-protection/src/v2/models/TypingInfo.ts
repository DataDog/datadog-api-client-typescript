import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { CloudWorkloadSecurityAgentPoliciesListResponse } from "./CloudWorkloadSecurityAgentPoliciesListResponse";
import { CloudWorkloadSecurityAgentPolicyAttributes } from "./CloudWorkloadSecurityAgentPolicyAttributes";
import { CloudWorkloadSecurityAgentPolicyCreateAttributes } from "./CloudWorkloadSecurityAgentPolicyCreateAttributes";
import { CloudWorkloadSecurityAgentPolicyCreateData } from "./CloudWorkloadSecurityAgentPolicyCreateData";
import { CloudWorkloadSecurityAgentPolicyCreateRequest } from "./CloudWorkloadSecurityAgentPolicyCreateRequest";
import { CloudWorkloadSecurityAgentPolicyData } from "./CloudWorkloadSecurityAgentPolicyData";
import { CloudWorkloadSecurityAgentPolicyResponse } from "./CloudWorkloadSecurityAgentPolicyResponse";
import { CloudWorkloadSecurityAgentPolicyUpdateAttributes } from "./CloudWorkloadSecurityAgentPolicyUpdateAttributes";
import { CloudWorkloadSecurityAgentPolicyUpdateData } from "./CloudWorkloadSecurityAgentPolicyUpdateData";
import { CloudWorkloadSecurityAgentPolicyUpdateRequest } from "./CloudWorkloadSecurityAgentPolicyUpdateRequest";
import { CloudWorkloadSecurityAgentPolicyUpdaterAttributes } from "./CloudWorkloadSecurityAgentPolicyUpdaterAttributes";
import { CloudWorkloadSecurityAgentPolicyVersion } from "./CloudWorkloadSecurityAgentPolicyVersion";
import { CloudWorkloadSecurityAgentRuleAction } from "./CloudWorkloadSecurityAgentRuleAction";
import { CloudWorkloadSecurityAgentRuleActionCoreDump } from "./CloudWorkloadSecurityAgentRuleActionCoreDump";
import { CloudWorkloadSecurityAgentRuleActionHash } from "./CloudWorkloadSecurityAgentRuleActionHash";
import { CloudWorkloadSecurityAgentRuleActionLog } from "./CloudWorkloadSecurityAgentRuleActionLog";
import { CloudWorkloadSecurityAgentRuleActionMetadata } from "./CloudWorkloadSecurityAgentRuleActionMetadata";
import { CloudWorkloadSecurityAgentRuleActionNetworkFilter } from "./CloudWorkloadSecurityAgentRuleActionNetworkFilter";
import { CloudWorkloadSecurityAgentRuleActionSet } from "./CloudWorkloadSecurityAgentRuleActionSet";
import { CloudWorkloadSecurityAgentRuleAttributes } from "./CloudWorkloadSecurityAgentRuleAttributes";
import { CloudWorkloadSecurityAgentRuleCreateAttributes } from "./CloudWorkloadSecurityAgentRuleCreateAttributes";
import { CloudWorkloadSecurityAgentRuleCreateData } from "./CloudWorkloadSecurityAgentRuleCreateData";
import { CloudWorkloadSecurityAgentRuleCreateRequest } from "./CloudWorkloadSecurityAgentRuleCreateRequest";
import { CloudWorkloadSecurityAgentRuleCreatorAttributes } from "./CloudWorkloadSecurityAgentRuleCreatorAttributes";
import { CloudWorkloadSecurityAgentRuleData } from "./CloudWorkloadSecurityAgentRuleData";
import { CloudWorkloadSecurityAgentRuleKill } from "./CloudWorkloadSecurityAgentRuleKill";
import { CloudWorkloadSecurityAgentRuleResponse } from "./CloudWorkloadSecurityAgentRuleResponse";
import { CloudWorkloadSecurityAgentRuleUpdateAttributes } from "./CloudWorkloadSecurityAgentRuleUpdateAttributes";
import { CloudWorkloadSecurityAgentRuleUpdateData } from "./CloudWorkloadSecurityAgentRuleUpdateData";
import { CloudWorkloadSecurityAgentRuleUpdateRequest } from "./CloudWorkloadSecurityAgentRuleUpdateRequest";
import { CloudWorkloadSecurityAgentRuleUpdaterAttributes } from "./CloudWorkloadSecurityAgentRuleUpdaterAttributes";
import { CloudWorkloadSecurityAgentRulesListResponse } from "./CloudWorkloadSecurityAgentRulesListResponse";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    CloudWorkloadSecurityAgentPolicyType: ["policy"],
    CloudWorkloadSecurityAgentRuleType: ["agent_rule"],
  },
  oneOfMap: {
    CloudWorkloadSecurityAgentRuleActionSetValue: [
      "string",
      "number",
      "boolean",
    ],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    CloudWorkloadSecurityAgentPoliciesListResponse:
      CloudWorkloadSecurityAgentPoliciesListResponse,
    CloudWorkloadSecurityAgentPolicyAttributes:
      CloudWorkloadSecurityAgentPolicyAttributes,
    CloudWorkloadSecurityAgentPolicyCreateAttributes:
      CloudWorkloadSecurityAgentPolicyCreateAttributes,
    CloudWorkloadSecurityAgentPolicyCreateData:
      CloudWorkloadSecurityAgentPolicyCreateData,
    CloudWorkloadSecurityAgentPolicyCreateRequest:
      CloudWorkloadSecurityAgentPolicyCreateRequest,
    CloudWorkloadSecurityAgentPolicyData: CloudWorkloadSecurityAgentPolicyData,
    CloudWorkloadSecurityAgentPolicyResponse:
      CloudWorkloadSecurityAgentPolicyResponse,
    CloudWorkloadSecurityAgentPolicyUpdateAttributes:
      CloudWorkloadSecurityAgentPolicyUpdateAttributes,
    CloudWorkloadSecurityAgentPolicyUpdateData:
      CloudWorkloadSecurityAgentPolicyUpdateData,
    CloudWorkloadSecurityAgentPolicyUpdateRequest:
      CloudWorkloadSecurityAgentPolicyUpdateRequest,
    CloudWorkloadSecurityAgentPolicyUpdaterAttributes:
      CloudWorkloadSecurityAgentPolicyUpdaterAttributes,
    CloudWorkloadSecurityAgentPolicyVersion:
      CloudWorkloadSecurityAgentPolicyVersion,
    CloudWorkloadSecurityAgentRuleAction: CloudWorkloadSecurityAgentRuleAction,
    CloudWorkloadSecurityAgentRuleActionCoreDump:
      CloudWorkloadSecurityAgentRuleActionCoreDump,
    CloudWorkloadSecurityAgentRuleActionHash:
      CloudWorkloadSecurityAgentRuleActionHash,
    CloudWorkloadSecurityAgentRuleActionLog:
      CloudWorkloadSecurityAgentRuleActionLog,
    CloudWorkloadSecurityAgentRuleActionMetadata:
      CloudWorkloadSecurityAgentRuleActionMetadata,
    CloudWorkloadSecurityAgentRuleActionNetworkFilter:
      CloudWorkloadSecurityAgentRuleActionNetworkFilter,
    CloudWorkloadSecurityAgentRuleActionSet:
      CloudWorkloadSecurityAgentRuleActionSet,
    CloudWorkloadSecurityAgentRuleAttributes:
      CloudWorkloadSecurityAgentRuleAttributes,
    CloudWorkloadSecurityAgentRuleCreateAttributes:
      CloudWorkloadSecurityAgentRuleCreateAttributes,
    CloudWorkloadSecurityAgentRuleCreateData:
      CloudWorkloadSecurityAgentRuleCreateData,
    CloudWorkloadSecurityAgentRuleCreateRequest:
      CloudWorkloadSecurityAgentRuleCreateRequest,
    CloudWorkloadSecurityAgentRuleCreatorAttributes:
      CloudWorkloadSecurityAgentRuleCreatorAttributes,
    CloudWorkloadSecurityAgentRuleData: CloudWorkloadSecurityAgentRuleData,
    CloudWorkloadSecurityAgentRuleKill: CloudWorkloadSecurityAgentRuleKill,
    CloudWorkloadSecurityAgentRuleResponse:
      CloudWorkloadSecurityAgentRuleResponse,
    CloudWorkloadSecurityAgentRuleUpdateAttributes:
      CloudWorkloadSecurityAgentRuleUpdateAttributes,
    CloudWorkloadSecurityAgentRuleUpdateData:
      CloudWorkloadSecurityAgentRuleUpdateData,
    CloudWorkloadSecurityAgentRuleUpdateRequest:
      CloudWorkloadSecurityAgentRuleUpdateRequest,
    CloudWorkloadSecurityAgentRuleUpdaterAttributes:
      CloudWorkloadSecurityAgentRuleUpdaterAttributes,
    CloudWorkloadSecurityAgentRulesListResponse:
      CloudWorkloadSecurityAgentRulesListResponse,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
  },
};

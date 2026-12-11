import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { ApplicationSecurityPolicyAttributes } from "./ApplicationSecurityPolicyAttributes";
import { ApplicationSecurityPolicyCreateAttributes } from "./ApplicationSecurityPolicyCreateAttributes";
import { ApplicationSecurityPolicyCreateData } from "./ApplicationSecurityPolicyCreateData";
import { ApplicationSecurityPolicyCreateRequest } from "./ApplicationSecurityPolicyCreateRequest";
import { ApplicationSecurityPolicyData } from "./ApplicationSecurityPolicyData";
import { ApplicationSecurityPolicyListResponse } from "./ApplicationSecurityPolicyListResponse";
import { ApplicationSecurityPolicyMetadata } from "./ApplicationSecurityPolicyMetadata";
import { ApplicationSecurityPolicyResponse } from "./ApplicationSecurityPolicyResponse";
import { ApplicationSecurityPolicyRuleOverride } from "./ApplicationSecurityPolicyRuleOverride";
import { ApplicationSecurityPolicyRulesetOverride } from "./ApplicationSecurityPolicyRulesetOverride";
import { ApplicationSecurityPolicyScope } from "./ApplicationSecurityPolicyScope";
import { ApplicationSecurityPolicyUpdateAttributes } from "./ApplicationSecurityPolicyUpdateAttributes";
import { ApplicationSecurityPolicyUpdateData } from "./ApplicationSecurityPolicyUpdateData";
import { ApplicationSecurityPolicyUpdateRequest } from "./ApplicationSecurityPolicyUpdateRequest";
import { ApplicationSecurityServiceAttributes } from "./ApplicationSecurityServiceAttributes";
import { ApplicationSecurityServiceResource } from "./ApplicationSecurityServiceResource";
import { ApplicationSecurityServicesMetadata } from "./ApplicationSecurityServicesMetadata";
import { ApplicationSecurityServicesResponse } from "./ApplicationSecurityServicesResponse";
import { ApplicationSecurityWafCustomRuleAction } from "./ApplicationSecurityWafCustomRuleAction";
import { ApplicationSecurityWafCustomRuleActionParameters } from "./ApplicationSecurityWafCustomRuleActionParameters";
import { ApplicationSecurityWafCustomRuleAttributes } from "./ApplicationSecurityWafCustomRuleAttributes";
import { ApplicationSecurityWafCustomRuleCondition } from "./ApplicationSecurityWafCustomRuleCondition";
import { ApplicationSecurityWafCustomRuleConditionInput } from "./ApplicationSecurityWafCustomRuleConditionInput";
import { ApplicationSecurityWafCustomRuleConditionOptions } from "./ApplicationSecurityWafCustomRuleConditionOptions";
import { ApplicationSecurityWafCustomRuleConditionParameters } from "./ApplicationSecurityWafCustomRuleConditionParameters";
import { ApplicationSecurityWafCustomRuleCreateAttributes } from "./ApplicationSecurityWafCustomRuleCreateAttributes";
import { ApplicationSecurityWafCustomRuleCreateData } from "./ApplicationSecurityWafCustomRuleCreateData";
import { ApplicationSecurityWafCustomRuleCreateRequest } from "./ApplicationSecurityWafCustomRuleCreateRequest";
import { ApplicationSecurityWafCustomRuleData } from "./ApplicationSecurityWafCustomRuleData";
import { ApplicationSecurityWafCustomRuleListResponse } from "./ApplicationSecurityWafCustomRuleListResponse";
import { ApplicationSecurityWafCustomRuleMetadata } from "./ApplicationSecurityWafCustomRuleMetadata";
import { ApplicationSecurityWafCustomRuleOutput } from "./ApplicationSecurityWafCustomRuleOutput";
import { ApplicationSecurityWafCustomRuleOutputAttribute } from "./ApplicationSecurityWafCustomRuleOutputAttribute";
import { ApplicationSecurityWafCustomRulePolicy } from "./ApplicationSecurityWafCustomRulePolicy";
import { ApplicationSecurityWafCustomRuleResponse } from "./ApplicationSecurityWafCustomRuleResponse";
import { ApplicationSecurityWafCustomRuleScope } from "./ApplicationSecurityWafCustomRuleScope";
import { ApplicationSecurityWafCustomRuleTags } from "./ApplicationSecurityWafCustomRuleTags";
import { ApplicationSecurityWafCustomRuleUpdateAttributes } from "./ApplicationSecurityWafCustomRuleUpdateAttributes";
import { ApplicationSecurityWafCustomRuleUpdateData } from "./ApplicationSecurityWafCustomRuleUpdateData";
import { ApplicationSecurityWafCustomRuleUpdateRequest } from "./ApplicationSecurityWafCustomRuleUpdateRequest";
import { ApplicationSecurityWafExclusionFilterAttributes } from "./ApplicationSecurityWafExclusionFilterAttributes";
import { ApplicationSecurityWafExclusionFilterCondition } from "./ApplicationSecurityWafExclusionFilterCondition";
import { ApplicationSecurityWafExclusionFilterConditionParameters } from "./ApplicationSecurityWafExclusionFilterConditionParameters";
import { ApplicationSecurityWafExclusionFilterCreateAttributes } from "./ApplicationSecurityWafExclusionFilterCreateAttributes";
import { ApplicationSecurityWafExclusionFilterCreateData } from "./ApplicationSecurityWafExclusionFilterCreateData";
import { ApplicationSecurityWafExclusionFilterCreateRequest } from "./ApplicationSecurityWafExclusionFilterCreateRequest";
import { ApplicationSecurityWafExclusionFilterInput } from "./ApplicationSecurityWafExclusionFilterInput";
import { ApplicationSecurityWafExclusionFilterMetadata } from "./ApplicationSecurityWafExclusionFilterMetadata";
import { ApplicationSecurityWafExclusionFilterResource } from "./ApplicationSecurityWafExclusionFilterResource";
import { ApplicationSecurityWafExclusionFilterResponse } from "./ApplicationSecurityWafExclusionFilterResponse";
import { ApplicationSecurityWafExclusionFilterRulesTarget } from "./ApplicationSecurityWafExclusionFilterRulesTarget";
import { ApplicationSecurityWafExclusionFilterRulesTargetTags } from "./ApplicationSecurityWafExclusionFilterRulesTargetTags";
import { ApplicationSecurityWafExclusionFilterScope } from "./ApplicationSecurityWafExclusionFilterScope";
import { ApplicationSecurityWafExclusionFilterUpdateAttributes } from "./ApplicationSecurityWafExclusionFilterUpdateAttributes";
import { ApplicationSecurityWafExclusionFilterUpdateData } from "./ApplicationSecurityWafExclusionFilterUpdateData";
import { ApplicationSecurityWafExclusionFilterUpdateRequest } from "./ApplicationSecurityWafExclusionFilterUpdateRequest";
import { ApplicationSecurityWafExclusionFiltersResponse } from "./ApplicationSecurityWafExclusionFiltersResponse";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    ApplicationSecurityPolicyProtectionPreset: [
      "attack-tools",
      "rasp",
      "all-confidence-one",
    ],
    ApplicationSecurityPolicyType: ["policy"],
    ApplicationSecurityServiceType: ["service_env"],
    ApplicationSecurityWafCustomRuleActionAction: [
      "redirect_request",
      "block_request",
      "block_by_auth",
    ],
    ApplicationSecurityWafCustomRuleConditionInputAddress: [
      "server.db.statement",
      "server.io.fs.file",
      "server.io.fs.file_write",
      "server.io.net.url",
      "server.sys.shell.cmd",
      "server.request.method",
      "server.request.uri.raw",
      "server.request.path_params",
      "server.request.query",
      "server.request.headers",
      "server.request.headers.no_cookies",
      "server.request.custom-auth",
      "server.request.cookies",
      "server.request.trailers",
      "server.request.body",
      "server.request.body.filenames",
      "server.request.body.files_content",
      "server.response.status",
      "server.response.headers.no_cookies",
      "server.response.trailers",
      "server.response.body",
      "server.response.body.raw",
      "grpc.server.request.metadata",
      "grpc.server.request.message",
      "grpc.server.method",
      "graphql.server.all_resolvers",
      "usr.id",
      "http.client_ip",
      "server.llm.event",
      "server.llm.guard.verdict",
      "_dd.appsec.fp.http.header",
      "_dd.appsec.fp.http.network",
      "_dd.appsec.fp.session",
      "_dd.appsec.fp.http.endpoint",
    ],
    ApplicationSecurityWafCustomRuleConditionOperator: [
      "match_regex",
      "!match_regex",
      "phrase_match",
      "!phrase_match",
      "is_xss",
      "is_sqli",
      "exact_match",
      "!exact_match",
      "ip_match",
      "!ip_match",
      "capture_data",
      "exists",
      "!exists",
      "equals",
      "!equals",
      "greater_than",
      "lower_than",
    ],
    ApplicationSecurityWafCustomRuleConditionParametersType: [
      "boolean",
      "signed",
      "unsigned",
      "float",
      "string",
    ],
    ApplicationSecurityWafCustomRuleTagsCategory: [
      "attack_attempt",
      "business_logic",
      "security_response",
      "api_security",
    ],
    ApplicationSecurityWafCustomRuleTransformer: [
      "keys_only",
      "values_only",
      "lowercase",
      "remove_nulls",
      "compress_whitespace",
      "normalize_path",
      "normalize_path_win",
      "url_decode",
      "url_decode_iis",
      "css_decode",
      "js_decode",
      "html_entity_decode",
      "base64_decode",
      "base64url_decode",
      "base64_encode",
      "shell_unescape",
      "url_basename",
      "url_path",
      "url_querystring",
      "remove_comments",
      "unicode_normalize",
    ],
    ApplicationSecurityWafCustomRuleType: ["custom_rule"],
    ApplicationSecurityWafExclusionFilterConditionOperator: [
      "match_regex",
      "!match_regex",
      "phrase_match",
      "!phrase_match",
      "exact_match",
      "!exact_match",
      "ip_match",
      "!ip_match",
      "is_xss",
      "is_sqli",
      "exists",
      "!exists",
    ],
    ApplicationSecurityWafExclusionFilterOnMatch: ["monitor"],
    ApplicationSecurityWafExclusionFilterType: ["exclusion_filter"],
  },
  oneOfMap: {
    ApplicationSecurityWafCustomRuleOutputAttributeValue: ["string", "number"],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    ApplicationSecurityPolicyAttributes: ApplicationSecurityPolicyAttributes,
    ApplicationSecurityPolicyCreateAttributes:
      ApplicationSecurityPolicyCreateAttributes,
    ApplicationSecurityPolicyCreateData: ApplicationSecurityPolicyCreateData,
    ApplicationSecurityPolicyCreateRequest:
      ApplicationSecurityPolicyCreateRequest,
    ApplicationSecurityPolicyData: ApplicationSecurityPolicyData,
    ApplicationSecurityPolicyListResponse:
      ApplicationSecurityPolicyListResponse,
    ApplicationSecurityPolicyMetadata: ApplicationSecurityPolicyMetadata,
    ApplicationSecurityPolicyResponse: ApplicationSecurityPolicyResponse,
    ApplicationSecurityPolicyRuleOverride:
      ApplicationSecurityPolicyRuleOverride,
    ApplicationSecurityPolicyRulesetOverride:
      ApplicationSecurityPolicyRulesetOverride,
    ApplicationSecurityPolicyScope: ApplicationSecurityPolicyScope,
    ApplicationSecurityPolicyUpdateAttributes:
      ApplicationSecurityPolicyUpdateAttributes,
    ApplicationSecurityPolicyUpdateData: ApplicationSecurityPolicyUpdateData,
    ApplicationSecurityPolicyUpdateRequest:
      ApplicationSecurityPolicyUpdateRequest,
    ApplicationSecurityServiceAttributes: ApplicationSecurityServiceAttributes,
    ApplicationSecurityServiceResource: ApplicationSecurityServiceResource,
    ApplicationSecurityServicesMetadata: ApplicationSecurityServicesMetadata,
    ApplicationSecurityServicesResponse: ApplicationSecurityServicesResponse,
    ApplicationSecurityWafCustomRuleAction:
      ApplicationSecurityWafCustomRuleAction,
    ApplicationSecurityWafCustomRuleActionParameters:
      ApplicationSecurityWafCustomRuleActionParameters,
    ApplicationSecurityWafCustomRuleAttributes:
      ApplicationSecurityWafCustomRuleAttributes,
    ApplicationSecurityWafCustomRuleCondition:
      ApplicationSecurityWafCustomRuleCondition,
    ApplicationSecurityWafCustomRuleConditionInput:
      ApplicationSecurityWafCustomRuleConditionInput,
    ApplicationSecurityWafCustomRuleConditionOptions:
      ApplicationSecurityWafCustomRuleConditionOptions,
    ApplicationSecurityWafCustomRuleConditionParameters:
      ApplicationSecurityWafCustomRuleConditionParameters,
    ApplicationSecurityWafCustomRuleCreateAttributes:
      ApplicationSecurityWafCustomRuleCreateAttributes,
    ApplicationSecurityWafCustomRuleCreateData:
      ApplicationSecurityWafCustomRuleCreateData,
    ApplicationSecurityWafCustomRuleCreateRequest:
      ApplicationSecurityWafCustomRuleCreateRequest,
    ApplicationSecurityWafCustomRuleData: ApplicationSecurityWafCustomRuleData,
    ApplicationSecurityWafCustomRuleListResponse:
      ApplicationSecurityWafCustomRuleListResponse,
    ApplicationSecurityWafCustomRuleMetadata:
      ApplicationSecurityWafCustomRuleMetadata,
    ApplicationSecurityWafCustomRuleOutput:
      ApplicationSecurityWafCustomRuleOutput,
    ApplicationSecurityWafCustomRuleOutputAttribute:
      ApplicationSecurityWafCustomRuleOutputAttribute,
    ApplicationSecurityWafCustomRulePolicy:
      ApplicationSecurityWafCustomRulePolicy,
    ApplicationSecurityWafCustomRuleResponse:
      ApplicationSecurityWafCustomRuleResponse,
    ApplicationSecurityWafCustomRuleScope:
      ApplicationSecurityWafCustomRuleScope,
    ApplicationSecurityWafCustomRuleTags: ApplicationSecurityWafCustomRuleTags,
    ApplicationSecurityWafCustomRuleUpdateAttributes:
      ApplicationSecurityWafCustomRuleUpdateAttributes,
    ApplicationSecurityWafCustomRuleUpdateData:
      ApplicationSecurityWafCustomRuleUpdateData,
    ApplicationSecurityWafCustomRuleUpdateRequest:
      ApplicationSecurityWafCustomRuleUpdateRequest,
    ApplicationSecurityWafExclusionFilterAttributes:
      ApplicationSecurityWafExclusionFilterAttributes,
    ApplicationSecurityWafExclusionFilterCondition:
      ApplicationSecurityWafExclusionFilterCondition,
    ApplicationSecurityWafExclusionFilterConditionParameters:
      ApplicationSecurityWafExclusionFilterConditionParameters,
    ApplicationSecurityWafExclusionFilterCreateAttributes:
      ApplicationSecurityWafExclusionFilterCreateAttributes,
    ApplicationSecurityWafExclusionFilterCreateData:
      ApplicationSecurityWafExclusionFilterCreateData,
    ApplicationSecurityWafExclusionFilterCreateRequest:
      ApplicationSecurityWafExclusionFilterCreateRequest,
    ApplicationSecurityWafExclusionFilterInput:
      ApplicationSecurityWafExclusionFilterInput,
    ApplicationSecurityWafExclusionFilterMetadata:
      ApplicationSecurityWafExclusionFilterMetadata,
    ApplicationSecurityWafExclusionFilterResource:
      ApplicationSecurityWafExclusionFilterResource,
    ApplicationSecurityWafExclusionFilterResponse:
      ApplicationSecurityWafExclusionFilterResponse,
    ApplicationSecurityWafExclusionFilterRulesTarget:
      ApplicationSecurityWafExclusionFilterRulesTarget,
    ApplicationSecurityWafExclusionFilterRulesTargetTags:
      ApplicationSecurityWafExclusionFilterRulesTargetTags,
    ApplicationSecurityWafExclusionFilterScope:
      ApplicationSecurityWafExclusionFilterScope,
    ApplicationSecurityWafExclusionFilterUpdateAttributes:
      ApplicationSecurityWafExclusionFilterUpdateAttributes,
    ApplicationSecurityWafExclusionFilterUpdateData:
      ApplicationSecurityWafExclusionFilterUpdateData,
    ApplicationSecurityWafExclusionFilterUpdateRequest:
      ApplicationSecurityWafExclusionFilterUpdateRequest,
    ApplicationSecurityWafExclusionFiltersResponse:
      ApplicationSecurityWafExclusionFiltersResponse,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
  },
};

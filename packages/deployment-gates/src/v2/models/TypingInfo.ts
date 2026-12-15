import { ModelTypingInfo } from "@datadog/datadog-api-client-core";

import { APIErrorResponse } from "./APIErrorResponse";
import { CreateDeploymentGateParams } from "./CreateDeploymentGateParams";
import { CreateDeploymentGateParamsData } from "./CreateDeploymentGateParamsData";
import { CreateDeploymentGateParamsDataAttributes } from "./CreateDeploymentGateParamsDataAttributes";
import { CreateDeploymentRuleParams } from "./CreateDeploymentRuleParams";
import { CreateDeploymentRuleParamsData } from "./CreateDeploymentRuleParamsData";
import { CreateDeploymentRuleParamsDataAttributes } from "./CreateDeploymentRuleParamsDataAttributes";
import { DeploymentGateEvaluationAttributes } from "./DeploymentGateEvaluationAttributes";
import { DeploymentGateEvaluationData } from "./DeploymentGateEvaluationData";
import { DeploymentGateEvaluationListMeta } from "./DeploymentGateEvaluationListMeta";
import { DeploymentGateEvaluationPage } from "./DeploymentGateEvaluationPage";
import { DeploymentGateEvaluationsResponse } from "./DeploymentGateEvaluationsResponse";
import { DeploymentGateResponse } from "./DeploymentGateResponse";
import { DeploymentGateResponseData } from "./DeploymentGateResponseData";
import { DeploymentGateResponseDataAttributes } from "./DeploymentGateResponseDataAttributes";
import { DeploymentGateResponseDataAttributesCreatedBy } from "./DeploymentGateResponseDataAttributesCreatedBy";
import { DeploymentGateResponseDataAttributesUpdatedBy } from "./DeploymentGateResponseDataAttributesUpdatedBy";
import { DeploymentGateRuleEvaluationAttributes } from "./DeploymentGateRuleEvaluationAttributes";
import { DeploymentGateRuleEvaluationConfiguration } from "./DeploymentGateRuleEvaluationConfiguration";
import { DeploymentGateRuleEvaluationData } from "./DeploymentGateRuleEvaluationData";
import { DeploymentGateRuleEvaluationsResponse } from "./DeploymentGateRuleEvaluationsResponse";
import { DeploymentGateRuleFailureEvidence } from "./DeploymentGateRuleFailureEvidence";
import { DeploymentGateRuleFailureMonitor } from "./DeploymentGateRuleFailureMonitor";
import { DeploymentGateRuleFailureNarrative } from "./DeploymentGateRuleFailureNarrative";
import { DeploymentGateRuleFailures } from "./DeploymentGateRuleFailures";
import { DeploymentGateRulesResponse } from "./DeploymentGateRulesResponse";
import { DeploymentGatesBitsDeploymentAnalysisRule } from "./DeploymentGatesBitsDeploymentAnalysisRule";
import { DeploymentGatesBitsDeploymentAnalysisRuleOptions } from "./DeploymentGatesBitsDeploymentAnalysisRuleOptions";
import { DeploymentGatesEvaluationConfiguration } from "./DeploymentGatesEvaluationConfiguration";
import { DeploymentGatesEvaluationRequest } from "./DeploymentGatesEvaluationRequest";
import { DeploymentGatesEvaluationRequestAttributes } from "./DeploymentGatesEvaluationRequestAttributes";
import { DeploymentGatesEvaluationRequestData } from "./DeploymentGatesEvaluationRequestData";
import { DeploymentGatesEvaluationResponse } from "./DeploymentGatesEvaluationResponse";
import { DeploymentGatesEvaluationResponseAttributes } from "./DeploymentGatesEvaluationResponseAttributes";
import { DeploymentGatesEvaluationResponseData } from "./DeploymentGatesEvaluationResponseData";
import { DeploymentGatesEvaluationResultResponse } from "./DeploymentGatesEvaluationResultResponse";
import { DeploymentGatesEvaluationResultResponseAttributes } from "./DeploymentGatesEvaluationResultResponseAttributes";
import { DeploymentGatesEvaluationResultResponseData } from "./DeploymentGatesEvaluationResultResponseData";
import { DeploymentGatesFDDRule } from "./DeploymentGatesFDDRule";
import { DeploymentGatesFDDRuleOptions } from "./DeploymentGatesFDDRuleOptions";
import { DeploymentGatesListResponse } from "./DeploymentGatesListResponse";
import { DeploymentGatesListResponseMeta } from "./DeploymentGatesListResponseMeta";
import { DeploymentGatesListResponseMetaPage } from "./DeploymentGatesListResponseMetaPage";
import { DeploymentGatesMonitorRule } from "./DeploymentGatesMonitorRule";
import { DeploymentGatesMonitorRuleOptions } from "./DeploymentGatesMonitorRuleOptions";
import { DeploymentGatesRuleResponse } from "./DeploymentGatesRuleResponse";
import { DeploymentRuleOptionsFaultyDeploymentDetection } from "./DeploymentRuleOptionsFaultyDeploymentDetection";
import { DeploymentRuleOptionsMonitor } from "./DeploymentRuleOptionsMonitor";
import { DeploymentRuleOptionsMonitorId } from "./DeploymentRuleOptionsMonitorId";
import { DeploymentRuleOptionsMonitorIds } from "./DeploymentRuleOptionsMonitorIds";
import { DeploymentRuleResponse } from "./DeploymentRuleResponse";
import { DeploymentRuleResponseData } from "./DeploymentRuleResponseData";
import { DeploymentRuleResponseDataAttributes } from "./DeploymentRuleResponseDataAttributes";
import { DeploymentRuleResponseDataAttributesCreatedBy } from "./DeploymentRuleResponseDataAttributesCreatedBy";
import { DeploymentRuleResponseDataAttributesUpdatedBy } from "./DeploymentRuleResponseDataAttributesUpdatedBy";
import { HTTPCDGatesBadRequestResponse } from "./HTTPCDGatesBadRequestResponse";
import { HTTPCDGatesNotFoundResponse } from "./HTTPCDGatesNotFoundResponse";
import { HTTPCDRulesNotFoundResponse } from "./HTTPCDRulesNotFoundResponse";
import { HTTPCIAppError } from "./HTTPCIAppError";
import { HTTPCIAppErrors } from "./HTTPCIAppErrors";
import { JSONAPIErrorItem } from "./JSONAPIErrorItem";
import { JSONAPIErrorItemSource } from "./JSONAPIErrorItemSource";
import { JSONAPIErrorResponse } from "./JSONAPIErrorResponse";
import { ListDeploymentRuleResponseData } from "./ListDeploymentRuleResponseData";
import { ListDeploymentRulesResponseDataAttributes } from "./ListDeploymentRulesResponseDataAttributes";
import { UpdateDeploymentGateParams } from "./UpdateDeploymentGateParams";
import { UpdateDeploymentGateParamsData } from "./UpdateDeploymentGateParamsData";
import { UpdateDeploymentGateParamsDataAttributes } from "./UpdateDeploymentGateParamsDataAttributes";
import { UpdateDeploymentRuleParams } from "./UpdateDeploymentRuleParams";
import { UpdateDeploymentRuleParamsData } from "./UpdateDeploymentRuleParamsData";
import { UpdateDeploymentRuleParamsDataAttributes } from "./UpdateDeploymentRuleParamsDataAttributes";

export const TypingInfo: ModelTypingInfo = {
  enumsMap: {
    DeploymentGateDataType: ["deployment_gate"],
    DeploymentGateEvaluationDataType: ["deployment_gate_evaluation"],
    DeploymentGateRuleEvaluationDataType: ["deployment_gate_rule_evaluation"],
    DeploymentGateRuleEvaluationType: [
      "monitor",
      "faulty_deployment_detection",
      "bits_deployment_analysis",
    ],
    DeploymentGatesBitsDeploymentAnalysisRuleType: ["bits_deployment_analysis"],
    DeploymentGatesEvaluationRequestDataType: [
      "deployment_gates_evaluation_request",
    ],
    DeploymentGatesEvaluationResponseDataType: [
      "deployment_gates_evaluation_response",
    ],
    DeploymentGatesEvaluationResultResponseAttributesGateStatus: [
      "in_progress",
      "pass",
      "fail",
    ],
    DeploymentGatesEvaluationResultResponseDataType: [
      "deployment_gates_evaluation_result_response",
    ],
    DeploymentGatesFDDRuleType: ["faulty_deployment_detection"],
    DeploymentGatesMonitorRuleType: ["monitor"],
    DeploymentRuleDataType: ["deployment_rule"],
    DeploymentRuleResponseDataAttributesType: [
      "faulty_deployment_detection",
      "monitor",
      "bits_deployment_analysis",
    ],
    ListDeploymentRulesDataType: ["list_deployment_rules"],
  },
  oneOfMap: {
    DeploymentGatesEvaluationRule: [
      "DeploymentGatesMonitorRule",
      "DeploymentGatesFDDRule",
      "DeploymentGatesBitsDeploymentAnalysisRule",
    ],
    DeploymentRulesOptions: [
      "DeploymentRuleOptionsFaultyDeploymentDetection",
      "DeploymentRuleOptionsMonitor",
      "DeploymentRuleOptionsMonitorIds",
    ],
  },
  typeMap: {
    APIErrorResponse: APIErrorResponse,
    CreateDeploymentGateParams: CreateDeploymentGateParams,
    CreateDeploymentGateParamsData: CreateDeploymentGateParamsData,
    CreateDeploymentGateParamsDataAttributes:
      CreateDeploymentGateParamsDataAttributes,
    CreateDeploymentRuleParams: CreateDeploymentRuleParams,
    CreateDeploymentRuleParamsData: CreateDeploymentRuleParamsData,
    CreateDeploymentRuleParamsDataAttributes:
      CreateDeploymentRuleParamsDataAttributes,
    DeploymentGateEvaluationAttributes: DeploymentGateEvaluationAttributes,
    DeploymentGateEvaluationData: DeploymentGateEvaluationData,
    DeploymentGateEvaluationListMeta: DeploymentGateEvaluationListMeta,
    DeploymentGateEvaluationPage: DeploymentGateEvaluationPage,
    DeploymentGateEvaluationsResponse: DeploymentGateEvaluationsResponse,
    DeploymentGateResponse: DeploymentGateResponse,
    DeploymentGateResponseData: DeploymentGateResponseData,
    DeploymentGateResponseDataAttributes: DeploymentGateResponseDataAttributes,
    DeploymentGateResponseDataAttributesCreatedBy:
      DeploymentGateResponseDataAttributesCreatedBy,
    DeploymentGateResponseDataAttributesUpdatedBy:
      DeploymentGateResponseDataAttributesUpdatedBy,
    DeploymentGateRuleEvaluationAttributes:
      DeploymentGateRuleEvaluationAttributes,
    DeploymentGateRuleEvaluationConfiguration:
      DeploymentGateRuleEvaluationConfiguration,
    DeploymentGateRuleEvaluationData: DeploymentGateRuleEvaluationData,
    DeploymentGateRuleEvaluationsResponse:
      DeploymentGateRuleEvaluationsResponse,
    DeploymentGateRuleFailureEvidence: DeploymentGateRuleFailureEvidence,
    DeploymentGateRuleFailureMonitor: DeploymentGateRuleFailureMonitor,
    DeploymentGateRuleFailureNarrative: DeploymentGateRuleFailureNarrative,
    DeploymentGateRuleFailures: DeploymentGateRuleFailures,
    DeploymentGateRulesResponse: DeploymentGateRulesResponse,
    DeploymentGatesBitsDeploymentAnalysisRule:
      DeploymentGatesBitsDeploymentAnalysisRule,
    DeploymentGatesBitsDeploymentAnalysisRuleOptions:
      DeploymentGatesBitsDeploymentAnalysisRuleOptions,
    DeploymentGatesEvaluationConfiguration:
      DeploymentGatesEvaluationConfiguration,
    DeploymentGatesEvaluationRequest: DeploymentGatesEvaluationRequest,
    DeploymentGatesEvaluationRequestAttributes:
      DeploymentGatesEvaluationRequestAttributes,
    DeploymentGatesEvaluationRequestData: DeploymentGatesEvaluationRequestData,
    DeploymentGatesEvaluationResponse: DeploymentGatesEvaluationResponse,
    DeploymentGatesEvaluationResponseAttributes:
      DeploymentGatesEvaluationResponseAttributes,
    DeploymentGatesEvaluationResponseData:
      DeploymentGatesEvaluationResponseData,
    DeploymentGatesEvaluationResultResponse:
      DeploymentGatesEvaluationResultResponse,
    DeploymentGatesEvaluationResultResponseAttributes:
      DeploymentGatesEvaluationResultResponseAttributes,
    DeploymentGatesEvaluationResultResponseData:
      DeploymentGatesEvaluationResultResponseData,
    DeploymentGatesFDDRule: DeploymentGatesFDDRule,
    DeploymentGatesFDDRuleOptions: DeploymentGatesFDDRuleOptions,
    DeploymentGatesListResponse: DeploymentGatesListResponse,
    DeploymentGatesListResponseMeta: DeploymentGatesListResponseMeta,
    DeploymentGatesListResponseMetaPage: DeploymentGatesListResponseMetaPage,
    DeploymentGatesMonitorRule: DeploymentGatesMonitorRule,
    DeploymentGatesMonitorRuleOptions: DeploymentGatesMonitorRuleOptions,
    DeploymentGatesRuleResponse: DeploymentGatesRuleResponse,
    DeploymentRuleOptionsFaultyDeploymentDetection:
      DeploymentRuleOptionsFaultyDeploymentDetection,
    DeploymentRuleOptionsMonitor: DeploymentRuleOptionsMonitor,
    DeploymentRuleOptionsMonitorId: DeploymentRuleOptionsMonitorId,
    DeploymentRuleOptionsMonitorIds: DeploymentRuleOptionsMonitorIds,
    DeploymentRuleResponse: DeploymentRuleResponse,
    DeploymentRuleResponseData: DeploymentRuleResponseData,
    DeploymentRuleResponseDataAttributes: DeploymentRuleResponseDataAttributes,
    DeploymentRuleResponseDataAttributesCreatedBy:
      DeploymentRuleResponseDataAttributesCreatedBy,
    DeploymentRuleResponseDataAttributesUpdatedBy:
      DeploymentRuleResponseDataAttributesUpdatedBy,
    HTTPCDGatesBadRequestResponse: HTTPCDGatesBadRequestResponse,
    HTTPCDGatesNotFoundResponse: HTTPCDGatesNotFoundResponse,
    HTTPCDRulesNotFoundResponse: HTTPCDRulesNotFoundResponse,
    HTTPCIAppError: HTTPCIAppError,
    HTTPCIAppErrors: HTTPCIAppErrors,
    JSONAPIErrorItem: JSONAPIErrorItem,
    JSONAPIErrorItemSource: JSONAPIErrorItemSource,
    JSONAPIErrorResponse: JSONAPIErrorResponse,
    ListDeploymentRuleResponseData: ListDeploymentRuleResponseData,
    ListDeploymentRulesResponseDataAttributes:
      ListDeploymentRulesResponseDataAttributes,
    UpdateDeploymentGateParams: UpdateDeploymentGateParams,
    UpdateDeploymentGateParamsData: UpdateDeploymentGateParamsData,
    UpdateDeploymentGateParamsDataAttributes:
      UpdateDeploymentGateParamsDataAttributes,
    UpdateDeploymentRuleParams: UpdateDeploymentRuleParams,
    UpdateDeploymentRuleParamsData: UpdateDeploymentRuleParamsData,
    UpdateDeploymentRuleParamsDataAttributes:
      UpdateDeploymentRuleParamsDataAttributes,
  },
};

import {
  BaseAPIRequestFactory,
  RequiredError,
} from "../../datadog-api-client-common/baseapi";
import {
  Configuration,
  applySecurityAuthentication,
} from "../../datadog-api-client-common/configuration";
import {
  RequestContext,
  HttpMethod,
  ResponseContext,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";
import { Int64Input } from "../../datadog-api-client-common/util";

import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { SecurityAgentGlobalKnowledgeResponse } from "../models/SecurityAgentGlobalKnowledgeResponse";
import { SecurityAgentGlobalKnowledgeUpdateRequest } from "../models/SecurityAgentGlobalKnowledgeUpdateRequest";
import { SecurityAgentGlobalKnowledgeVersionsResponse } from "../models/SecurityAgentGlobalKnowledgeVersionsResponse";
import { SecurityAgentGuidanceCreateRequest } from "../models/SecurityAgentGuidanceCreateRequest";
import { SecurityAgentGuidanceListResponse } from "../models/SecurityAgentGuidanceListResponse";
import { SecurityAgentGuidanceResponse } from "../models/SecurityAgentGuidanceResponse";
import { SecurityAgentGuidanceUpdateRequest } from "../models/SecurityAgentGuidanceUpdateRequest";
import { SecurityAgentGuidanceVersionsResponse } from "../models/SecurityAgentGuidanceVersionsResponse";
import { SecurityAgentInvestigationCountField } from "../models/SecurityAgentInvestigationCountField";
import { SecurityAgentInvestigationCountsResponse } from "../models/SecurityAgentInvestigationCountsResponse";
import { SecurityAgentInvestigationField } from "../models/SecurityAgentInvestigationField";
import { SecurityAgentInvestigationResponse } from "../models/SecurityAgentInvestigationResponse";
import { SecurityAgentInvestigationsListResponse } from "../models/SecurityAgentInvestigationsListResponse";
import { SecurityAgentOutreachDomainAddRequest } from "../models/SecurityAgentOutreachDomainAddRequest";
import { SecurityAgentOutreachModeResponse } from "../models/SecurityAgentOutreachModeResponse";
import { SecurityAgentOutreachModeUpdateRequest } from "../models/SecurityAgentOutreachModeUpdateRequest";
import { SecurityAgentOutreachPolicyResponse } from "../models/SecurityAgentOutreachPolicyResponse";
import { SecurityAgentOutreachRulesUpdateRequest } from "../models/SecurityAgentOutreachRulesUpdateRequest";
import { SecurityAgentSituationalKnowledgeCreateRequest } from "../models/SecurityAgentSituationalKnowledgeCreateRequest";
import { SecurityAgentSituationalKnowledgeListResponse } from "../models/SecurityAgentSituationalKnowledgeListResponse";
import { SecurityAgentSituationalKnowledgeResponse } from "../models/SecurityAgentSituationalKnowledgeResponse";
import { SecurityAgentSituationalKnowledgeUpdateRequest } from "../models/SecurityAgentSituationalKnowledgeUpdateRequest";
import { SecurityAgentSituationalKnowledgeVersionsResponse } from "../models/SecurityAgentSituationalKnowledgeVersionsResponse";

export class BitsSecurityAnalystApiRequestFactory extends BaseAPIRequestFactory {
  public async addSecurityAgentOutreachPolicyDomain(
    body: SecurityAgentOutreachDomainAddRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'addSecurityAgentOutreachPolicyDomain'"
    );
    if (
      !_config.unstableOperations["v2.addSecurityAgentOutreachPolicyDomain"]
    ) {
      throw new Error(
        "Unstable operation 'addSecurityAgentOutreachPolicyDomain' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "addSecurityAgentOutreachPolicyDomain");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/outreach_policy/allowed_domains";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.addSecurityAgentOutreachPolicyDomain"
      )
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentOutreachDomainAddRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async countSecurityAgentInvestigations(
    field: SecurityAgentInvestigationCountField,
    filterTitle?: string,
    filterFrom?: string,
    filterTo?: string,
    filterVerdict?: string,
    filterRuleId?: string,
    filterRuleType?: string,
    filterSignalSeverity?: string,
    filterSignalSource?: string,
    filterTags?: string,
    filterEntity?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'countSecurityAgentInvestigations'");
    if (!_config.unstableOperations["v2.countSecurityAgentInvestigations"]) {
      throw new Error(
        "Unstable operation 'countSecurityAgentInvestigations' is disabled"
      );
    }

    // verify required parameter 'field' is not null or undefined
    if (field === null || field === undefined) {
      throw new RequiredError("field", "countSecurityAgentInvestigations");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/investigations/count";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.countSecurityAgentInvestigations")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (field !== undefined) {
      requestContext.setQueryParam(
        "field",
        ObjectSerializer.serialize(
          field,
          "SecurityAgentInvestigationCountField",
          ""
        ),
        ""
      );
    }
    if (filterTitle !== undefined) {
      requestContext.setQueryParam(
        "filter[title]",
        ObjectSerializer.serialize(filterTitle, "string", ""),
        ""
      );
    }
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "string", ""),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "string", ""),
        ""
      );
    }
    if (filterVerdict !== undefined) {
      requestContext.setQueryParam(
        "filter[verdict]",
        ObjectSerializer.serialize(filterVerdict, "string", ""),
        ""
      );
    }
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule_id]",
        ObjectSerializer.serialize(filterRuleId, "string", ""),
        ""
      );
    }
    if (filterRuleType !== undefined) {
      requestContext.setQueryParam(
        "filter[rule_type]",
        ObjectSerializer.serialize(filterRuleType, "string", ""),
        ""
      );
    }
    if (filterSignalSeverity !== undefined) {
      requestContext.setQueryParam(
        "filter[signal_severity]",
        ObjectSerializer.serialize(filterSignalSeverity, "string", ""),
        ""
      );
    }
    if (filterSignalSource !== undefined) {
      requestContext.setQueryParam(
        "filter[signal_source]",
        ObjectSerializer.serialize(filterSignalSource, "string", ""),
        ""
      );
    }
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "string", ""),
        ""
      );
    }
    if (filterEntity !== undefined) {
      requestContext.setQueryParam(
        "filter[entity]",
        ObjectSerializer.serialize(filterEntity, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createSecurityAgentGuidance(
    body: SecurityAgentGuidanceCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createSecurityAgentGuidance'");
    if (!_config.unstableOperations["v2.createSecurityAgentGuidance"]) {
      throw new Error(
        "Unstable operation 'createSecurityAgentGuidance' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createSecurityAgentGuidance");
    }

    // Path Params
    const localVarPath = "/api/v2/security_monitoring/security_agent/guidance";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.createSecurityAgentGuidance")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentGuidanceCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createSecurityAgentSituationalKnowledge(
    body: SecurityAgentSituationalKnowledgeCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'createSecurityAgentSituationalKnowledge'"
    );
    if (
      !_config.unstableOperations["v2.createSecurityAgentSituationalKnowledge"]
    ) {
      throw new Error(
        "Unstable operation 'createSecurityAgentSituationalKnowledge' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError(
        "body",
        "createSecurityAgentSituationalKnowledge"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/situational_knowledge";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.createSecurityAgentSituationalKnowledge"
      )
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentSituationalKnowledgeCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteSecurityAgentGuidance(
    guidanceId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteSecurityAgentGuidance'");
    if (!_config.unstableOperations["v2.deleteSecurityAgentGuidance"]) {
      throw new Error(
        "Unstable operation 'deleteSecurityAgentGuidance' is disabled"
      );
    }

    // verify required parameter 'guidanceId' is not null or undefined
    if (guidanceId === null || guidanceId === undefined) {
      throw new RequiredError("guidanceId", "deleteSecurityAgentGuidance");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/guidance/{guidance_id}".replace(
        "{guidance_id}",
        encodeURIComponent(String(guidanceId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.deleteSecurityAgentGuidance")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteSecurityAgentSituationalKnowledge(
    knowledgeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'deleteSecurityAgentSituationalKnowledge'"
    );
    if (
      !_config.unstableOperations["v2.deleteSecurityAgentSituationalKnowledge"]
    ) {
      throw new Error(
        "Unstable operation 'deleteSecurityAgentSituationalKnowledge' is disabled"
      );
    }

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError(
        "knowledgeId",
        "deleteSecurityAgentSituationalKnowledge"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/situational_knowledge/{knowledge_id}".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.deleteSecurityAgentSituationalKnowledge"
      )
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getSecurityAgentGlobalKnowledge(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getSecurityAgentGlobalKnowledge'");
    if (!_config.unstableOperations["v2.getSecurityAgentGlobalKnowledge"]) {
      throw new Error(
        "Unstable operation 'getSecurityAgentGlobalKnowledge' is disabled"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/global_knowledge";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.getSecurityAgentGlobalKnowledge")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getSecurityAgentGuidance(
    guidanceId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getSecurityAgentGuidance'");
    if (!_config.unstableOperations["v2.getSecurityAgentGuidance"]) {
      throw new Error(
        "Unstable operation 'getSecurityAgentGuidance' is disabled"
      );
    }

    // verify required parameter 'guidanceId' is not null or undefined
    if (guidanceId === null || guidanceId === undefined) {
      throw new RequiredError("guidanceId", "getSecurityAgentGuidance");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/guidance/{guidance_id}".replace(
        "{guidance_id}",
        encodeURIComponent(String(guidanceId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.getSecurityAgentGuidance")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getSecurityAgentInvestigation(
    investigationId: string,
    fieldsInvestigations?: Array<SecurityAgentInvestigationField>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getSecurityAgentInvestigation'");
    if (!_config.unstableOperations["v2.getSecurityAgentInvestigation"]) {
      throw new Error(
        "Unstable operation 'getSecurityAgentInvestigation' is disabled"
      );
    }

    // verify required parameter 'investigationId' is not null or undefined
    if (investigationId === null || investigationId === undefined) {
      throw new RequiredError(
        "investigationId",
        "getSecurityAgentInvestigation"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/investigations/{investigation_id}".replace(
        "{investigation_id}",
        encodeURIComponent(String(investigationId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.getSecurityAgentInvestigation")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (fieldsInvestigations !== undefined) {
      requestContext.setQueryParam(
        "fields[investigations]",
        ObjectSerializer.serialize(
          fieldsInvestigations,
          "Array<SecurityAgentInvestigationField>",
          ""
        ),
        "csv"
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getSecurityAgentOutreachPolicy(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getSecurityAgentOutreachPolicy'");
    if (!_config.unstableOperations["v2.getSecurityAgentOutreachPolicy"]) {
      throw new Error(
        "Unstable operation 'getSecurityAgentOutreachPolicy' is disabled"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/outreach_policy";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.getSecurityAgentOutreachPolicy")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getSecurityAgentSituationalKnowledge(
    knowledgeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'getSecurityAgentSituationalKnowledge'"
    );
    if (
      !_config.unstableOperations["v2.getSecurityAgentSituationalKnowledge"]
    ) {
      throw new Error(
        "Unstable operation 'getSecurityAgentSituationalKnowledge' is disabled"
      );
    }

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError(
        "knowledgeId",
        "getSecurityAgentSituationalKnowledge"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/situational_knowledge/{knowledge_id}".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.getSecurityAgentSituationalKnowledge"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSecurityAgentGlobalKnowledgeVersions(
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'listSecurityAgentGlobalKnowledgeVersions'"
    );
    if (
      !_config.unstableOperations["v2.listSecurityAgentGlobalKnowledgeVersions"]
    ) {
      throw new Error(
        "Unstable operation 'listSecurityAgentGlobalKnowledgeVersions' is disabled"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/global_knowledge/versions";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.listSecurityAgentGlobalKnowledgeVersions"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSecurityAgentGuidance(
    filterStatus?: string,
    filterTag?: string,
    filterQuery?: string,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listSecurityAgentGuidance'");
    if (!_config.unstableOperations["v2.listSecurityAgentGuidance"]) {
      throw new Error(
        "Unstable operation 'listSecurityAgentGuidance' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/security_monitoring/security_agent/guidance";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.listSecurityAgentGuidance")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(filterStatus, "string", ""),
        ""
      );
    }
    if (filterTag !== undefined) {
      requestContext.setQueryParam(
        "filter[tag]",
        ObjectSerializer.serialize(filterTag, "string", ""),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSecurityAgentGuidanceVersions(
    guidanceId: string,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listSecurityAgentGuidanceVersions'");
    if (!_config.unstableOperations["v2.listSecurityAgentGuidanceVersions"]) {
      throw new Error(
        "Unstable operation 'listSecurityAgentGuidanceVersions' is disabled"
      );
    }

    // verify required parameter 'guidanceId' is not null or undefined
    if (guidanceId === null || guidanceId === undefined) {
      throw new RequiredError(
        "guidanceId",
        "listSecurityAgentGuidanceVersions"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/guidance/{guidance_id}/versions".replace(
        "{guidance_id}",
        encodeURIComponent(String(guidanceId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.listSecurityAgentGuidanceVersions")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSecurityAgentInvestigations(
    filterSignalId?: string,
    filterTitle?: string,
    filterFrom?: string,
    filterTo?: string,
    filterVerdict?: string,
    filterState?: string,
    filterRuleId?: string,
    filterRuleType?: string,
    filterSignalSeverity?: string,
    filterSignalSource?: string,
    filterTags?: string,
    filterEntity?: string,
    sort?: string,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listSecurityAgentInvestigations'");
    if (!_config.unstableOperations["v2.listSecurityAgentInvestigations"]) {
      throw new Error(
        "Unstable operation 'listSecurityAgentInvestigations' is disabled"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/investigations";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.listSecurityAgentInvestigations")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterSignalId !== undefined) {
      requestContext.setQueryParam(
        "filter[signal_id]",
        ObjectSerializer.serialize(filterSignalId, "string", ""),
        ""
      );
    }
    if (filterTitle !== undefined) {
      requestContext.setQueryParam(
        "filter[title]",
        ObjectSerializer.serialize(filterTitle, "string", ""),
        ""
      );
    }
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "string", ""),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "string", ""),
        ""
      );
    }
    if (filterVerdict !== undefined) {
      requestContext.setQueryParam(
        "filter[verdict]",
        ObjectSerializer.serialize(filterVerdict, "string", ""),
        ""
      );
    }
    if (filterState !== undefined) {
      requestContext.setQueryParam(
        "filter[state]",
        ObjectSerializer.serialize(filterState, "string", ""),
        ""
      );
    }
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule_id]",
        ObjectSerializer.serialize(filterRuleId, "string", ""),
        ""
      );
    }
    if (filterRuleType !== undefined) {
      requestContext.setQueryParam(
        "filter[rule_type]",
        ObjectSerializer.serialize(filterRuleType, "string", ""),
        ""
      );
    }
    if (filterSignalSeverity !== undefined) {
      requestContext.setQueryParam(
        "filter[signal_severity]",
        ObjectSerializer.serialize(filterSignalSeverity, "string", ""),
        ""
      );
    }
    if (filterSignalSource !== undefined) {
      requestContext.setQueryParam(
        "filter[signal_source]",
        ObjectSerializer.serialize(filterSignalSource, "string", ""),
        ""
      );
    }
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "string", ""),
        ""
      );
    }
    if (filterEntity !== undefined) {
      requestContext.setQueryParam(
        "filter[entity]",
        ObjectSerializer.serialize(filterEntity, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
        ""
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSecurityAgentSituationalKnowledge(
    filterStatus?: string,
    filterTag?: string,
    filterQuery?: string,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'listSecurityAgentSituationalKnowledge'"
    );
    if (
      !_config.unstableOperations["v2.listSecurityAgentSituationalKnowledge"]
    ) {
      throw new Error(
        "Unstable operation 'listSecurityAgentSituationalKnowledge' is disabled"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/situational_knowledge";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.listSecurityAgentSituationalKnowledge"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(filterStatus, "string", ""),
        ""
      );
    }
    if (filterTag !== undefined) {
      requestContext.setQueryParam(
        "filter[tag]",
        ObjectSerializer.serialize(filterTag, "string", ""),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listSecurityAgentSituationalKnowledgeVersions(
    knowledgeId: string,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'listSecurityAgentSituationalKnowledgeVersions'"
    );
    if (
      !_config.unstableOperations[
        "v2.listSecurityAgentSituationalKnowledgeVersions"
      ]
    ) {
      throw new Error(
        "Unstable operation 'listSecurityAgentSituationalKnowledgeVersions' is disabled"
      );
    }

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError(
        "knowledgeId",
        "listSecurityAgentSituationalKnowledgeVersions"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/situational_knowledge/{knowledge_id}/versions".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.listSecurityAgentSituationalKnowledgeVersions"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        ObjectSerializer.serialize(pageNumber, "number", "int64"),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async removeSecurityAgentOutreachPolicyDomain(
    domain: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'removeSecurityAgentOutreachPolicyDomain'"
    );
    if (
      !_config.unstableOperations["v2.removeSecurityAgentOutreachPolicyDomain"]
    ) {
      throw new Error(
        "Unstable operation 'removeSecurityAgentOutreachPolicyDomain' is disabled"
      );
    }

    // verify required parameter 'domain' is not null or undefined
    if (domain === null || domain === undefined) {
      throw new RequiredError(
        "domain",
        "removeSecurityAgentOutreachPolicyDomain"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/outreach_policy/allowed_domains/{domain}".replace(
        "{domain}",
        encodeURIComponent(String(domain))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.removeSecurityAgentOutreachPolicyDomain"
      )
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateSecurityAgentGlobalKnowledge(
    body: SecurityAgentGlobalKnowledgeUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'updateSecurityAgentGlobalKnowledge'"
    );
    if (!_config.unstableOperations["v2.updateSecurityAgentGlobalKnowledge"]) {
      throw new Error(
        "Unstable operation 'updateSecurityAgentGlobalKnowledge' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSecurityAgentGlobalKnowledge");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/global_knowledge";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.updateSecurityAgentGlobalKnowledge")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentGlobalKnowledgeUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateSecurityAgentGuidance(
    guidanceId: string,
    body: SecurityAgentGuidanceUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateSecurityAgentGuidance'");
    if (!_config.unstableOperations["v2.updateSecurityAgentGuidance"]) {
      throw new Error(
        "Unstable operation 'updateSecurityAgentGuidance' is disabled"
      );
    }

    // verify required parameter 'guidanceId' is not null or undefined
    if (guidanceId === null || guidanceId === undefined) {
      throw new RequiredError("guidanceId", "updateSecurityAgentGuidance");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSecurityAgentGuidance");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/guidance/{guidance_id}".replace(
        "{guidance_id}",
        encodeURIComponent(String(guidanceId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.updateSecurityAgentGuidance")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentGuidanceUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateSecurityAgentOutreachMode(
    body: SecurityAgentOutreachModeUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateSecurityAgentOutreachMode'");
    if (!_config.unstableOperations["v2.updateSecurityAgentOutreachMode"]) {
      throw new Error(
        "Unstable operation 'updateSecurityAgentOutreachMode' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSecurityAgentOutreachMode");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/outreach_policy";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.updateSecurityAgentOutreachMode")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentOutreachModeUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateSecurityAgentOutreachPolicyRules(
    body: SecurityAgentOutreachRulesUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'updateSecurityAgentOutreachPolicyRules'"
    );
    if (
      !_config.unstableOperations["v2.updateSecurityAgentOutreachPolicyRules"]
    ) {
      throw new Error(
        "Unstable operation 'updateSecurityAgentOutreachPolicyRules' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSecurityAgentOutreachPolicyRules");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/outreach_policy/rules";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.updateSecurityAgentOutreachPolicyRules"
      )
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentOutreachRulesUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateSecurityAgentSituationalKnowledge(
    knowledgeId: string,
    body: SecurityAgentSituationalKnowledgeUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'updateSecurityAgentSituationalKnowledge'"
    );
    if (
      !_config.unstableOperations["v2.updateSecurityAgentSituationalKnowledge"]
    ) {
      throw new Error(
        "Unstable operation 'updateSecurityAgentSituationalKnowledge' is disabled"
      );
    }

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError(
        "knowledgeId",
        "updateSecurityAgentSituationalKnowledge"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError(
        "body",
        "updateSecurityAgentSituationalKnowledge"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/situational_knowledge/{knowledge_id}".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.updateSecurityAgentSituationalKnowledge"
      )
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SecurityAgentSituationalKnowledgeUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class BitsSecurityAnalystApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to addSecurityAgentOutreachPolicyDomain
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async addSecurityAgentOutreachPolicyDomain(
    response: ResponseContext
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to countSecurityAgentInvestigations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async countSecurityAgentInvestigations(
    response: ResponseContext
  ): Promise<SecurityAgentInvestigationCountsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentInvestigationCountsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentInvestigationCountsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentInvestigationCountsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentInvestigationCountsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentInvestigationCountsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentInvestigationCountsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createSecurityAgentGuidance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSecurityAgentGuidance(
    response: ResponseContext
  ): Promise<SecurityAgentGuidanceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: SecurityAgentGuidanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentGuidanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentGuidanceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGuidanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentGuidanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentGuidanceResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createSecurityAgentSituationalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSecurityAgentSituationalKnowledge(
    response: ResponseContext
  ): Promise<SecurityAgentSituationalKnowledgeResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: SecurityAgentSituationalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentSituationalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteSecurityAgentGuidance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteSecurityAgentGuidance(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteSecurityAgentSituationalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteSecurityAgentSituationalKnowledge(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSecurityAgentGlobalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentGlobalKnowledge(
    response: ResponseContext
  ): Promise<SecurityAgentGlobalKnowledgeResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGlobalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGlobalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGlobalKnowledgeResponse;
      return body;
    }
    if (response.httpStatusCode === 403 || response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGlobalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGlobalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGlobalKnowledgeResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSecurityAgentGuidance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentGuidance(
    response: ResponseContext
  ): Promise<SecurityAgentGuidanceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGuidanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentGuidanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentGuidanceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGuidanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentGuidanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentGuidanceResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSecurityAgentInvestigation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentInvestigation(
    response: ResponseContext
  ): Promise<SecurityAgentInvestigationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentInvestigationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentInvestigationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentInvestigationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentInvestigationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentInvestigationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentInvestigationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSecurityAgentOutreachPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentOutreachPolicy(
    response: ResponseContext
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSecurityAgentSituationalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentSituationalKnowledge(
    response: ResponseContext
  ): Promise<SecurityAgentSituationalKnowledgeResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSituationalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeResponse;
      return body;
    }
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentSituationalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityAgentGlobalKnowledgeVersions
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentGlobalKnowledgeVersions(
    response: ResponseContext
  ): Promise<SecurityAgentGlobalKnowledgeVersionsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGlobalKnowledgeVersionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGlobalKnowledgeVersionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGlobalKnowledgeVersionsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGlobalKnowledgeVersionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGlobalKnowledgeVersionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGlobalKnowledgeVersionsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityAgentGuidance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentGuidance(
    response: ResponseContext
  ): Promise<SecurityAgentGuidanceListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGuidanceListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGuidanceListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGuidanceListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGuidanceListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGuidanceListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGuidanceListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityAgentGuidanceVersions
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentGuidanceVersions(
    response: ResponseContext
  ): Promise<SecurityAgentGuidanceVersionsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGuidanceVersionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGuidanceVersionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGuidanceVersionsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGuidanceVersionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGuidanceVersionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGuidanceVersionsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityAgentInvestigations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentInvestigations(
    response: ResponseContext
  ): Promise<SecurityAgentInvestigationsListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentInvestigationsListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentInvestigationsListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentInvestigationsListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentInvestigationsListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentInvestigationsListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentInvestigationsListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityAgentSituationalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentSituationalKnowledge(
    response: ResponseContext
  ): Promise<SecurityAgentSituationalKnowledgeListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSituationalKnowledgeListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentSituationalKnowledgeListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityAgentSituationalKnowledgeVersions
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentSituationalKnowledgeVersions(
    response: ResponseContext
  ): Promise<SecurityAgentSituationalKnowledgeVersionsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSituationalKnowledgeVersionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeVersionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeVersionsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentSituationalKnowledgeVersionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeVersionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeVersionsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to removeSecurityAgentOutreachPolicyDomain
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async removeSecurityAgentOutreachPolicyDomain(
    response: ResponseContext
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateSecurityAgentGlobalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentGlobalKnowledge(
    response: ResponseContext
  ): Promise<SecurityAgentGlobalKnowledgeResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGlobalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGlobalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGlobalKnowledgeResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGlobalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentGlobalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentGlobalKnowledgeResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateSecurityAgentGuidance
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentGuidance(
    response: ResponseContext
  ): Promise<SecurityAgentGuidanceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentGuidanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentGuidanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentGuidanceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentGuidanceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentGuidanceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentGuidanceResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateSecurityAgentOutreachMode
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentOutreachMode(
    response: ResponseContext
  ): Promise<SecurityAgentOutreachModeResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentOutreachModeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachModeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachModeResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentOutreachModeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachModeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachModeResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateSecurityAgentOutreachPolicyRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentOutreachPolicyRules(
    response: ResponseContext
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentOutreachPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentOutreachPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentOutreachPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateSecurityAgentSituationalKnowledge
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentSituationalKnowledge(
    response: ResponseContext
  ): Promise<SecurityAgentSituationalKnowledgeResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSituationalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityAgentSituationalKnowledgeResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentSituationalKnowledgeResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentSituationalKnowledgeResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface BitsSecurityAnalystApiAddSecurityAgentOutreachPolicyDomainRequest {
  /**
   * The email domain to allow.
   * @type SecurityAgentOutreachDomainAddRequest
   */
  body: SecurityAgentOutreachDomainAddRequest;
}

export interface BitsSecurityAnalystApiCountSecurityAgentInvestigationsRequest {
  /**
   * Field to count completed investigations by.
   * @type SecurityAgentInvestigationCountField
   */
  field: SecurityAgentInvestigationCountField;
  /**
   * Only investigations whose signal title contains this text, case-insensitive.
   * @type string
   */
  filterTitle?: string;
  /**
   * Only investigations last updated at or after this time, as RFC 3339 or milliseconds since the epoch.
   * @type string
   */
  filterFrom?: string;
  /**
   * Only investigations last updated at or before this time, as RFC 3339 or milliseconds since the epoch.
   * @type string
   */
  filterTo?: string;
  /**
   * Only investigations with one of these verdicts: `benign`, `suspicious`, or `malicious`.
   * Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterVerdict?: string;
  /**
   * Only investigations of signals from one of these detection rule IDs. Comma-separated values; an
   * investigation matches any of them.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Only investigations of signals from detection rules of one of these types, as returned by the count with
   * `field=rule_type`. Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterRuleType?: string;
  /**
   * Only investigations of signals with one of these severities: `info`, `low`, `medium`, `high`, or `critical`.
   * Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterSignalSeverity?: string;
  /**
   * Only investigations of signals from one of these sources, as returned by the count with
   * `field=signal_source`. Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterSignalSource?: string;
  /**
   * Only investigations whose signal has all of these tags, written `key:value`. Comma-separated values; an
   * investigation must have every one of them.
   * @type string
   */
  filterTags?: string;
  /**
   * Only investigations whose signal has all of these entities. Write each entity as `attribute:value`, matching the
   * values returned by the count endpoint with `field=entity`. Comma-separated values; an investigation must have
   * every one of them.
   * @type string
   */
  filterEntity?: string;
}

export interface BitsSecurityAnalystApiCreateSecurityAgentGuidanceRequest {
  /**
   * Guidance entry to create.
   * @type SecurityAgentGuidanceCreateRequest
   */
  body: SecurityAgentGuidanceCreateRequest;
}

export interface BitsSecurityAnalystApiCreateSecurityAgentSituationalKnowledgeRequest {
  /**
   * Situational knowledge entry to create.
   * @type SecurityAgentSituationalKnowledgeCreateRequest
   */
  body: SecurityAgentSituationalKnowledgeCreateRequest;
}

export interface BitsSecurityAnalystApiDeleteSecurityAgentGuidanceRequest {
  /**
   * UUID of the guidance entry.
   * @type string
   */
  guidanceId: string;
}

export interface BitsSecurityAnalystApiDeleteSecurityAgentSituationalKnowledgeRequest {
  /**
   * UUID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
}

export interface BitsSecurityAnalystApiGetSecurityAgentGuidanceRequest {
  /**
   * UUID of the guidance entry.
   * @type string
   */
  guidanceId: string;
}

export interface BitsSecurityAnalystApiGetSecurityAgentInvestigationRequest {
  /**
   * The ID of the investigation, as returned by the list.
   * @type string
   */
  investigationId: string;
  /**
   * Attributes to return, comma-separated. Defaults to all attributes.
   * @type Array<SecurityAgentInvestigationField>
   */
  fieldsInvestigations?: Array<SecurityAgentInvestigationField>;
}

export interface BitsSecurityAnalystApiGetSecurityAgentSituationalKnowledgeRequest {
  /**
   * UUID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
}

export interface BitsSecurityAnalystApiListSecurityAgentGlobalKnowledgeVersionsRequest {
  /**
   * Zero-indexed page number.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of versions to return per page (between 1 and 50).
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiListSecurityAgentGuidanceRequest {
  /**
   * Filter guidance entries by status (`enabled` or `disabled`).
   * @type string
   */
  filterStatus?: string;
  /**
   * Filter guidance entries scoped to the specified signal tag (`key:value` or `key:*`).
   * @type string
   */
  filterTag?: string;
  /**
   * Search query matched against guidance name and content (maximum 256 bytes).
   * @type string
   */
  filterQuery?: string;
  /**
   * Zero-indexed page number.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of guidance entries per page (between 1 and 50).
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiListSecurityAgentGuidanceVersionsRequest {
  /**
   * UUID of the guidance entry.
   * @type string
   */
  guidanceId: string;
  /**
   * Zero-indexed page number.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of versions per page (between 1 and 50).
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiListSecurityAgentInvestigationsRequest {
  /**
   * List every investigation of this signal, newest first. Accepts the signal ID in its V1 form, which starts
   * with `AQ`, or in its longer V3 form, which starts with `Aw`. Investigations carry the V1 form, so their
   * `signal_id` can differ from the ID you pass. Can't be combined with other filters or with `sort`.
   * @type string
   */
  filterSignalId?: string;
  /**
   * Only investigations whose signal title contains this text, case-insensitive.
   * @type string
   */
  filterTitle?: string;
  /**
   * Only investigations last updated at or after this time, as RFC 3339 or milliseconds since the epoch.
   * @type string
   */
  filterFrom?: string;
  /**
   * Only investigations last updated at or before this time, as RFC 3339 or milliseconds since the epoch.
   * @type string
   */
  filterTo?: string;
  /**
   * Only investigations with one of these verdicts: `benign`, `suspicious`, or `malicious`.
   * Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterVerdict?: string;
  /**
   * Only investigations in one of these states: `investigating` or `completed`. Investigations reported as
   * `failed` match `investigating`. Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterState?: string;
  /**
   * Only investigations of signals from one of these detection rule IDs. Comma-separated values; an
   * investigation matches any of them.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Only investigations of signals from detection rules of one of these types, as returned by the count with
   * `field=rule_type`. Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterRuleType?: string;
  /**
   * Only investigations of signals with one of these severities: `info`, `low`, `medium`, `high`, or `critical`.
   * Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterSignalSeverity?: string;
  /**
   * Only investigations of signals from one of these sources, as returned by the count with
   * `field=signal_source`. Comma-separated values; an investigation matches any of them.
   * @type string
   */
  filterSignalSource?: string;
  /**
   * Only investigations whose signal has all of these tags, written `key:value`. Comma-separated values; an
   * investigation must have every one of them.
   * @type string
   */
  filterTags?: string;
  /**
   * Only investigations whose signal has all of these entities. Write each entity as `attribute:value`, matching the
   * values returned by the count endpoint with `field=entity`. Comma-separated values; an investigation must have
   * every one of them.
   * @type string
   */
  filterEntity?: string;
  /**
   * Sort field, prefixed with `-` for descending: `updated_at`, `severity`, `verdict`, `rule_id`, or `signal_title`.
   * Defaults to `-updated_at`. `verdict` sorts by severity (`benign`, `suspicious`, `malicious`), so `-verdict` puts
   * `malicious` first.
   * @type string
   */
  sort?: string;
  /**
   * Page number, starting at 1.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of investigations per page.
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiListSecurityAgentSituationalKnowledgeRequest {
  /**
   * Filter entries by status (`enabled`, `disabled`, or `pending_approval`).
   * Comma-separated values match any listed status.
   * @type string
   */
  filterStatus?: string;
  /**
   * Filter entries that include the specified tag. Searches at most 1,000 entries; a broader search returns `400 Bad Request`.
   * @type string
   */
  filterTag?: string;
  /**
   * Full-text search query across title and content (maximum 256 bytes).
   * @type string
   */
  filterQuery?: string;
  /**
   * Zero-indexed page number.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of situational knowledge entries per page (between 1 and 50).
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiListSecurityAgentSituationalKnowledgeVersionsRequest {
  /**
   * UUID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
  /**
   * Zero-indexed page number.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of versions per page (between 1 and 50).
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiRemoveSecurityAgentOutreachPolicyDomainRequest {
  /**
   * The allowed email domain to remove, for example `example.com`. Case-insensitive.
   * @type string
   */
  domain: string;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentGlobalKnowledgeRequest {
  /**
   * The new global knowledge content.
   * @type SecurityAgentGlobalKnowledgeUpdateRequest
   */
  body: SecurityAgentGlobalKnowledgeUpdateRequest;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentGuidanceRequest {
  /**
   * UUID of the guidance entry.
   * @type string
   */
  guidanceId: string;
  /**
   * Fields to update on the guidance entry.
   * @type SecurityAgentGuidanceUpdateRequest
   */
  body: SecurityAgentGuidanceUpdateRequest;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentOutreachModeRequest {
  /**
   * The new outreach mode.
   * @type SecurityAgentOutreachModeUpdateRequest
   */
  body: SecurityAgentOutreachModeUpdateRequest;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentOutreachPolicyRulesRequest {
  /**
   * The rules to upsert.
   * @type SecurityAgentOutreachRulesUpdateRequest
   */
  body: SecurityAgentOutreachRulesUpdateRequest;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentSituationalKnowledgeRequest {
  /**
   * UUID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
  /**
   * Fields to update on the situational knowledge entry.
   * @type SecurityAgentSituationalKnowledgeUpdateRequest
   */
  body: SecurityAgentSituationalKnowledgeUpdateRequest;
}

export class BitsSecurityAnalystApi {
  private requestFactory: BitsSecurityAnalystApiRequestFactory;
  private responseProcessor: BitsSecurityAnalystApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: BitsSecurityAnalystApiRequestFactory,
    responseProcessor?: BitsSecurityAnalystApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new BitsSecurityAnalystApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new BitsSecurityAnalystApiResponseProcessor(configuration);
  }

  /**
   * Add one allowed email domain. User outreach is only sent to users whose email domain is allowed. The
   * domain must be a fully qualified domain name, like `example.com`; it is lowercased before being stored.
   * An organization can allow at most 20 domains.
   * @param param The request object
   */
  public addSecurityAgentOutreachPolicyDomain(
    param: BitsSecurityAnalystApiAddSecurityAgentOutreachPolicyDomainRequest,
    options?: Configuration
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.addSecurityAgentOutreachPolicyDomain(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.addSecurityAgentOutreachPolicyDomain(
            responseContext
          );
        });
    });
  }

  /**
   * Count completed Bits Security Analyst investigations by the values of one field. Buckets are sorted by
   * ascending count. With `field=entity` or `field=signal_source`, an investigation counts in the bucket of
   * each of its entities or sources.
   * @param param The request object
   */
  public countSecurityAgentInvestigations(
    param: BitsSecurityAnalystApiCountSecurityAgentInvestigationsRequest,
    options?: Configuration
  ): Promise<SecurityAgentInvestigationCountsResponse> {
    const requestContextPromise =
      this.requestFactory.countSecurityAgentInvestigations(
        param.field,
        param.filterTitle,
        param.filterFrom,
        param.filterTo,
        param.filterVerdict,
        param.filterRuleId,
        param.filterRuleType,
        param.filterSignalSeverity,
        param.filterSignalSource,
        param.filterTags,
        param.filterEntity,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.countSecurityAgentInvestigations(
            responseContext
          );
        });
    });
  }

  /**
   * Create a Bits Security Analyst guidance entry (playbook or standard operating procedure).
   * `content` is capped at 30,000 Unicode characters, `name` is capped at 200 bytes and must be
   * unique within the organization, and `tags` accepts at most 20 `key:value` or `key:*` scopes
   * (60 bytes each), stored in lowercase. An organization can have at most 5 enabled unscoped (empty `tags`) guidance entries;
   * creating another returns `409 Conflict`.
   *
   * **Note**: Bits Security Analyst uses guidance entries during investigations only when playbooks are enabled
   * for your organization. To enable playbooks, contact [Datadog support](https://docs.datadoghq.com/help/).
   * @param param The request object
   */
  public createSecurityAgentGuidance(
    param: BitsSecurityAnalystApiCreateSecurityAgentGuidanceRequest,
    options?: Configuration
  ): Promise<SecurityAgentGuidanceResponse> {
    const requestContextPromise =
      this.requestFactory.createSecurityAgentGuidance(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSecurityAgentGuidance(
            responseContext
          );
        });
    });
  }

  /**
   * Create a situational knowledge entry for Bits Security Analyst.
   * Length limits are measured in `UTF-8` bytes: `content` up to 1,000 bytes, `title` up to 200 bytes,
   * at most 20 tags (60 bytes each), and `applicable_datasource` up to 100 bytes.
   * Only `enabled` and `disabled` statuses are accepted on creation (defaults to `enabled`).
   * @param param The request object
   */
  public createSecurityAgentSituationalKnowledge(
    param: BitsSecurityAnalystApiCreateSecurityAgentSituationalKnowledgeRequest,
    options?: Configuration
  ): Promise<SecurityAgentSituationalKnowledgeResponse> {
    const requestContextPromise =
      this.requestFactory.createSecurityAgentSituationalKnowledge(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSecurityAgentSituationalKnowledge(
            responseContext
          );
        });
    });
  }

  /**
   * Soft-delete a Bits Security Analyst guidance entry by ID.
   *
   * **Note**: Bits Security Analyst uses guidance entries during investigations only when playbooks are enabled
   * for your organization. To enable playbooks, contact [Datadog support](https://docs.datadoghq.com/help/).
   * @param param The request object
   */
  public deleteSecurityAgentGuidance(
    param: BitsSecurityAnalystApiDeleteSecurityAgentGuidanceRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteSecurityAgentGuidance(
        param.guidanceId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteSecurityAgentGuidance(
            responseContext
          );
        });
    });
  }

  /**
   * Soft-delete a situational knowledge entry by ID.
   * Works on `enabled`, `disabled`, and `pending_approval` entries (rejecting AI-suggested memories).
   * @param param The request object
   */
  public deleteSecurityAgentSituationalKnowledge(
    param: BitsSecurityAnalystApiDeleteSecurityAgentSituationalKnowledgeRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteSecurityAgentSituationalKnowledge(
        param.knowledgeId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteSecurityAgentSituationalKnowledge(
            responseContext
          );
        });
    });
  }

  /**
   * Get the organization's global knowledge document for Bits Security Analyst.
   * An organization that has never saved global knowledge returns an empty `content` string with `version` set to `0`.
   * @param param The request object
   */
  public getSecurityAgentGlobalKnowledge(
    options?: Configuration
  ): Promise<SecurityAgentGlobalKnowledgeResponse> {
    const requestContextPromise =
      this.requestFactory.getSecurityAgentGlobalKnowledge(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentGlobalKnowledge(
            responseContext
          );
        });
    });
  }

  /**
   * Get a single Bits Security Analyst guidance entry by its ID.
   *
   * **Note**: Bits Security Analyst uses guidance entries during investigations only when playbooks are enabled
   * for your organization. To enable playbooks, contact [Datadog support](https://docs.datadoghq.com/help/).
   * @param param The request object
   */
  public getSecurityAgentGuidance(
    param: BitsSecurityAnalystApiGetSecurityAgentGuidanceRequest,
    options?: Configuration
  ): Promise<SecurityAgentGuidanceResponse> {
    const requestContextPromise = this.requestFactory.getSecurityAgentGuidance(
      param.guidanceId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentGuidance(
            responseContext
          );
        });
    });
  }

  /**
   * Get a Bits Security Analyst investigation by its ID, with its verdict, conclusion, evidence, steps, and
   * response suggestions. While the investigation is running, the response has a `Retry-After` header.
   * @param param The request object
   */
  public getSecurityAgentInvestigation(
    param: BitsSecurityAnalystApiGetSecurityAgentInvestigationRequest,
    options?: Configuration
  ): Promise<SecurityAgentInvestigationResponse> {
    const requestContextPromise =
      this.requestFactory.getSecurityAgentInvestigation(
        param.investigationId,
        param.fieldsInvestigations,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentInvestigation(
            responseContext
          );
        });
    });
  }

  /**
   * Get the organization's user outreach policy for Bits Security Analyst: the outreach mode, the per-rule
   * automation state, the allowed email domains that user outreach can be sent to, and, for the caller, domains
   * that could be allowed next.
   * @param param The request object
   */
  public getSecurityAgentOutreachPolicy(
    options?: Configuration
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.getSecurityAgentOutreachPolicy(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentOutreachPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Get a single situational knowledge entry by its ID, including its current `version` and `provenance`.
   * If pending suggestions are not enabled for your organization, a `pending_approval` entry returns `404 Not Found`.
   * @param param The request object
   */
  public getSecurityAgentSituationalKnowledge(
    param: BitsSecurityAnalystApiGetSecurityAgentSituationalKnowledgeRequest,
    options?: Configuration
  ): Promise<SecurityAgentSituationalKnowledgeResponse> {
    const requestContextPromise =
      this.requestFactory.getSecurityAgentSituationalKnowledge(
        param.knowledgeId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentSituationalKnowledge(
            responseContext
          );
        });
    });
  }

  /**
   * List the append-only version history of the organization's global knowledge document, ordered newest first.
   * `meta.page.total_filtered_count` is the total number of saved versions across all pages.
   * @param param The request object
   */
  public listSecurityAgentGlobalKnowledgeVersions(
    param: BitsSecurityAnalystApiListSecurityAgentGlobalKnowledgeVersionsRequest = {},
    options?: Configuration
  ): Promise<SecurityAgentGlobalKnowledgeVersionsResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentGlobalKnowledgeVersions(
        param.pageNumber,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentGlobalKnowledgeVersions(
            responseContext
          );
        });
    });
  }

  /**
   * List Bits Security Analyst guidance entries (playbooks and standard operating procedures).
   * Supports filtering by status, tag, and full-text query, with zero-indexed offset pagination.
   * `meta.page.total_filtered_count` is the total number of matching guidance entries across all pages.
   *
   * **Note**: Bits Security Analyst uses guidance entries during investigations only when playbooks are enabled
   * for your organization. To enable playbooks, contact [Datadog support](https://docs.datadoghq.com/help/).
   * @param param The request object
   */
  public listSecurityAgentGuidance(
    param: BitsSecurityAnalystApiListSecurityAgentGuidanceRequest = {},
    options?: Configuration
  ): Promise<SecurityAgentGuidanceListResponse> {
    const requestContextPromise = this.requestFactory.listSecurityAgentGuidance(
      param.filterStatus,
      param.filterTag,
      param.filterQuery,
      param.pageNumber,
      param.pageSize,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentGuidance(
            responseContext
          );
        });
    });
  }

  /**
   * List the append-only version history of a Bits Security Analyst guidance entry, ordered newest first.
   * `meta.page.total_filtered_count` is the total number of versions across all pages.
   *
   * **Note**: Bits Security Analyst uses guidance entries during investigations only when playbooks are enabled
   * for your organization. To enable playbooks, contact [Datadog support](https://docs.datadoghq.com/help/).
   * @param param The request object
   */
  public listSecurityAgentGuidanceVersions(
    param: BitsSecurityAnalystApiListSecurityAgentGuidanceVersionsRequest,
    options?: Configuration
  ): Promise<SecurityAgentGuidanceVersionsResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentGuidanceVersions(
        param.guidanceId,
        param.pageNumber,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentGuidanceVersions(
            responseContext
          );
        });
    });
  }

  /**
   * List Bits Security Analyst investigations.
   *
   * Without `filter[signal_id]`, returns the latest investigation of each signal, filtered, sorted, and paginated.
   * With `filter[signal_id]`, returns every investigation of that signal, newest first. When the signal has no
   * investigation, the first page carries `meta.reason`, which says why.
   * @param param The request object
   */
  public listSecurityAgentInvestigations(
    param: BitsSecurityAnalystApiListSecurityAgentInvestigationsRequest = {},
    options?: Configuration
  ): Promise<SecurityAgentInvestigationsListResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentInvestigations(
        param.filterSignalId,
        param.filterTitle,
        param.filterFrom,
        param.filterTo,
        param.filterVerdict,
        param.filterState,
        param.filterRuleId,
        param.filterRuleType,
        param.filterSignalSeverity,
        param.filterSignalSource,
        param.filterTags,
        param.filterEntity,
        param.sort,
        param.pageNumber,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentInvestigations(
            responseContext
          );
        });
    });
  }

  /**
   * List situational knowledge entries and AI-suggested memories for Bits Security Analyst.
   * Supports filtering by status, tag, and full-text query, with zero-indexed offset pagination.
   * `meta.page.total_filtered_count` is the total number of matching entries across all pages.
   * `filter[tag]` searches at most 1,000 entries and returns `400 Bad Request` when more would need to be searched;
   * narrow the request with `filter[query]` or `filter[status]`.
   * If pending suggestions are not enabled for your organization, the list omits `pending_approval` entries and
   * does not count them.
   * @param param The request object
   */
  public listSecurityAgentSituationalKnowledge(
    param: BitsSecurityAnalystApiListSecurityAgentSituationalKnowledgeRequest = {},
    options?: Configuration
  ): Promise<SecurityAgentSituationalKnowledgeListResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentSituationalKnowledge(
        param.filterStatus,
        param.filterTag,
        param.filterQuery,
        param.pageNumber,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentSituationalKnowledge(
            responseContext
          );
        });
    });
  }

  /**
   * List the append-only version history of a situational knowledge entry, ordered newest first.
   * `meta.page.total_filtered_count` is the total number of versions across all pages.
   * If pending suggestions are not enabled for your organization, a `pending_approval` entry returns `404 Not Found`.
   * @param param The request object
   */
  public listSecurityAgentSituationalKnowledgeVersions(
    param: BitsSecurityAnalystApiListSecurityAgentSituationalKnowledgeVersionsRequest,
    options?: Configuration
  ): Promise<SecurityAgentSituationalKnowledgeVersionsResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentSituationalKnowledgeVersions(
        param.knowledgeId,
        param.pageNumber,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentSituationalKnowledgeVersions(
            responseContext
          );
        });
    });
  }

  /**
   * Remove one allowed email domain, by its name.
   * @param param The request object
   */
  public removeSecurityAgentOutreachPolicyDomain(
    param: BitsSecurityAnalystApiRemoveSecurityAgentOutreachPolicyDomainRequest,
    options?: Configuration
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.removeSecurityAgentOutreachPolicyDomain(
        param.domain,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.removeSecurityAgentOutreachPolicyDomain(
            responseContext
          );
        });
    });
  }

  /**
   * Update the organization's global knowledge document for Bits Security Analyst by appending a new version.
   * The `content` field is capped at 10,000 bytes (`UTF-8` byte length). Passing an empty string clears the document.
   * @param param The request object
   */
  public updateSecurityAgentGlobalKnowledge(
    param: BitsSecurityAnalystApiUpdateSecurityAgentGlobalKnowledgeRequest,
    options?: Configuration
  ): Promise<SecurityAgentGlobalKnowledgeResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityAgentGlobalKnowledge(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentGlobalKnowledge(
            responseContext
          );
        });
    });
  }

  /**
   * Update an existing Bits Security Analyst guidance entry by appending a new version.
   * Provide `expected_version` for optimistic concurrency control; a mismatch returns `409 Conflict`.
   *
   * **Note**: Bits Security Analyst uses guidance entries during investigations only when playbooks are enabled
   * for your organization. To enable playbooks, contact [Datadog support](https://docs.datadoghq.com/help/).
   * @param param The request object
   */
  public updateSecurityAgentGuidance(
    param: BitsSecurityAnalystApiUpdateSecurityAgentGuidanceRequest,
    options?: Configuration
  ): Promise<SecurityAgentGuidanceResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityAgentGuidance(
        param.guidanceId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentGuidance(
            responseContext
          );
        });
    });
  }

  /**
   * Set the organization's outreach mode: `off` (no user outreach), `manual` (outreach is only sent when an
   * analyst triggers it), or `automated` (rules with outreach enabled auto-send automated interviews to users
   * whose email domain is allowed).
   * @param param The request object
   */
  public updateSecurityAgentOutreachMode(
    param: BitsSecurityAnalystApiUpdateSecurityAgentOutreachModeRequest,
    options?: Configuration
  ): Promise<SecurityAgentOutreachModeResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityAgentOutreachMode(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentOutreachMode(
            responseContext
          );
        });
    });
  }

  /**
   * Upsert the outreach automation state of detection rules. Each rule in the request gets the given state;
   * rules not in the request keep their state. A rule with `is_enabled: true` auto-sends automated interviews
   * in `automated` mode.
   * @param param The request object
   */
  public updateSecurityAgentOutreachPolicyRules(
    param: BitsSecurityAnalystApiUpdateSecurityAgentOutreachPolicyRulesRequest,
    options?: Configuration
  ): Promise<SecurityAgentOutreachPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityAgentOutreachPolicyRules(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentOutreachPolicyRules(
            responseContext
          );
        });
    });
  }

  /**
   * Update an existing situational knowledge entry by appending a new version.
   * Setting `status` to `enabled` on a `pending_approval` entry approves the AI-suggested memory; approving
   * requires `expected_version`, and an approval without it returns `400 Bad Request`.
   * Provide `expected_version` for optimistic concurrency control; a mismatch returns `409 Conflict`.
   * Omitted fields are left unchanged. Pass `null` for `expires_at` or `applicable_datasource` to clear it.
   * If pending suggestions are not enabled for your organization, a `pending_approval` entry returns `404 Not Found`.
   * @param param The request object
   */
  public updateSecurityAgentSituationalKnowledge(
    param: BitsSecurityAnalystApiUpdateSecurityAgentSituationalKnowledgeRequest,
    options?: Configuration
  ): Promise<SecurityAgentSituationalKnowledgeResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityAgentSituationalKnowledge(
        param.knowledgeId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentSituationalKnowledge(
            responseContext
          );
        });
    });
  }
}

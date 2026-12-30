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
import { SecurityAgentIntegrationConnectionListResponse } from "../models/SecurityAgentIntegrationConnectionListResponse";
import { SecurityAgentIntegrationConnectionResponse } from "../models/SecurityAgentIntegrationConnectionResponse";
import { SecurityAgentIntegrationConnectionUpdateRequest } from "../models/SecurityAgentIntegrationConnectionUpdateRequest";
import { SecurityAgentInvestigationCountField } from "../models/SecurityAgentInvestigationCountField";
import { SecurityAgentInvestigationCountsResponse } from "../models/SecurityAgentInvestigationCountsResponse";
import { SecurityAgentInvestigationCreateRequest } from "../models/SecurityAgentInvestigationCreateRequest";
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
import { SecurityAgentSituationalKnowledgeSort } from "../models/SecurityAgentSituationalKnowledgeSort";
import { SecurityAgentSituationalKnowledgeStatus } from "../models/SecurityAgentSituationalKnowledgeStatus";
import { SecurityAgentSituationalKnowledgeUpdateRequest } from "../models/SecurityAgentSituationalKnowledgeUpdateRequest";
import { SecurityAgentSkillCreateRequest } from "../models/SecurityAgentSkillCreateRequest";
import { SecurityAgentSkillListResponse } from "../models/SecurityAgentSkillListResponse";
import { SecurityAgentSkillResponse } from "../models/SecurityAgentSkillResponse";
import { SecurityAgentSkillStatus } from "../models/SecurityAgentSkillStatus";
import { SecurityAgentSkillUpdateRequest } from "../models/SecurityAgentSkillUpdateRequest";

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

  public async createSecurityAgentInvestigation(
    body: SecurityAgentInvestigationCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createSecurityAgentInvestigation");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/investigations";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.createSecurityAgentInvestigation")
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
        "SecurityAgentInvestigationCreateRequest",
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

  public async createSecurityAgentSkill(
    body: SecurityAgentSkillCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createSecurityAgentSkill");
    }

    // Path Params
    const localVarPath = "/api/v2/security_monitoring/security_agent/skills";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.createSecurityAgentSkill")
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
      ObjectSerializer.serialize(body, "SecurityAgentSkillCreateRequest", ""),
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

  public async deleteSecurityAgentIntegrationConnection(
    source: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'source' is not null or undefined
    if (source === null || source === undefined) {
      throw new RequiredError(
        "source",
        "deleteSecurityAgentIntegrationConnection"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/integration_connections/{source}".replace(
        "{source}",
        encodeURIComponent(String(source))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.deleteSecurityAgentIntegrationConnection"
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

  public async deleteSecurityAgentSituationalKnowledge(
    knowledgeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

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

  public async deleteSecurityAgentSkill(
    knowledgeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError("knowledgeId", "deleteSecurityAgentSkill");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/skills/{knowledge_id}".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.deleteSecurityAgentSkill")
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

  public async getSecurityAgentIntegrationConnection(
    source: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'source' is not null or undefined
    if (source === null || source === undefined) {
      throw new RequiredError(
        "source",
        "getSecurityAgentIntegrationConnection"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/integration_connections/{source}".replace(
        "{source}",
        encodeURIComponent(String(source))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.getSecurityAgentIntegrationConnection"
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

  public async getSecurityAgentInvestigation(
    investigationId: string,
    fieldsInvestigations?: Array<SecurityAgentInvestigationField>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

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

  public async getSecurityAgentSkill(
    knowledgeId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError("knowledgeId", "getSecurityAgentSkill");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/skills/{knowledge_id}".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.getSecurityAgentSkill")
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

  public async listSecurityAgentIntegrationConnections(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/integration_connections";

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.listSecurityAgentIntegrationConnections"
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
    filterQuery?: string,
    filterStatus?: SecurityAgentSituationalKnowledgeStatus,
    filterId?: Array<string>,
    filterAuthorUuid?: Array<string>,
    filterExpiresBefore?: Date,
    filterExpiresAfter?: Date,
    sort?: SecurityAgentSituationalKnowledgeSort,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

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
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(
          filterStatus,
          "SecurityAgentSituationalKnowledgeStatus",
          ""
        ),
        ""
      );
    }
    if (filterId !== undefined) {
      requestContext.setQueryParam(
        "filter[id]",
        ObjectSerializer.serialize(filterId, "Array<string>", ""),
        "multi"
      );
    }
    if (filterAuthorUuid !== undefined) {
      requestContext.setQueryParam(
        "filter[author_uuid]",
        ObjectSerializer.serialize(filterAuthorUuid, "Array<string>", ""),
        "multi"
      );
    }
    if (filterExpiresBefore !== undefined) {
      requestContext.setQueryParam(
        "filter[expires_before]",
        ObjectSerializer.serialize(filterExpiresBefore, "Date", "date-time"),
        ""
      );
    }
    if (filterExpiresAfter !== undefined) {
      requestContext.setQueryParam(
        "filter[expires_after]",
        ObjectSerializer.serialize(filterExpiresAfter, "Date", "date-time"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(
          sort,
          "SecurityAgentSituationalKnowledgeSort",
          ""
        ),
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

  public async listSecurityAgentSkills(
    filterStatus?: SecurityAgentSkillStatus,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/security_monitoring/security_agent/skills";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.listSecurityAgentSkills")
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
        ObjectSerializer.serialize(
          filterStatus,
          "SecurityAgentSkillStatus",
          ""
        ),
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

  public async updateSecurityAgentIntegrationConnection(
    source: string,
    body: SecurityAgentIntegrationConnectionUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'source' is not null or undefined
    if (source === null || source === undefined) {
      throw new RequiredError(
        "source",
        "updateSecurityAgentIntegrationConnection"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError(
        "body",
        "updateSecurityAgentIntegrationConnection"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/integration_connections/{source}".replace(
        "{source}",
        encodeURIComponent(String(source))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.BitsSecurityAnalystApi.updateSecurityAgentIntegrationConnection"
      )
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
        "SecurityAgentIntegrationConnectionUpdateRequest",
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

  public async updateSecurityAgentSkill(
    knowledgeId: string,
    body: SecurityAgentSkillUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'knowledgeId' is not null or undefined
    if (knowledgeId === null || knowledgeId === undefined) {
      throw new RequiredError("knowledgeId", "updateSecurityAgentSkill");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSecurityAgentSkill");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/security_agent/skills/{knowledge_id}".replace(
        "{knowledge_id}",
        encodeURIComponent(String(knowledgeId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsSecurityAnalystApi.updateSecurityAgentSkill")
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
      ObjectSerializer.serialize(body, "SecurityAgentSkillUpdateRequest", ""),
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
   * @params response Response returned by the server for a request to createSecurityAgentInvestigation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSecurityAgentInvestigation(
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
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422 ||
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
   * @params response Response returned by the server for a request to createSecurityAgentSkill
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSecurityAgentSkill(
    response: ResponseContext
  ): Promise<SecurityAgentSkillResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: SecurityAgentSkillResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillResponse;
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
      const body: SecurityAgentSkillResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillResponse;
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
   * @params response Response returned by the server for a request to deleteSecurityAgentIntegrationConnection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteSecurityAgentIntegrationConnection(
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
   * @params response Response returned by the server for a request to deleteSecurityAgentSkill
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteSecurityAgentSkill(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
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
   * @params response Response returned by the server for a request to getSecurityAgentIntegrationConnection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentIntegrationConnection(
    response: ResponseContext
  ): Promise<SecurityAgentIntegrationConnectionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentIntegrationConnectionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentIntegrationConnectionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentIntegrationConnectionResponse;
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
      const body: SecurityAgentIntegrationConnectionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentIntegrationConnectionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentIntegrationConnectionResponse;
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
   * @params response Response returned by the server for a request to getSecurityAgentSkill
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityAgentSkill(
    response: ResponseContext
  ): Promise<SecurityAgentSkillResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSkillResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillResponse;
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
      const body: SecurityAgentSkillResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillResponse;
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
   * @params response Response returned by the server for a request to listSecurityAgentIntegrationConnections
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentIntegrationConnections(
    response: ResponseContext
  ): Promise<SecurityAgentIntegrationConnectionListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentIntegrationConnectionListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentIntegrationConnectionListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentIntegrationConnectionListResponse;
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
      const body: SecurityAgentIntegrationConnectionListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentIntegrationConnectionListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentIntegrationConnectionListResponse;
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
   * @params response Response returned by the server for a request to listSecurityAgentSkills
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityAgentSkills(
    response: ResponseContext
  ): Promise<SecurityAgentSkillListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSkillListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillListResponse;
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
      const body: SecurityAgentSkillListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillListResponse;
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
   * @params response Response returned by the server for a request to updateSecurityAgentIntegrationConnection
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentIntegrationConnection(
    response: ResponseContext
  ): Promise<SecurityAgentIntegrationConnectionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentIntegrationConnectionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentIntegrationConnectionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentIntegrationConnectionResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 422 ||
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
      const body: SecurityAgentIntegrationConnectionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SecurityAgentIntegrationConnectionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SecurityAgentIntegrationConnectionResponse;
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
      response.httpStatusCode === 422 ||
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
   * @params response Response returned by the server for a request to updateSecurityAgentSkill
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityAgentSkill(
    response: ResponseContext
  ): Promise<SecurityAgentSkillResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SecurityAgentSkillResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422 ||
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
      const body: SecurityAgentSkillResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SecurityAgentSkillResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SecurityAgentSkillResponse;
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

export interface BitsSecurityAnalystApiCreateSecurityAgentInvestigationRequest {
  /**
   * @type SecurityAgentInvestigationCreateRequest
   */
  body: SecurityAgentInvestigationCreateRequest;
}

export interface BitsSecurityAnalystApiCreateSecurityAgentSituationalKnowledgeRequest {
  /**
   * The entry to create.
   * @type SecurityAgentSituationalKnowledgeCreateRequest
   */
  body: SecurityAgentSituationalKnowledgeCreateRequest;
}

export interface BitsSecurityAnalystApiCreateSecurityAgentSkillRequest {
  /**
   * The skill to create.
   * @type SecurityAgentSkillCreateRequest
   */
  body: SecurityAgentSkillCreateRequest;
}

export interface BitsSecurityAnalystApiDeleteSecurityAgentIntegrationConnectionRequest {
  /**
   * The external tool. You can set a connection for `aws`, `azure`, `cloudflare`, `crowdstrike`, `gcp`, `github`,
   * `gitlab`, `googleworkspace`, `kubernetes`, `okta`, and `sentinelone`.
   * @type string
   */
  source: string;
}

export interface BitsSecurityAnalystApiDeleteSecurityAgentSituationalKnowledgeRequest {
  /**
   * The ID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
}

export interface BitsSecurityAnalystApiDeleteSecurityAgentSkillRequest {
  /**
   * The ID of the skill.
   * @type string
   */
  knowledgeId: string;
}

export interface BitsSecurityAnalystApiGetSecurityAgentIntegrationConnectionRequest {
  /**
   * The external tool. You can set a connection for `aws`, `azure`, `cloudflare`, `crowdstrike`, `gcp`, `github`,
   * `gitlab`, `googleworkspace`, `kubernetes`, `okta`, and `sentinelone`.
   * @type string
   */
  source: string;
}

export interface BitsSecurityAnalystApiGetSecurityAgentInvestigationRequest {
  /**
   * The ID of the investigation, as returned by the list.
   * @type string
   */
  investigationId: string;
  /**
   * Attributes to return, comma-separated. Defaults to every attribute except `verdict_reasoning`,
   * `step_details`, `process_lineage`, and `context_knowledge`, which are only returned when requested.
   * @type Array<SecurityAgentInvestigationField>
   */
  fieldsInvestigations?: Array<SecurityAgentInvestigationField>;
}

export interface BitsSecurityAnalystApiGetSecurityAgentSituationalKnowledgeRequest {
  /**
   * The ID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
}

export interface BitsSecurityAnalystApiGetSecurityAgentSkillRequest {
  /**
   * The ID of the skill.
   * @type string
   */
  knowledgeId: string;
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
   * Keyword filter on title and content, at most 256 characters. An empty value returns `400`. A whitespace-only
   * value is read as no keyword filter.
   * @type string
   */
  filterQuery?: string;
  /**
   * Only return entries with this status.
   * @type SecurityAgentSituationalKnowledgeStatus
   */
  filterStatus?: SecurityAgentSituationalKnowledgeStatus;
  /**
   * Only return the entries with these IDs. Repeat the parameter for several entries, at most 100. An empty value returns `400`.
   * @type Array<string>
   */
  filterId?: Array<string>;
  /**
   * Only return entries whose current version was saved by one of these users. Repeat the parameter for several users, at most 100. An empty value returns `400`.
   * @type Array<string>
   */
  filterAuthorUuid?: Array<string>;
  /**
   * Only return entries that expire before this time. Entries that never expire are left out.
   * @type Date
   */
  filterExpiresBefore?: Date;
  /**
   * Only return entries that expire at or after this time, and entries that never expire.
   * @type Date
   */
  filterExpiresAfter?: Date;
  /**
   * Sort field, prefixed with `-` for descending. `title` sorts by title, or by content for entries without a
   * title.
   * @type SecurityAgentSituationalKnowledgeSort
   */
  sort?: SecurityAgentSituationalKnowledgeSort;
  /**
   * Page number, starting at 1.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of entries per page, at most 50. Larger values return `400`.
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface BitsSecurityAnalystApiListSecurityAgentSkillsRequest {
  /**
   * Only return skills with this status.
   * @type SecurityAgentSkillStatus
   */
  filterStatus?: SecurityAgentSkillStatus;
  /**
   * Page number, starting at 1.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Number of skills per page, at most 50. Larger values return `400`.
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
   * The new global knowledge.
   * @type SecurityAgentGlobalKnowledgeUpdateRequest
   */
  body: SecurityAgentGlobalKnowledgeUpdateRequest;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentIntegrationConnectionRequest {
  /**
   * The external tool. You can set a connection for `aws`, `azure`, `cloudflare`, `crowdstrike`, `gcp`, `github`,
   * `gitlab`, `googleworkspace`, `kubernetes`, `okta`, and `sentinelone`.
   * @type string
   */
  source: string;
  /**
   * The connection to use.
   * @type SecurityAgentIntegrationConnectionUpdateRequest
   */
  body: SecurityAgentIntegrationConnectionUpdateRequest;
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
   * The ID of the situational knowledge entry.
   * @type string
   */
  knowledgeId: string;
  /**
   * The new entry.
   * @type SecurityAgentSituationalKnowledgeUpdateRequest
   */
  body: SecurityAgentSituationalKnowledgeUpdateRequest;
}

export interface BitsSecurityAnalystApiUpdateSecurityAgentSkillRequest {
  /**
   * The ID of the skill.
   * @type string
   */
  knowledgeId: string;
  /**
   * The new skill.
   * @type SecurityAgentSkillUpdateRequest
   */
  body: SecurityAgentSkillUpdateRequest;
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
   * Start a Bits Security Analyst investigation of a signal, or get its investigation if it already has one.
   *
   * If the signal already has an investigation, in any state, the response has its latest investigation.
   * Otherwise, an investigation starts, and the response has the new investigation in the `investigating` state.
   * Set `rerun` to `true` to start a new investigation of a signal that already has one. If the signal's
   * investigation is still running, the response has that investigation, and no new one starts.
   * While the investigation is `investigating`, the response has a `Retry-After` header.
   * The investigation is available right away from `GET /api/v2/security_monitoring/security_agent/investigations/{investigation_id}`.
   *
   * The response doesn't have the investigation's content: `conclusion`, `signal`, `key_entities`, `key_evidence`,
   * `steps`, and `response_suggestions`. To get these attributes, get the investigation by its ID.
   *
   * This endpoint is rate limited to 30 requests per minute per organization. Every investigation it starts,
   * including a rerun, counts toward the organization's monthly investigation limit. Starting an investigation
   * returns `429` with the code `monthly_limit_reached` after the organization reaches that limit.
   * @param param The request object
   */
  public createSecurityAgentInvestigation(
    param: BitsSecurityAnalystApiCreateSecurityAgentInvestigationRequest,
    options?: Configuration
  ): Promise<SecurityAgentInvestigationResponse> {
    const requestContextPromise =
      this.requestFactory.createSecurityAgentInvestigation(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSecurityAgentInvestigation(
            responseContext
          );
        });
    });
  }

  /**
   * Create a situational knowledge entry (a context entry, shown as Situational Context in Datadog).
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
   * Create a skill (also called a playbook).
   * @param param The request object
   */
  public createSecurityAgentSkill(
    param: BitsSecurityAnalystApiCreateSecurityAgentSkillRequest,
    options?: Configuration
  ): Promise<SecurityAgentSkillResponse> {
    const requestContextPromise = this.requestFactory.createSecurityAgentSkill(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSecurityAgentSkill(
            responseContext
          );
        });
    });
  }

  /**
   * Stop using a connection for an external tool. The connection itself is not deleted. If you can edit it and no
   * other tool uses it, Bits Security Analyst also loses its access to it. Bits Security Analyst no longer investigates
   * the signals of a tool that needs a connection for investigations, such as CrowdStrike or SentinelOne.
   * @param param The request object
   */
  public deleteSecurityAgentIntegrationConnection(
    param: BitsSecurityAnalystApiDeleteSecurityAgentIntegrationConnectionRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteSecurityAgentIntegrationConnection(
        param.source,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteSecurityAgentIntegrationConnection(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a situational knowledge entry (a context entry, shown as Situational Context in Datadog).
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
   * Delete a skill (also called a playbook).
   * @param param The request object
   */
  public deleteSecurityAgentSkill(
    param: BitsSecurityAnalystApiDeleteSecurityAgentSkillRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteSecurityAgentSkill(
      param.knowledgeId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteSecurityAgentSkill(
            responseContext
          );
        });
    });
  }

  /**
   * Get the organization's global knowledge, shown as General Org Context in Datadog: one free-text document that
   * Bits Security Analyst reads in every investigation.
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
   * Get the Action Platform connection that Bits Security Analyst uses for an external tool.
   * @param param The request object
   */
  public getSecurityAgentIntegrationConnection(
    param: BitsSecurityAnalystApiGetSecurityAgentIntegrationConnectionRequest,
    options?: Configuration
  ): Promise<SecurityAgentIntegrationConnectionResponse> {
    const requestContextPromise =
      this.requestFactory.getSecurityAgentIntegrationConnection(
        param.source,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentIntegrationConnection(
            responseContext
          );
        });
    });
  }

  /**
   * Get a Bits Security Analyst investigation by its ID, with its verdict, conclusion, evidence, steps, and
   * response suggestions. To also get the full reasoning behind the verdict, the analysis of each step, the
   * process trees, or the context knowledge the verdict used, request `verdict_reasoning`, `step_details`,
   * `process_lineage`, or `context_knowledge` in `fields[investigations]`. While the investigation is running,
   * the response has a `Retry-After` header.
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
   * Get a situational knowledge entry (a context entry, shown as Situational Context in Datadog) by its ID.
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
   * Get a skill (also called a playbook) by its ID.
   * @param param The request object
   */
  public getSecurityAgentSkill(
    param: BitsSecurityAnalystApiGetSecurityAgentSkillRequest,
    options?: Configuration
  ): Promise<SecurityAgentSkillResponse> {
    const requestContextPromise = this.requestFactory.getSecurityAgentSkill(
      param.knowledgeId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityAgentSkill(responseContext);
        });
    });
  }

  /**
   * List the Action Platform connection that Bits Security Analyst uses for each external tool. A tool with no
   * connection is not in the list.
   * @param param The request object
   */
  public listSecurityAgentIntegrationConnections(
    options?: Configuration
  ): Promise<SecurityAgentIntegrationConnectionListResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentIntegrationConnections(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentIntegrationConnections(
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
   * List the organization's situational knowledge (context entries, shown as Situational Context in Datadog):
   * short notes Bits Security Analyst reads when they apply to an investigation.
   * @param param The request object
   */
  public listSecurityAgentSituationalKnowledge(
    param: BitsSecurityAnalystApiListSecurityAgentSituationalKnowledgeRequest = {},
    options?: Configuration
  ): Promise<SecurityAgentSituationalKnowledgeListResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityAgentSituationalKnowledge(
        param.filterQuery,
        param.filterStatus,
        param.filterId,
        param.filterAuthorUuid,
        param.filterExpiresBefore,
        param.filterExpiresAfter,
        param.sort,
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
   * List the organization's skills: step-by-step guidance, also called playbooks, that Bits
   * Security Analyst follows in the investigations their tags match.
   * @param param The request object
   */
  public listSecurityAgentSkills(
    param: BitsSecurityAnalystApiListSecurityAgentSkillsRequest = {},
    options?: Configuration
  ): Promise<SecurityAgentSkillListResponse> {
    const requestContextPromise = this.requestFactory.listSecurityAgentSkills(
      param.filterStatus,
      param.pageNumber,
      param.pageSize,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityAgentSkills(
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
   * Replace the whole global knowledge document, shown as General Org Context in Datadog. To change part of it,
   * get it first and send the full new text.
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
   * Set the Action Platform connection that Bits Security Analyst uses for an external tool. This replaces the tool's
   * current connection, if it has one.
   *
   * If access to the connection is restricted, this also gives Bits Security Analyst the `resolver` relation in the
   * connection's restriction policy. It removes that relation from the previous connection when no other tool uses it
   * and you can edit that connection. If you manage the policy elsewhere, such as in Terraform, keep the `resolver`
   * relation in it: without it, Bits Security Analyst cannot use the connection.
   *
   * An application key with scopes also needs `connections_read` and `connections_write`.
   * @param param The request object
   */
  public updateSecurityAgentIntegrationConnection(
    param: BitsSecurityAnalystApiUpdateSecurityAgentIntegrationConnectionRequest,
    options?: Configuration
  ): Promise<SecurityAgentIntegrationConnectionResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityAgentIntegrationConnection(
        param.source,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentIntegrationConnection(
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
   * Replace a situational knowledge entry (a context entry, shown as Situational Context in Datadog). The request
   * replaces the whole entry: send `content`, `status`, and the optional attributes to keep, and omit the ones
   * that are unset or that you want to clear. The entry keeps its ID and gets a new version.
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

  /**
   * Replace a skill (also called a playbook). The request replaces the whole skill: send `name`,
   * `content`, `status`, and the tags to keep, and omit `tags` to clear them. The skill keeps its ID and gets
   * a new version.
   * @param param The request object
   */
  public updateSecurityAgentSkill(
    param: BitsSecurityAnalystApiUpdateSecurityAgentSkillRequest,
    options?: Configuration
  ): Promise<SecurityAgentSkillResponse> {
    const requestContextPromise = this.requestFactory.updateSecurityAgentSkill(
      param.knowledgeId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityAgentSkill(
            responseContext
          );
        });
    });
  }
}

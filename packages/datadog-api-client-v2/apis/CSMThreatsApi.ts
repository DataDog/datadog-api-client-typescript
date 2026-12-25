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
  HttpFile,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";

import { APIErrorResponse } from "../models/APIErrorResponse";
import { CloudWorkloadSecurityAgentPoliciesListResponse } from "../models/CloudWorkloadSecurityAgentPoliciesListResponse";
import { CloudWorkloadSecurityAgentPolicyCreateRequest } from "../models/CloudWorkloadSecurityAgentPolicyCreateRequest";
import { CloudWorkloadSecurityAgentPolicyResponse } from "../models/CloudWorkloadSecurityAgentPolicyResponse";
import { CloudWorkloadSecurityAgentPolicyUpdateRequest } from "../models/CloudWorkloadSecurityAgentPolicyUpdateRequest";
import { CloudWorkloadSecurityAgentRuleCreateRequest } from "../models/CloudWorkloadSecurityAgentRuleCreateRequest";
import { CloudWorkloadSecurityAgentRuleResponse } from "../models/CloudWorkloadSecurityAgentRuleResponse";
import { CloudWorkloadSecurityAgentRulesListResponse } from "../models/CloudWorkloadSecurityAgentRulesListResponse";
import { CloudWorkloadSecurityAgentRuleUpdateRequest } from "../models/CloudWorkloadSecurityAgentRuleUpdateRequest";
import { CSMThreatsAgentEvent } from "../models/CSMThreatsAgentEvent";
import { CSMThreatsAgentEventsQueryPageOptions } from "../models/CSMThreatsAgentEventsQueryPageOptions";
import { CSMThreatsAgentEventsResponse } from "../models/CSMThreatsAgentEventsResponse";
import { CSMThreatsAgentEventsSearchRequest } from "../models/CSMThreatsAgentEventsSearchRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class CSMThreatsApiRequestFactory extends BaseAPIRequestFactory {
  public async createCSMThreatsAgentPolicy(
    body: CloudWorkloadSecurityAgentPolicyCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createCSMThreatsAgentPolicy");
    }

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/cws/policy";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.createCSMThreatsAgentPolicy")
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
        "CloudWorkloadSecurityAgentPolicyCreateRequest",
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

  public async createCSMThreatsAgentRule(
    body: CloudWorkloadSecurityAgentRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createCSMThreatsAgentRule");
    }

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/cws/agent_rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.createCSMThreatsAgentRule")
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
        "CloudWorkloadSecurityAgentRuleCreateRequest",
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

  public async deleteCSMThreatsAgentPolicy(
    policyId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'policyId' is not null or undefined
    if (policyId === null || policyId === undefined) {
      throw new RequiredError("policyId", "deleteCSMThreatsAgentPolicy");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/cws/policy/{policy_id}".replace(
        "{policy_id}",
        encodeURIComponent(String(policyId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.deleteCSMThreatsAgentPolicy")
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

  public async deleteCSMThreatsAgentRule(
    agentRuleId: string,
    policyId?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'agentRuleId' is not null or undefined
    if (agentRuleId === null || agentRuleId === undefined) {
      throw new RequiredError("agentRuleId", "deleteCSMThreatsAgentRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/cws/agent_rules/{agent_rule_id}".replace(
        "{agent_rule_id}",
        encodeURIComponent(String(agentRuleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.deleteCSMThreatsAgentRule")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (policyId !== undefined) {
      requestContext.setQueryParam(
        "policy_id",
        ObjectSerializer.serialize(policyId, "string", ""),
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

  public async downloadCSMThreatsPolicy(
    policyIds?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/cws/policy/download";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.downloadCSMThreatsPolicy")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam(
      "Accept",
      "application/zip, application/json"
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (policyIds !== undefined) {
      requestContext.setQueryParam(
        "policy_ids",
        ObjectSerializer.serialize(policyIds, "Array<string>", ""),
        "multi"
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

  public async getCSMThreatsAgentPolicy(
    policyId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'policyId' is not null or undefined
    if (policyId === null || policyId === undefined) {
      throw new RequiredError("policyId", "getCSMThreatsAgentPolicy");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/cws/policy/{policy_id}".replace(
        "{policy_id}",
        encodeURIComponent(String(policyId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.getCSMThreatsAgentPolicy")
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

  public async getCSMThreatsAgentRule(
    agentRuleId: string,
    policyId?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'agentRuleId' is not null or undefined
    if (agentRuleId === null || agentRuleId === undefined) {
      throw new RequiredError("agentRuleId", "getCSMThreatsAgentRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/cws/agent_rules/{agent_rule_id}".replace(
        "{agent_rule_id}",
        encodeURIComponent(String(agentRuleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.getCSMThreatsAgentRule")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (policyId !== undefined) {
      requestContext.setQueryParam(
        "policy_id",
        ObjectSerializer.serialize(policyId, "string", ""),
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

  public async listCSMThreatsAgentPolicies(
    query?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/cws/policy";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.listCSMThreatsAgentPolicies")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (query !== undefined) {
      requestContext.setQueryParam(
        "query",
        ObjectSerializer.serialize(query, "string", ""),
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

  public async listCSMThreatsAgentRules(
    policyId?: string,
    query?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/remote_config/products/cws/agent_rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.listCSMThreatsAgentRules")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (policyId !== undefined) {
      requestContext.setQueryParam(
        "policy_id",
        ObjectSerializer.serialize(policyId, "string", ""),
        ""
      );
    }
    if (query !== undefined) {
      requestContext.setQueryParam(
        "query",
        ObjectSerializer.serialize(query, "string", ""),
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

  public async searchCSMThreatsAgentEvents(
    body?: CSMThreatsAgentEventsSearchRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath =
      "/api/v2/security_monitoring/cloud_workload_security/agent_events/search";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.searchCSMThreatsAgentEvents")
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
        "CSMThreatsAgentEventsSearchRequest",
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

  public async updateCSMThreatsAgentPolicy(
    policyId: string,
    body: CloudWorkloadSecurityAgentPolicyUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'policyId' is not null or undefined
    if (policyId === null || policyId === undefined) {
      throw new RequiredError("policyId", "updateCSMThreatsAgentPolicy");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateCSMThreatsAgentPolicy");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/cws/policy/{policy_id}".replace(
        "{policy_id}",
        encodeURIComponent(String(policyId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.updateCSMThreatsAgentPolicy")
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
        "CloudWorkloadSecurityAgentPolicyUpdateRequest",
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

  public async updateCSMThreatsAgentRule(
    agentRuleId: string,
    body: CloudWorkloadSecurityAgentRuleUpdateRequest,
    policyId?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'agentRuleId' is not null or undefined
    if (agentRuleId === null || agentRuleId === undefined) {
      throw new RequiredError("agentRuleId", "updateCSMThreatsAgentRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateCSMThreatsAgentRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/remote_config/products/cws/agent_rules/{agent_rule_id}".replace(
        "{agent_rule_id}",
        encodeURIComponent(String(agentRuleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CSMThreatsApi.updateCSMThreatsAgentRule")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (policyId !== undefined) {
      requestContext.setQueryParam(
        "policy_id",
        ObjectSerializer.serialize(policyId, "string", ""),
        ""
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "CloudWorkloadSecurityAgentRuleUpdateRequest",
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

export class CSMThreatsApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createCSMThreatsAgentPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createCSMThreatsAgentPolicy(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: CloudWorkloadSecurityAgentPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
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
      const body: CloudWorkloadSecurityAgentPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPolicyResponse;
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
   * @params response Response returned by the server for a request to createCSMThreatsAgentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createCSMThreatsAgentRule(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRuleResponse;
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
      const body: CloudWorkloadSecurityAgentRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRuleResponse;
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
   * @params response Response returned by the server for a request to deleteCSMThreatsAgentPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteCSMThreatsAgentPolicy(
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
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 423 || response.httpStatusCode === 429) {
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
   * @params response Response returned by the server for a request to deleteCSMThreatsAgentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteCSMThreatsAgentRule(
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
   * @params response Response returned by the server for a request to downloadCSMThreatsPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async downloadCSMThreatsPolicy(
    response: ResponseContext
  ): Promise<HttpFile> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: HttpFile = (await response.getBodyAsFile()) as HttpFile;
      return body;
    }
    if (response.httpStatusCode === 403 || response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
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
      const body: HttpFile =
        (await response.getBodyAsFile()) as any as HttpFile;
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
   * @params response Response returned by the server for a request to getCSMThreatsAgentPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getCSMThreatsAgentPolicy(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPolicyResponse;
      return body;
    }
    if (response.httpStatusCode === 403 || response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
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
      const body: CloudWorkloadSecurityAgentPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPolicyResponse;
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
   * @params response Response returned by the server for a request to getCSMThreatsAgentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getCSMThreatsAgentRule(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRuleResponse;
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
      const body: CloudWorkloadSecurityAgentRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRuleResponse;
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
   * @params response Response returned by the server for a request to listCSMThreatsAgentPolicies
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listCSMThreatsAgentPolicies(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentPoliciesListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentPoliciesListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPoliciesListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPoliciesListResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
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
      const body: CloudWorkloadSecurityAgentPoliciesListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPoliciesListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPoliciesListResponse;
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
   * @params response Response returned by the server for a request to listCSMThreatsAgentRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listCSMThreatsAgentRules(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentRulesListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentRulesListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRulesListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRulesListResponse;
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
      const body: CloudWorkloadSecurityAgentRulesListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRulesListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRulesListResponse;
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
   * @params response Response returned by the server for a request to searchCSMThreatsAgentEvents
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async searchCSMThreatsAgentEvents(
    response: ResponseContext
  ): Promise<CSMThreatsAgentEventsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CSMThreatsAgentEventsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CSMThreatsAgentEventsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CSMThreatsAgentEventsResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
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
      const body: CSMThreatsAgentEventsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CSMThreatsAgentEventsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CSMThreatsAgentEventsResponse;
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
   * @params response Response returned by the server for a request to updateCSMThreatsAgentPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateCSMThreatsAgentPolicy(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPolicyResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 423 || response.httpStatusCode === 429) {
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
      const body: CloudWorkloadSecurityAgentPolicyResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentPolicyResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentPolicyResponse;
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
   * @params response Response returned by the server for a request to updateCSMThreatsAgentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateCSMThreatsAgentRule(
    response: ResponseContext
  ): Promise<CloudWorkloadSecurityAgentRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudWorkloadSecurityAgentRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 423 ||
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
      const body: CloudWorkloadSecurityAgentRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudWorkloadSecurityAgentRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudWorkloadSecurityAgentRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface CSMThreatsApiCreateCSMThreatsAgentPolicyRequest {
  /**
   * The definition of the new Agent policy
   * @type CloudWorkloadSecurityAgentPolicyCreateRequest
   */
  body: CloudWorkloadSecurityAgentPolicyCreateRequest;
}

export interface CSMThreatsApiCreateCSMThreatsAgentRuleRequest {
  /**
   * The definition of the new agent rule
   * @type CloudWorkloadSecurityAgentRuleCreateRequest
   */
  body: CloudWorkloadSecurityAgentRuleCreateRequest;
}

export interface CSMThreatsApiDeleteCSMThreatsAgentPolicyRequest {
  /**
   * The ID of the Agent policy
   * @type string
   */
  policyId: string;
}

export interface CSMThreatsApiDeleteCSMThreatsAgentRuleRequest {
  /**
   * The ID of the Agent rule
   * @type string
   */
  agentRuleId: string;
  /**
   * Deprecated and ignored. The rule is deleted from every policy that contains it.
   * @type string
   */
  policyId?: string;
}

export interface CSMThreatsApiDownloadCSMThreatsPolicyRequest {
  /**
   * The IDs of the policies to download. Repeat the parameter to download several policies.
   * Without it, the `CWS_CUSTOM-canary` policy (or, if it does not exist, the legacy custom policy) and the
   * Datadog-managed policies are downloaded.
   * An unknown policy ID returns a `404` error.
   * @type Array<string>
   */
  policyIds?: Array<string>;
}

export interface CSMThreatsApiGetCSMThreatsAgentPolicyRequest {
  /**
   * The ID of the Agent policy
   * @type string
   */
  policyId: string;
}

export interface CSMThreatsApiGetCSMThreatsAgentRuleRequest {
  /**
   * The ID of the Agent rule
   * @type string
   */
  agentRuleId: string;
  /**
   * The ID of the Agent policy
   * @type string
   */
  policyId?: string;
}

export interface CSMThreatsApiListCSMThreatsAgentPoliciesRequest {
  /**
   * A search query to filter the Agent policies: free text, `attribute:value` terms such as `enabled:true`
   * (negated with `-`, several values with `attribute:(a OR b)`), or both.
   * Supported attributes are `enabled`, `datadogManaged`, `policyId`, `name`, `creator`, `policyType`, and
   * `automatedResponse`.
   * An unknown attribute or an invalid value returns a `400` error.
   * @type string
   */
  query?: string;
}

export interface CSMThreatsApiListCSMThreatsAgentRulesRequest {
  /**
   * The ID of the Agent policy
   * @type string
   */
  policyId?: string;
  /**
   * A search query to filter the Agent rules: free text, `attribute:value` terms such as `name:my_agent_rule`
   * (negated with `-`, several values with `attribute:(a OR b)`), or both.
   * Supported attributes are `agentRuleId`, `name`, `description`, `category`, `defaultRule`, `automatedResponse`,
   * `agentPlatform`, `policyName`, `policyId`, `creator`, `tag`, `tactic`, and `technique`.
   * An unknown attribute or an invalid value returns a `400` error.
   * @type string
   */
  query?: string;
}

export interface CSMThreatsApiSearchCSMThreatsAgentEventsRequest {
  /**
   * @type CSMThreatsAgentEventsSearchRequest
   */
  body?: CSMThreatsAgentEventsSearchRequest;
}

export interface CSMThreatsApiUpdateCSMThreatsAgentPolicyRequest {
  /**
   * The ID of the Agent policy
   * @type string
   */
  policyId: string;
  /**
   * New definition of the Agent policy
   * @type CloudWorkloadSecurityAgentPolicyUpdateRequest
   */
  body: CloudWorkloadSecurityAgentPolicyUpdateRequest;
}

export interface CSMThreatsApiUpdateCSMThreatsAgentRuleRequest {
  /**
   * The ID of the Agent rule
   * @type string
   */
  agentRuleId: string;
  /**
   * New definition of the agent rule
   * @type CloudWorkloadSecurityAgentRuleUpdateRequest
   */
  body: CloudWorkloadSecurityAgentRuleUpdateRequest;
  /**
   * Deprecated and ignored. To choose the policies to update, set the `policy_id`, `monitoring`, or `disabled` attributes of the request body instead.
   * @type string
   */
  policyId?: string;
}

export class CSMThreatsApi {
  private requestFactory: CSMThreatsApiRequestFactory;
  private responseProcessor: CSMThreatsApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: CSMThreatsApiRequestFactory,
    responseProcessor?: CSMThreatsApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new CSMThreatsApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new CSMThreatsApiResponseProcessor(configuration);
  }

  /**
   * Create a new Workload Protection policy with the given parameters.
   *
   * The policy name must be unique: a name already used by another policy returns a `400` error.
   * A `409` error means the policies were changed by another request at the same time; retry the request.
   * @param param The request object
   */
  public createCSMThreatsAgentPolicy(
    param: CSMThreatsApiCreateCSMThreatsAgentPolicyRequest,
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.createCSMThreatsAgentPolicy(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createCSMThreatsAgentPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Create a new Workload Protection agent rule with the given parameters.
   *
   * The `expression` attribute is written in the Security Agent Expression Language (SECL),
   * for example `exec.file.name == "sh"`. See [Agent expressions](https://docs.datadoghq.com/security/workload_protection/agent_expressions/)
   * for the syntax and the list of available event types and fields.
   *
   * If `policy_id` is not set, the rule is added to the `CWS_CUSTOM-canary` policy. This policy is created if it does not exist yet.
   * To add the rule to another policy, set `policy_id` to the ID of that policy, as returned by `ListCSMThreatsAgentPolicies`.
   * An unknown `policy_id` returns a `404` error. Instead of `policy_id`, `monitoring` and `disabled` can list the
   * policies
   * where the rule is enabled or disabled; they cannot be combined with `policy_id`.
   * Without `monitoring` or `disabled`, the rule is created disabled unless `enabled` is `true`, or `enabled` is
   * not set and the rule has a `kill` or `network_filter` action that is not disabled.
   * With them, the rule is enabled in the `monitoring` policies even when `enabled` is not set;
   * set `enabled` to `false` to create the rule disabled in every listed policy.
   *
   * The rule name must be unique: a name already used by another rule returns a `400` error.
   * A `409` error means the policies were changed by another request at the same time; retry the request.
   *
   * To add `kill` or `network_filter` actions, you need the `security_monitoring_cws_agent_rules_actions` permission.
   * Without it, a request that contains these actions returns a `403` error, even if the actions are disabled.
   * @param param The request object
   */
  public createCSMThreatsAgentRule(
    param: CSMThreatsApiCreateCSMThreatsAgentRuleRequest,
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentRuleResponse> {
    const requestContextPromise = this.requestFactory.createCSMThreatsAgentRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createCSMThreatsAgentRule(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a specific Workload Protection policy.
   *
   * Datadog-managed policies cannot be deleted: the request returns a `400` error. This action cannot be undone.
   * While a deployment impacting the policy is ongoing, the request returns a `423` error.
   * @param param The request object
   */
  public deleteCSMThreatsAgentPolicy(
    param: CSMThreatsApiDeleteCSMThreatsAgentPolicyRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteCSMThreatsAgentPolicy(param.policyId, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteCSMThreatsAgentPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a specific Workload Protection agent rule.
   *
   * The rule is removed from every policy that contains it. Datadog-managed rules cannot be deleted: the request
   * returns a `400` error.
   * This action cannot be undone.
   * @param param The request object
   */
  public deleteCSMThreatsAgentRule(
    param: CSMThreatsApiDeleteCSMThreatsAgentRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteCSMThreatsAgentRule(
      param.agentRuleId,
      param.policyId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteCSMThreatsAgentRule(
            responseContext
          );
        });
    });
  }

  /**
   * The download endpoint generates Workload Protection policy files from your currently active
   * Workload Protection agent rules, and downloads them as a ZIP archive of `.policy` files. These files can then be
   * deployed to
   * your agents to update the policy running in your environment.
   *
   * Set `policy_ids` to choose the policies to download.
   * @param param The request object
   */
  public downloadCSMThreatsPolicy(
    param: CSMThreatsApiDownloadCSMThreatsPolicyRequest = {},
    options?: Configuration
  ): Promise<HttpFile> {
    const requestContextPromise = this.requestFactory.downloadCSMThreatsPolicy(
      param.policyIds,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.downloadCSMThreatsPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Get the details of a specific Workload Protection policy.
   * @param param The request object
   */
  public getCSMThreatsAgentPolicy(
    param: CSMThreatsApiGetCSMThreatsAgentPolicyRequest,
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentPolicyResponse> {
    const requestContextPromise = this.requestFactory.getCSMThreatsAgentPolicy(
      param.policyId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getCSMThreatsAgentPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Get the details of a specific Workload Protection agent rule.
   * @param param The request object
   */
  public getCSMThreatsAgentRule(
    param: CSMThreatsApiGetCSMThreatsAgentRuleRequest,
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentRuleResponse> {
    const requestContextPromise = this.requestFactory.getCSMThreatsAgentRule(
      param.agentRuleId,
      param.policyId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getCSMThreatsAgentRule(responseContext);
        });
    });
  }

  /**
   * Get the list of Workload Protection policies.
   *
   * Set `query` to only return the policies that match a search query.
   * @param param The request object
   */
  public listCSMThreatsAgentPolicies(
    param: CSMThreatsApiListCSMThreatsAgentPoliciesRequest = {},
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentPoliciesListResponse> {
    const requestContextPromise =
      this.requestFactory.listCSMThreatsAgentPolicies(param.query, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listCSMThreatsAgentPolicies(
            responseContext
          );
        });
    });
  }

  /**
   * Get the list of Workload Protection agent rules.
   *
   * Set `policy_id` to only return the rules of one policy. Without it, the rules of all policies are returned.
   * An unknown `policy_id` returns a `404` error.
   * Set `query` to only return the rules that match a search query.
   * @param param The request object
   */
  public listCSMThreatsAgentRules(
    param: CSMThreatsApiListCSMThreatsAgentRulesRequest = {},
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentRulesListResponse> {
    const requestContextPromise = this.requestFactory.listCSMThreatsAgentRules(
      param.policyId,
      param.query,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listCSMThreatsAgentRules(
            responseContext
          );
        });
    });
  }

  /**
   * Search the events sent by the Workload Protection agent, as shown in the Agent Events explorer.
   * Results are paginated [similarly to logs][1]: pass `meta.page.after` from a response as `page.cursor`
   * to get the next page.
   *
   * The query is always scoped to Workload Protection agent events. Internal agent events are excluded
   * unless `filter.include_internal_events` is `true`. Results respect the caller's data access restrictions.
   *
   * [1]: https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination
   * @param param The request object
   */
  public searchCSMThreatsAgentEvents(
    param: CSMThreatsApiSearchCSMThreatsAgentEventsRequest = {},
    options?: Configuration
  ): Promise<CSMThreatsAgentEventsResponse> {
    const requestContextPromise =
      this.requestFactory.searchCSMThreatsAgentEvents(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.searchCSMThreatsAgentEvents(
            responseContext
          );
        });
    });
  }

  /**
   * Provide a paginated version of searchCSMThreatsAgentEvents returning a generator with all the items.
   */
  public async *searchCSMThreatsAgentEventsWithPagination(
    param: CSMThreatsApiSearchCSMThreatsAgentEventsRequest = {},
    options?: Configuration
  ): AsyncGenerator<CSMThreatsAgentEvent> {
    let pageSize = 10;
    if (param.body === undefined) {
      param.body = new CSMThreatsAgentEventsSearchRequest();
    }
    if (param.body.page === undefined) {
      param.body.page = new CSMThreatsAgentEventsQueryPageOptions();
    }
    if (param.body.page.limit !== undefined) {
      pageSize = Number(param.body.page.limit);
    }
    param.body.page.limit = pageSize;
    while (true) {
      const requestContext =
        await this.requestFactory.searchCSMThreatsAgentEvents(
          param.body,
          options
        );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.searchCSMThreatsAgentEvents(
        responseContext
      );
      const responseData = response.data;
      if (responseData === undefined) {
        break;
      }
      const results = responseData;
      for (const item of results) {
        yield item;
      }
      if (results.length === 0) {
        break;
      }
      const cursorMeta = response.meta;
      if (cursorMeta === undefined) {
        break;
      }
      const cursorMetaPage = cursorMeta.page;
      if (cursorMetaPage === undefined) {
        break;
      }
      const cursorMetaPageAfter = cursorMetaPage.after;
      if (cursorMetaPageAfter === undefined) {
        break;
      }

      param.body.page.cursor = cursorMetaPageAfter;
    }
  }

  /**
   * Update a specific Workload Protection policy.
   * Returns the policy object when the request is successful.
   *
   * Datadog-managed policies cannot be updated: the request returns a `400` error.
   * The policy name must be unique: a name already used by another policy returns a `400` error.
   * Use `rules` to change the status of rules in the policy. Making a rule `blocking` without the
   * `security_monitoring_cws_agent_rules_actions` permission returns a `403` error.
   * While a deployment impacting the policy is ongoing, the request returns a `423` error.
   * A `409` error means the policies were changed by another request at the same time; retry the request.
   * @param param The request object
   */
  public updateCSMThreatsAgentPolicy(
    param: CSMThreatsApiUpdateCSMThreatsAgentPolicyRequest,
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentPolicyResponse> {
    const requestContextPromise =
      this.requestFactory.updateCSMThreatsAgentPolicy(
        param.policyId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateCSMThreatsAgentPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Update a specific Workload Protection Agent rule.
   * Returns the agent rule object when the request is successful.
   *
   * The `expression` attribute is written in the Security Agent Expression Language (SECL).
   * See [Agent expressions](https://docs.datadoghq.com/security/workload_protection/agent_expressions/) for the syntax.
   *
   * To add `kill` or `network_filter` actions, you need the `security_monitoring_cws_agent_rules_actions` permission.
   * Without it, a request that contains these actions returns a `403` error, even if the actions are disabled.
   *
   * The request body `data.id` is required and must match the `agent_rule_id` path parameter, otherwise the request
   * returns a `400` error.
   * The `policy_id` attribute cannot be combined with `monitoring` or `disabled`.
   * While a deployment impacting the rule's policies is ongoing, the request returns a `423` error.
   * A `409` error means the policies were changed by another request at the same time; retry the request.
   * @param param The request object
   */
  public updateCSMThreatsAgentRule(
    param: CSMThreatsApiUpdateCSMThreatsAgentRuleRequest,
    options?: Configuration
  ): Promise<CloudWorkloadSecurityAgentRuleResponse> {
    const requestContextPromise = this.requestFactory.updateCSMThreatsAgentRule(
      param.agentRuleId,
      param.body,
      param.policyId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateCSMThreatsAgentRule(
            responseContext
          );
        });
    });
  }
}

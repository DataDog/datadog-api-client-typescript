import {
  ApiException,
  BaseAPIRequestFactory,
  BaseServerConfiguration,
  buildUserAgent,
  Configuration,
  createConfiguration,
  deserialize,
  getPreferredMediaType,
  HttpMethod,
  isBrowser,
  logger,
  normalizeMediaType,
  parse,
  RequiredError,
  RequestContext,
  ResponseContext,
  serialize,
  ServerConfiguration,
  stringify,
  applySecurityAuthentication,
} from "@datadog/datadog-api-client-core";

import { TypingInfo } from "./models/TypingInfo";
import { APIErrorResponse } from "./models/APIErrorResponse";
import { JSONAPIErrorResponse } from "./models/JSONAPIErrorResponse";
import { SecurityIaCCustomRuleCreateRequest } from "./models/SecurityIaCCustomRuleCreateRequest";
import { SecurityIaCCustomRulePlatform } from "./models/SecurityIaCCustomRulePlatform";
import { SecurityIaCCustomRulePublishRequest } from "./models/SecurityIaCCustomRulePublishRequest";
import { SecurityIaCCustomRuleResponse } from "./models/SecurityIaCCustomRuleResponse";
import { SecurityIaCCustomRuleRevisionsResponse } from "./models/SecurityIaCCustomRuleRevisionsResponse";
import { SecurityIaCCustomRulesResponse } from "./models/SecurityIaCCustomRulesResponse";
import { SecurityIaCCustomRuleUpdateRequest } from "./models/SecurityIaCCustomRuleUpdateRequest";
import { SecurityIaCCustomRuleValidationRequest } from "./models/SecurityIaCCustomRuleValidationRequest";
import { SecurityIaCCustomRuleValidationResponse } from "./models/SecurityIaCCustomRuleValidationResponse";
import { version } from "../version";

export class CodeSecurityApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("code-security", version);
    }
  }
  public async createSecurityIaCCustomRule(
    body: SecurityIaCCustomRuleCreateRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createSecurityIaCCustomRule'");
    if (!_config.unstableOperations["v2.createSecurityIaCCustomRule"]) {
      throw new Error(
        "Unstable operation 'createSecurityIaCCustomRule' is disabled. Enable it by setting `configuration.unstableOperations['v2.createSecurityIaCCustomRule'] = true`",
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createSecurityIaCCustomRule");
    }

    // Path Params
    const localVarPath = "/api/v2/security/code_security/iac_custom_rules";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.createSecurityIaCCustomRule",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.POST,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = getPreferredMediaType(["application/json"]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = stringify(
      serialize(body, TypingInfo, "SecurityIaCCustomRuleCreateRequest", ""),
      contentType,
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

  public async deleteSecurityIaCCustomRule(
    ruleId: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteSecurityIaCCustomRule'");
    if (!_config.unstableOperations["v2.deleteSecurityIaCCustomRule"]) {
      throw new Error(
        "Unstable operation 'deleteSecurityIaCCustomRule' is disabled. Enable it by setting `configuration.unstableOperations['v2.deleteSecurityIaCCustomRule'] = true`",
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "deleteSecurityIaCCustomRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/code_security/iac_custom_rules/{rule_id}".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.deleteSecurityIaCCustomRule",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.DELETE,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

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

  public async getSecurityIaCCustomRule(
    ruleId: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getSecurityIaCCustomRule'");
    if (!_config.unstableOperations["v2.getSecurityIaCCustomRule"]) {
      throw new Error(
        "Unstable operation 'getSecurityIaCCustomRule' is disabled. Enable it by setting `configuration.unstableOperations['v2.getSecurityIaCCustomRule'] = true`",
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "getSecurityIaCCustomRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/code_security/iac_custom_rules/{rule_id}".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.getSecurityIaCCustomRule",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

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

  public async listSecurityIaCCustomRuleRevisions(
    ruleId: string,
    pageSize?: number,
    pageNumber?: number,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'listSecurityIaCCustomRuleRevisions'",
    );
    if (!_config.unstableOperations["v2.listSecurityIaCCustomRuleRevisions"]) {
      throw new Error(
        "Unstable operation 'listSecurityIaCCustomRuleRevisions' is disabled. Enable it by setting `configuration.unstableOperations['v2.listSecurityIaCCustomRuleRevisions'] = true`",
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "listSecurityIaCCustomRuleRevisions");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/code_security/iac_custom_rules/{rule_id}/revisions".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.listSecurityIaCCustomRuleRevisions",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        serialize(pageSize, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        serialize(pageNumber, TypingInfo, "number", "int64"),
        "",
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

  public async listSecurityIaCCustomRules(
    pageSize?: number,
    pageNumber?: number,
    filterPlatform?: SecurityIaCCustomRulePlatform,
    filterProvider?: string,
    filterIsPublished?: boolean,
    filterQuery?: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listSecurityIaCCustomRules'");
    if (!_config.unstableOperations["v2.listSecurityIaCCustomRules"]) {
      throw new Error(
        "Unstable operation 'listSecurityIaCCustomRules' is disabled. Enable it by setting `configuration.unstableOperations['v2.listSecurityIaCCustomRules'] = true`",
      );
    }

    // Path Params
    const localVarPath = "/api/v2/security/code_security/iac_custom_rules";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.listSecurityIaCCustomRules",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        serialize(pageSize, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        serialize(pageNumber, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (filterPlatform !== undefined) {
      requestContext.setQueryParam(
        "filter[platform]",
        serialize(
          filterPlatform,
          TypingInfo,
          "SecurityIaCCustomRulePlatform",
          "",
        ),
        "",
      );
    }
    if (filterProvider !== undefined) {
      requestContext.setQueryParam(
        "filter[provider]",
        serialize(filterProvider, TypingInfo, "string", ""),
        "",
      );
    }
    if (filterIsPublished !== undefined) {
      requestContext.setQueryParam(
        "filter[is_published]",
        serialize(filterIsPublished, TypingInfo, "boolean", ""),
        "",
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        serialize(filterQuery, TypingInfo, "string", ""),
        "",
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

  public async publishSecurityIaCCustomRule(
    ruleId: string,
    body: SecurityIaCCustomRulePublishRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'publishSecurityIaCCustomRule'");
    if (!_config.unstableOperations["v2.publishSecurityIaCCustomRule"]) {
      throw new Error(
        "Unstable operation 'publishSecurityIaCCustomRule' is disabled. Enable it by setting `configuration.unstableOperations['v2.publishSecurityIaCCustomRule'] = true`",
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "publishSecurityIaCCustomRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "publishSecurityIaCCustomRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/code_security/iac_custom_rules/{rule_id}/publish".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.publishSecurityIaCCustomRule",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.PATCH,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = getPreferredMediaType(["application/json"]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = stringify(
      serialize(body, TypingInfo, "SecurityIaCCustomRulePublishRequest", ""),
      contentType,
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

  public async updateSecurityIaCCustomRule(
    ruleId: string,
    body: SecurityIaCCustomRuleUpdateRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateSecurityIaCCustomRule'");
    if (!_config.unstableOperations["v2.updateSecurityIaCCustomRule"]) {
      throw new Error(
        "Unstable operation 'updateSecurityIaCCustomRule' is disabled. Enable it by setting `configuration.unstableOperations['v2.updateSecurityIaCCustomRule'] = true`",
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "updateSecurityIaCCustomRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSecurityIaCCustomRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/code_security/iac_custom_rules/{rule_id}".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.updateSecurityIaCCustomRule",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.PATCH,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = getPreferredMediaType(["application/json"]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = stringify(
      serialize(body, TypingInfo, "SecurityIaCCustomRuleUpdateRequest", ""),
      contentType,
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

  public async validateSecurityIaCCustomRule(
    body: SecurityIaCCustomRuleValidationRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'validateSecurityIaCCustomRule'");
    if (!_config.unstableOperations["v2.validateSecurityIaCCustomRule"]) {
      throw new Error(
        "Unstable operation 'validateSecurityIaCCustomRule' is disabled. Enable it by setting `configuration.unstableOperations['v2.validateSecurityIaCCustomRule'] = true`",
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "validateSecurityIaCCustomRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/code_security/iac_custom_rules/validate";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CodeSecurityApi.validateSecurityIaCCustomRule",
      CodeSecurityApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.POST,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = getPreferredMediaType(["application/json"]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = stringify(
      serialize(body, TypingInfo, "SecurityIaCCustomRuleValidationRequest", ""),
      contentType,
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

export class CodeSecurityApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createSecurityIaCCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSecurityIaCCustomRule(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 201) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
        "",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteSecurityIaCCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteSecurityIaCCustomRule(
    response: ResponseContext,
  ): Promise<void> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      return;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getSecurityIaCCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSecurityIaCCustomRule(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 404 || response.httpStatusCode === 429) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
        "",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityIaCCustomRuleRevisions
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityIaCCustomRuleRevisions(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRuleRevisionsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityIaCCustomRuleRevisionsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleRevisionsResponse",
      ) as SecurityIaCCustomRuleRevisionsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRuleRevisionsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleRevisionsResponse",
        "",
      ) as SecurityIaCCustomRuleRevisionsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listSecurityIaCCustomRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSecurityIaCCustomRules(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRulesResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityIaCCustomRulesResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRulesResponse",
      ) as SecurityIaCCustomRulesResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRulesResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRulesResponse",
        "",
      ) as SecurityIaCCustomRulesResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to publishSecurityIaCCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async publishSecurityIaCCustomRule(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
        "",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateSecurityIaCCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSecurityIaCCustomRule(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRuleResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleResponse",
        "",
      ) as SecurityIaCCustomRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to validateSecurityIaCCustomRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async validateSecurityIaCCustomRule(
    response: ResponseContext,
  ): Promise<SecurityIaCCustomRuleValidationResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityIaCCustomRuleValidationResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleValidationResponse",
      ) as SecurityIaCCustomRuleValidationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: JSONAPIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "JSONAPIErrorResponse",
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body,
      );
    }
    if (response.httpStatusCode === 403) {
      const bodyText = parse(await response.body.text(), contentType);
      let body: APIErrorResponse;
      try {
        body = deserialize(
          bodyText,
          TypingInfo,
          "APIErrorResponse",
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText,
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SecurityIaCCustomRuleValidationResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityIaCCustomRuleValidationResponse",
        "",
      ) as SecurityIaCCustomRuleValidationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface CodeSecurityApiCreateSecurityIaCCustomRuleRequest {
  /**
   * @type SecurityIaCCustomRuleCreateRequest
   */
  body: SecurityIaCCustomRuleCreateRequest;
}

export interface CodeSecurityApiDeleteSecurityIaCCustomRuleRequest {
  /**
   * The ID of the IaC custom rule, for example `custom-terraform-aws-s3-bucket-without-encryption`.
   * @type string
   */
  ruleId: string;
}

export interface CodeSecurityApiGetSecurityIaCCustomRuleRequest {
  /**
   * The ID of the IaC custom rule, for example `custom-terraform-aws-s3-bucket-without-encryption`.
   * @type string
   */
  ruleId: string;
}

export interface CodeSecurityApiListSecurityIaCCustomRuleRevisionsRequest {
  /**
   * The ID of the IaC custom rule, for example `custom-terraform-aws-s3-bucket-without-encryption`.
   * @type string
   */
  ruleId: string;
  /**
   * The number of revisions per page, between 1 and 100.
   * @type number
   */
  pageSize?: number;
  /**
   * The page to return, starting at `0`.
   * @type number
   */
  pageNumber?: number;
}

export interface CodeSecurityApiListSecurityIaCCustomRulesRequest {
  /**
   * The number of rules per page, between 1 and 1000.
   * @type number
   */
  pageSize?: number;
  /**
   * The page to return, starting at `0`.
   * @type number
   */
  pageNumber?: number;
  /**
   * Return only the rules of this platform.
   * @type SecurityIaCCustomRulePlatform
   */
  filterPlatform?: SecurityIaCCustomRulePlatform;
  /**
   * Return only the rules of this provider, for example `aws`. The match ignores case.
   * @type string
   */
  filterProvider?: string;
  /**
   * Set to `true` to return only published rules, or `false` to return only drafts.
   * @type boolean
   */
  filterIsPublished?: boolean;
  /**
   * Return only the rules whose ID, name, description, or provider contains this text.
   * The match ignores case.
   * @type string
   */
  filterQuery?: string;
}

export interface CodeSecurityApiPublishSecurityIaCCustomRuleRequest {
  /**
   * The ID of the IaC custom rule, for example `custom-terraform-aws-s3-bucket-without-encryption`.
   * @type string
   */
  ruleId: string;
  /**
   * @type SecurityIaCCustomRulePublishRequest
   */
  body: SecurityIaCCustomRulePublishRequest;
}

export interface CodeSecurityApiUpdateSecurityIaCCustomRuleRequest {
  /**
   * The ID of the IaC custom rule, for example `custom-terraform-aws-s3-bucket-without-encryption`.
   * @type string
   */
  ruleId: string;
  /**
   * @type SecurityIaCCustomRuleUpdateRequest
   */
  body: SecurityIaCCustomRuleUpdateRequest;
}

export interface CodeSecurityApiValidateSecurityIaCCustomRuleRequest {
  /**
   * @type SecurityIaCCustomRuleValidationRequest
   */
  body: SecurityIaCCustomRuleValidationRequest;
}

export class CodeSecurityApi {
  private requestFactory: CodeSecurityApiRequestFactory;
  private responseProcessor: CodeSecurityApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: CodeSecurityApiRequestFactory,
    responseProcessor?: CodeSecurityApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory || new CodeSecurityApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new CodeSecurityApiResponseProcessor();
  }

  /**
   * Create a custom IaC (Infrastructure as Code) rule written in Rego, and store its first revision.
   * The rule is created as a draft, which scans skip.
   * Publish it with `PATCH /api/v2/security/code_security/iac_custom_rules/{rule_id}/publish`.
   * A request that sets `is_published` returns `400`.
   * Check the Rego with `POST /api/v2/security/code_security/iac_custom_rules/validate` before you create the rule.
   * The request returns `409` when a rule with the same ID exists.
   * @param param The request object
   */
  public createSecurityIaCCustomRule(
    param: CodeSecurityApiCreateSecurityIaCCustomRuleRequest,
    options?: Configuration,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const requestContextPromise =
      this.requestFactory.createSecurityIaCCustomRule(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSecurityIaCCustomRule(
            responseContext,
          );
        });
    });
  }

  /**
   * Delete a custom IaC (Infrastructure as Code) rule and all its revisions.
   * Scans stop running the rule.
   * The deletion is permanent.
   * To stop a rule and keep it, unpublish it with `PATCH /api/v2/security/code_security/iac_custom_rules/{rule_id}/publish`.
   * @param param The request object
   */
  public deleteSecurityIaCCustomRule(
    param: CodeSecurityApiDeleteSecurityIaCCustomRuleRequest,
    options?: Configuration,
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteSecurityIaCCustomRule(param.ruleId, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteSecurityIaCCustomRule(
            responseContext,
          );
        });
    });
  }

  /**
   * Get a custom IaC (Infrastructure as Code) rule and its current revision.
   * Use `GET /api/v2/security/code_security/iac_custom_rules` to search rules.
   * Use `GET /api/v2/security/code_security/iac_custom_rules/{rule_id}/revisions` to get the previous revisions.
   * @param param The request object
   */
  public getSecurityIaCCustomRule(
    param: CodeSecurityApiGetSecurityIaCCustomRuleRequest,
    options?: Configuration,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const requestContextPromise = this.requestFactory.getSecurityIaCCustomRule(
      param.ruleId,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSecurityIaCCustomRule(
            responseContext,
          );
        });
    });
  }

  /**
   * List the stored revisions of a custom IaC (Infrastructure as Code) rule, newest first.
   * Each create, update, and publication change stores one revision.
   * Results are paginated with `page[size]` and `page[number]`.
   * `meta.page.total_filtered_count` is the number of revisions of the rule, across all pages.
   * Revisions show only the fields that the API exposes.
   * To restore the exposed fields of a revision, send them to
   * `PATCH /api/v2/security/code_security/iac_custom_rules/{rule_id}`:
   * the fields that the API doesn't expose (overrides, framework associations, aggregation, and test files)
   * keep their current values,
   * and a `sample_file` replaces all the test files of the rule.
   * There is no operation that restores a whole revision.
   * @param param The request object
   */
  public listSecurityIaCCustomRuleRevisions(
    param: CodeSecurityApiListSecurityIaCCustomRuleRevisionsRequest,
    options?: Configuration,
  ): Promise<SecurityIaCCustomRuleRevisionsResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityIaCCustomRuleRevisions(
        param.ruleId,
        param.pageSize,
        param.pageNumber,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityIaCCustomRuleRevisions(
            responseContext,
          );
        });
    });
  }

  /**
   * List the custom IaC (Infrastructure as Code) rules of your organization, with the current revision of each rule.
   * The list doesn't include the Datadog default rules.
   * Use this operation to search rules, and `GET /api/v2/security/code_security/iac_custom_rules/{rule_id}` to get a rule by ID.
   * Results are sorted by rule ID and paginated with `page[size]` and `page[number]`.
   * `meta.page.total_filtered_count` is the number of rules that match the filters, across all pages.
   * @param param The request object
   */
  public listSecurityIaCCustomRules(
    param: CodeSecurityApiListSecurityIaCCustomRulesRequest = {},
    options?: Configuration,
  ): Promise<SecurityIaCCustomRulesResponse> {
    const requestContextPromise =
      this.requestFactory.listSecurityIaCCustomRules(
        param.pageSize,
        param.pageNumber,
        param.filterPlatform,
        param.filterProvider,
        param.filterIsPublished,
        param.filterQuery,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSecurityIaCCustomRules(
            responseContext,
          );
        });
    });
  }

  /**
   * Publish a custom IaC (Infrastructure as Code) rule so that scans run it, or unpublish it so that scans skip it.
   * Set `is_published` to `true` to publish, and to `false` to unpublish.
   * Before it publishes the rule, the API compiles its Rego.
   * If compilation fails, the request returns `400` with the errors in `detail` and stores nothing.
   * A rule whose `platform` doesn't support custom rules can't be published.
   * First, set a supported `platform` with `PATCH /api/v2/security/code_security/iac_custom_rules/{rule_id}`.
   * The operation stores a new revision only when the publication state changes.
   * A request that doesn't change the state returns the rule unchanged.
   * The request returns `409` when the body `id` doesn't match the `rule_id` path parameter,
   * or when another request changes the rule at the same time. In that case, get the rule again and retry.
   * @param param The request object
   */
  public publishSecurityIaCCustomRule(
    param: CodeSecurityApiPublishSecurityIaCCustomRuleRequest,
    options?: Configuration,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const requestContextPromise =
      this.requestFactory.publishSecurityIaCCustomRule(
        param.ruleId,
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.publishSecurityIaCCustomRule(
            responseContext,
          );
        });
    });
  }

  /**
   * Update a custom IaC (Infrastructure as Code) rule by storing a new revision.
   * The request sets only the fields that the API exposes.
   * Attributes that the request omits keep their current values, and so do the fields that the API doesn't
   * expose: overrides, framework associations, aggregation, and test files.
   * A `sample_file` replaces all the test files of the rule with that one sample.
   * Set `provider`, `cwe_id`, or `sample_file` to an empty string to remove it.
   * The new revision runs in scans when the rule is published.
   * When the new revision is published, the API compiles its Rego first.
   * If compilation fails, the request returns `400` with the errors in `detail` and stores nothing.
   * A published rule whose `platform` doesn't support custom rules can't be updated or published.
   * Unpublish it first, or set a supported `platform` in the same request.
   * To change only the publication state, use `PATCH /api/v2/security/code_security/iac_custom_rules/{rule_id}/publish`.
   * The request returns `409` when the body `id` doesn't match the `rule_id` path parameter,
   * or when another request changes the rule at the same time. In that case, get the rule again and retry.
   * @param param The request object
   */
  public updateSecurityIaCCustomRule(
    param: CodeSecurityApiUpdateSecurityIaCCustomRuleRequest,
    options?: Configuration,
  ): Promise<SecurityIaCCustomRuleResponse> {
    const requestContextPromise =
      this.requestFactory.updateSecurityIaCCustomRule(
        param.ruleId,
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSecurityIaCCustomRule(
            responseContext,
          );
        });
    });
  }

  /**
   * Compile a Rego rule for an IaC (Infrastructure as Code) platform.
   * When the request has a `sample_file`, the operation also runs the rule on that file and returns what it detects.
   * This operation doesn't store anything, so use it to check a rule before you create or update it.
   * `is_valid` is `true` when the rule compiles and runs without errors.
   * An empty `findings` list with a `sample_file` means that the rule matches nothing in that file.
   * When the scanner doesn't finish within 30 seconds, the operation returns `200` with `is_valid` set to `false`
   * and an entry in `errors` whose `code` is `scanner_timeout`.
   * @param param The request object
   */
  public validateSecurityIaCCustomRule(
    param: CodeSecurityApiValidateSecurityIaCCustomRuleRequest,
    options?: Configuration,
  ): Promise<SecurityIaCCustomRuleValidationResponse> {
    const requestContextPromise =
      this.requestFactory.validateSecurityIaCCustomRule(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.validateSecurityIaCCustomRule(
            responseContext,
          );
        });
    });
  }
}

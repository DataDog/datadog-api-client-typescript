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
import { FlakyTest } from "./models/FlakyTest";
import { FlakyTestsSearchPageOptions } from "./models/FlakyTestsSearchPageOptions";
import { FlakyTestsSearchRequest } from "./models/FlakyTestsSearchRequest";
import { FlakyTestsSearchRequestAttributes } from "./models/FlakyTestsSearchRequestAttributes";
import { FlakyTestsSearchRequestData } from "./models/FlakyTestsSearchRequestData";
import { FlakyTestsSearchResponse } from "./models/FlakyTestsSearchResponse";
import { JSONAPIErrorResponse } from "./models/JSONAPIErrorResponse";
import { TestOptimizationDeleteServiceSettingsRequest } from "./models/TestOptimizationDeleteServiceSettingsRequest";
import { TestOptimizationFlakyTestsManagementPoliciesGetRequest } from "./models/TestOptimizationFlakyTestsManagementPoliciesGetRequest";
import { TestOptimizationFlakyTestsManagementPoliciesResponse } from "./models/TestOptimizationFlakyTestsManagementPoliciesResponse";
import { TestOptimizationFlakyTestsManagementPoliciesUpdateRequest } from "./models/TestOptimizationFlakyTestsManagementPoliciesUpdateRequest";
import { TestOptimizationGetServiceSettingsRequest } from "./models/TestOptimizationGetServiceSettingsRequest";
import { TestOptimizationServiceSettingsResponse } from "./models/TestOptimizationServiceSettingsResponse";
import { TestOptimizationUpdateServiceSettingsRequest } from "./models/TestOptimizationUpdateServiceSettingsRequest";
import { UpdateFlakyTestsRequest } from "./models/UpdateFlakyTestsRequest";
import { UpdateFlakyTestsResponse } from "./models/UpdateFlakyTestsResponse";
import { version } from "../version";

export class TestOptimizationApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("test-optimization", version);
    }
  }
  public async deleteTestOptimizationServiceSettings(
    body: TestOptimizationDeleteServiceSettingsRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "deleteTestOptimizationServiceSettings");
    }

    // Path Params
    const localVarPath = "/api/v2/ci/test-optimization/settings/service";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.deleteTestOptimizationServiceSettings",
      TestOptimizationApi.operationServers,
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

    // Body Params
    const contentType = getPreferredMediaType(["application/json"]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = stringify(
      serialize(
        body,
        TypingInfo,
        "TestOptimizationDeleteServiceSettingsRequest",
        "",
      ),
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

  public async getFlakyTestsManagementPolicies(
    body: TestOptimizationFlakyTestsManagementPoliciesGetRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "getFlakyTestsManagementPolicies");
    }

    // Path Params
    const localVarPath = "/api/v2/ci/test-optimization/settings/policies";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.getFlakyTestsManagementPolicies",
      TestOptimizationApi.operationServers,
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
      serialize(
        body,
        TypingInfo,
        "TestOptimizationFlakyTestsManagementPoliciesGetRequest",
        "",
      ),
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

  public async getTestOptimizationServiceSettings(
    body: TestOptimizationGetServiceSettingsRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "getTestOptimizationServiceSettings");
    }

    // Path Params
    const localVarPath = "/api/v2/ci/test-optimization/settings/service";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.getTestOptimizationServiceSettings",
      TestOptimizationApi.operationServers,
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
      serialize(
        body,
        TypingInfo,
        "TestOptimizationGetServiceSettingsRequest",
        "",
      ),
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

  public async searchFlakyTests(
    body?: FlakyTestsSearchRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/test/flaky-test-management/tests";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.searchFlakyTests",
      TestOptimizationApi.operationServers,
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
      serialize(body, TypingInfo, "FlakyTestsSearchRequest", ""),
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

  public async updateFlakyTests(
    body: UpdateFlakyTestsRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateFlakyTests");
    }

    // Path Params
    const localVarPath = "/api/v2/test/flaky-test-management/tests";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.updateFlakyTests",
      TestOptimizationApi.operationServers,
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
      serialize(body, TypingInfo, "UpdateFlakyTestsRequest", ""),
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

  public async updateFlakyTestsManagementPolicies(
    body: TestOptimizationFlakyTestsManagementPoliciesUpdateRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateFlakyTestsManagementPolicies");
    }

    // Path Params
    const localVarPath = "/api/v2/ci/test-optimization/settings/policies";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.updateFlakyTestsManagementPolicies",
      TestOptimizationApi.operationServers,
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
      serialize(
        body,
        TypingInfo,
        "TestOptimizationFlakyTestsManagementPoliciesUpdateRequest",
        "",
      ),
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

  public async updateTestOptimizationServiceSettings(
    body: TestOptimizationUpdateServiceSettingsRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateTestOptimizationServiceSettings");
    }

    // Path Params
    const localVarPath = "/api/v2/ci/test-optimization/settings/service";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.TestOptimizationApi.updateTestOptimizationServiceSettings",
      TestOptimizationApi.operationServers,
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
      serialize(
        body,
        TypingInfo,
        "TestOptimizationUpdateServiceSettingsRequest",
        "",
      ),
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

export class TestOptimizationApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteTestOptimizationServiceSettings
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteTestOptimizationServiceSettings(
    response: ResponseContext,
  ): Promise<void> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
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
    if (response.httpStatusCode === 429) {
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
   * @params response Response returned by the server for a request to getFlakyTestsManagementPolicies
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getFlakyTestsManagementPolicies(
    response: ResponseContext,
  ): Promise<TestOptimizationFlakyTestsManagementPoliciesResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: TestOptimizationFlakyTestsManagementPoliciesResponse =
        deserialize(
          parse(await response.body.text(), contentType),
          TypingInfo,
          "TestOptimizationFlakyTestsManagementPoliciesResponse",
        ) as TestOptimizationFlakyTestsManagementPoliciesResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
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
    if (response.httpStatusCode === 429) {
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
      const body: TestOptimizationFlakyTestsManagementPoliciesResponse =
        deserialize(
          parse(await response.body.text(), contentType),
          TypingInfo,
          "TestOptimizationFlakyTestsManagementPoliciesResponse",
          "",
        ) as TestOptimizationFlakyTestsManagementPoliciesResponse;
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
   * @params response Response returned by the server for a request to getTestOptimizationServiceSettings
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getTestOptimizationServiceSettings(
    response: ResponseContext,
  ): Promise<TestOptimizationServiceSettingsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: TestOptimizationServiceSettingsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "TestOptimizationServiceSettingsResponse",
      ) as TestOptimizationServiceSettingsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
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
    if (response.httpStatusCode === 429) {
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
      const body: TestOptimizationServiceSettingsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "TestOptimizationServiceSettingsResponse",
        "",
      ) as TestOptimizationServiceSettingsResponse;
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
   * @params response Response returned by the server for a request to searchFlakyTests
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async searchFlakyTests(
    response: ResponseContext,
  ): Promise<FlakyTestsSearchResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: FlakyTestsSearchResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "FlakyTestsSearchResponse",
      ) as FlakyTestsSearchResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 429) {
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
      const body: FlakyTestsSearchResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "FlakyTestsSearchResponse",
        "",
      ) as FlakyTestsSearchResponse;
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
   * @params response Response returned by the server for a request to updateFlakyTests
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateFlakyTests(
    response: ResponseContext,
  ): Promise<UpdateFlakyTestsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: UpdateFlakyTestsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UpdateFlakyTestsResponse",
      ) as UpdateFlakyTestsResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 429) {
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
      const body: UpdateFlakyTestsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UpdateFlakyTestsResponse",
        "",
      ) as UpdateFlakyTestsResponse;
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
   * @params response Response returned by the server for a request to updateFlakyTestsManagementPolicies
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateFlakyTestsManagementPolicies(
    response: ResponseContext,
  ): Promise<TestOptimizationFlakyTestsManagementPoliciesResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: TestOptimizationFlakyTestsManagementPoliciesResponse =
        deserialize(
          parse(await response.body.text(), contentType),
          TypingInfo,
          "TestOptimizationFlakyTestsManagementPoliciesResponse",
        ) as TestOptimizationFlakyTestsManagementPoliciesResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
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
    if (response.httpStatusCode === 429) {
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
      const body: TestOptimizationFlakyTestsManagementPoliciesResponse =
        deserialize(
          parse(await response.body.text(), contentType),
          TypingInfo,
          "TestOptimizationFlakyTestsManagementPoliciesResponse",
          "",
        ) as TestOptimizationFlakyTestsManagementPoliciesResponse;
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
   * @params response Response returned by the server for a request to updateTestOptimizationServiceSettings
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateTestOptimizationServiceSettings(
    response: ResponseContext,
  ): Promise<TestOptimizationServiceSettingsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: TestOptimizationServiceSettingsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "TestOptimizationServiceSettingsResponse",
      ) as TestOptimizationServiceSettingsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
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
    if (response.httpStatusCode === 429) {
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
      const body: TestOptimizationServiceSettingsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "TestOptimizationServiceSettingsResponse",
        "",
      ) as TestOptimizationServiceSettingsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface TestOptimizationApiDeleteTestOptimizationServiceSettingsRequest {
  /**
   * @type TestOptimizationDeleteServiceSettingsRequest
   */
  body: TestOptimizationDeleteServiceSettingsRequest;
}

export interface TestOptimizationApiGetFlakyTestsManagementPoliciesRequest {
  /**
   * @type TestOptimizationFlakyTestsManagementPoliciesGetRequest
   */
  body: TestOptimizationFlakyTestsManagementPoliciesGetRequest;
}

export interface TestOptimizationApiGetTestOptimizationServiceSettingsRequest {
  /**
   * @type TestOptimizationGetServiceSettingsRequest
   */
  body: TestOptimizationGetServiceSettingsRequest;
}

export interface TestOptimizationApiSearchFlakyTestsRequest {
  /**
   * @type FlakyTestsSearchRequest
   */
  body?: FlakyTestsSearchRequest;
}

export interface TestOptimizationApiUpdateFlakyTestsRequest {
  /**
   * @type UpdateFlakyTestsRequest
   */
  body: UpdateFlakyTestsRequest;
}

export interface TestOptimizationApiUpdateFlakyTestsManagementPoliciesRequest {
  /**
   * @type TestOptimizationFlakyTestsManagementPoliciesUpdateRequest
   */
  body: TestOptimizationFlakyTestsManagementPoliciesUpdateRequest;
}

export interface TestOptimizationApiUpdateTestOptimizationServiceSettingsRequest {
  /**
   * @type TestOptimizationUpdateServiceSettingsRequest
   */
  body: TestOptimizationUpdateServiceSettingsRequest;
}

export class TestOptimizationApi {
  private requestFactory: TestOptimizationApiRequestFactory;
  private responseProcessor: TestOptimizationApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: TestOptimizationApiRequestFactory,
    responseProcessor?: TestOptimizationApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory ||
      new TestOptimizationApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new TestOptimizationApiResponseProcessor();
  }

  /**
   * Delete Test Optimization settings for a specific service identified by repository, service name, and environment.
   * @param param The request object
   */
  public deleteTestOptimizationServiceSettings(
    param: TestOptimizationApiDeleteTestOptimizationServiceSettingsRequest,
    options?: Configuration,
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteTestOptimizationServiceSettings(
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteTestOptimizationServiceSettings(
            responseContext,
          );
        });
    });
  }

  /**
   * Retrieve Flaky Tests Management repository-level policies for the given repository.
   * @param param The request object
   */
  public getFlakyTestsManagementPolicies(
    param: TestOptimizationApiGetFlakyTestsManagementPoliciesRequest,
    options?: Configuration,
  ): Promise<TestOptimizationFlakyTestsManagementPoliciesResponse> {
    const requestContextPromise =
      this.requestFactory.getFlakyTestsManagementPolicies(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getFlakyTestsManagementPolicies(
            responseContext,
          );
        });
    });
  }

  /**
   * Retrieve Test Optimization settings for a specific service identified by repository, service name, and environment.
   * @param param The request object
   */
  public getTestOptimizationServiceSettings(
    param: TestOptimizationApiGetTestOptimizationServiceSettingsRequest,
    options?: Configuration,
  ): Promise<TestOptimizationServiceSettingsResponse> {
    const requestContextPromise =
      this.requestFactory.getTestOptimizationServiceSettings(
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getTestOptimizationServiceSettings(
            responseContext,
          );
        });
    });
  }

  /**
   * List endpoint returning flaky tests from Flaky Test Management. Results are paginated.
   *
   * The response includes comprehensive test information including:
   * - Test identification and metadata (module, suite, name)
   * - Flaky state and categorization
   * - First and last flake occurrences (timestamp, branch, commit SHA)
   * - Test execution statistics from the last 7 days (failure rate)
   * - Pipeline impact metrics (failed pipelines count, total lost time)
   * - Complete status change history (optional, ordered from most recent to oldest)
   *
   * Set `include_history` to `true` in the request to receive the status change history for each test.
   * History is disabled by default for better performance.
   *
   * Results support filtering by various facets including service, environment, repository, branch, and test state.
   * @param param The request object
   */
  public searchFlakyTests(
    param: TestOptimizationApiSearchFlakyTestsRequest = {},
    options?: Configuration,
  ): Promise<FlakyTestsSearchResponse> {
    const requestContextPromise = this.requestFactory.searchFlakyTests(
      param.body,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.searchFlakyTests(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of searchFlakyTests returning a generator with all the items.
   */
  public async *searchFlakyTestsWithPagination(
    param: TestOptimizationApiSearchFlakyTestsRequest = {},
    options?: Configuration,
  ): AsyncGenerator<FlakyTest> {
    let pageSize = 10;
    if (param.body === undefined) {
      param.body = new FlakyTestsSearchRequest();
    }
    if (param.body.data === undefined) {
      param.body.data = new FlakyTestsSearchRequestData();
    }
    if (param.body.data.attributes === undefined) {
      param.body.data.attributes = new FlakyTestsSearchRequestAttributes();
    }
    if (param.body.data.attributes.page === undefined) {
      param.body.data.attributes.page = new FlakyTestsSearchPageOptions();
    }
    if (param.body.data.attributes.page.limit !== undefined) {
      pageSize = param.body.data.attributes.page.limit;
    }
    param.body.data.attributes.page.limit = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.searchFlakyTests(
        param.body,
        options,
      );
      const responseContext =
        await this.configuration.httpApi.send(requestContext);

      const response =
        await this.responseProcessor.searchFlakyTests(responseContext);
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
      const cursorMetaPagination = cursorMeta.pagination;
      if (cursorMetaPagination === undefined) {
        break;
      }
      const cursorMetaPaginationNextPage = cursorMetaPagination.nextPage;
      if (cursorMetaPaginationNextPage === undefined) {
        break;
      }

      param.body.data.attributes.page.cursor = cursorMetaPaginationNextPage;
    }
  }

  /**
   * Update the state of multiple flaky tests in Flaky Test Management.
   * @param param The request object
   */
  public updateFlakyTests(
    param: TestOptimizationApiUpdateFlakyTestsRequest,
    options?: Configuration,
  ): Promise<UpdateFlakyTestsResponse> {
    const requestContextPromise = this.requestFactory.updateFlakyTests(
      param.body,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateFlakyTests(responseContext);
        });
    });
  }

  /**
   * Partially update Flaky Tests Management repository-level policies for the given repository.
   * Only provided policy blocks are updated; omitted blocks are left unchanged.
   * @param param The request object
   */
  public updateFlakyTestsManagementPolicies(
    param: TestOptimizationApiUpdateFlakyTestsManagementPoliciesRequest,
    options?: Configuration,
  ): Promise<TestOptimizationFlakyTestsManagementPoliciesResponse> {
    const requestContextPromise =
      this.requestFactory.updateFlakyTestsManagementPolicies(
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateFlakyTestsManagementPolicies(
            responseContext,
          );
        });
    });
  }

  /**
   * Partially update Test Optimization settings for a specific service identified by repository, service name, and environment.
   * Only provided fields are updated; setting a field to `null` is a no-op.
   * To reset a setting to inherit from the repository level, use the corresponding `<setting>_inherit` field.
   * The `pr_comments_enabled` field is ignored as it cannot be overridden at the service level.
   * @param param The request object
   */
  public updateTestOptimizationServiceSettings(
    param: TestOptimizationApiUpdateTestOptimizationServiceSettingsRequest,
    options?: Configuration,
  ): Promise<TestOptimizationServiceSettingsResponse> {
    const requestContextPromise =
      this.requestFactory.updateTestOptimizationServiceSettings(
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateTestOptimizationServiceSettings(
            responseContext,
          );
        });
    });
  }
}

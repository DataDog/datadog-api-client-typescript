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
import { CustomAttributeConfigCreateRequest } from "./models/CustomAttributeConfigCreateRequest";
import { CustomAttributeConfigResponse } from "./models/CustomAttributeConfigResponse";
import { CustomAttributeConfigsResponse } from "./models/CustomAttributeConfigsResponse";
import { CustomAttributeConfigUpdateRequest } from "./models/CustomAttributeConfigUpdateRequest";
import { JSONAPIErrorResponse } from "./models/JSONAPIErrorResponse";
import { version } from "../version";

export class CaseManagementAttributeApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("case-management", version);
    }
  }
  public async createCustomAttributeConfig(
    caseTypeId: string,
    body: CustomAttributeConfigCreateRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'caseTypeId' is not null or undefined
    if (caseTypeId === null || caseTypeId === undefined) {
      throw new RequiredError("caseTypeId", "createCustomAttributeConfig");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createCustomAttributeConfig");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cases/types/{case_type_id}/custom_attributes".replace(
        "{case_type_id}",
        encodeURIComponent(String(caseTypeId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CaseManagementAttributeApi.createCustomAttributeConfig",
      CaseManagementAttributeApi.operationServers,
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
      serialize(body, TypingInfo, "CustomAttributeConfigCreateRequest", ""),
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

  public async deleteCustomAttributeConfig(
    caseTypeId: string,
    customAttributeId: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'caseTypeId' is not null or undefined
    if (caseTypeId === null || caseTypeId === undefined) {
      throw new RequiredError("caseTypeId", "deleteCustomAttributeConfig");
    }

    // verify required parameter 'customAttributeId' is not null or undefined
    if (customAttributeId === null || customAttributeId === undefined) {
      throw new RequiredError(
        "customAttributeId",
        "deleteCustomAttributeConfig",
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/cases/types/{case_type_id}/custom_attributes/{custom_attribute_id}"
        .replace("{case_type_id}", encodeURIComponent(String(caseTypeId)))
        .replace(
          "{custom_attribute_id}",
          encodeURIComponent(String(customAttributeId)),
        );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CaseManagementAttributeApi.deleteCustomAttributeConfig",
      CaseManagementAttributeApi.operationServers,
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

  public async getAllCustomAttributeConfigsByCaseType(
    caseTypeId: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'caseTypeId' is not null or undefined
    if (caseTypeId === null || caseTypeId === undefined) {
      throw new RequiredError(
        "caseTypeId",
        "getAllCustomAttributeConfigsByCaseType",
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/cases/types/{case_type_id}/custom_attributes".replace(
        "{case_type_id}",
        encodeURIComponent(String(caseTypeId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CaseManagementAttributeApi.getAllCustomAttributeConfigsByCaseType",
      CaseManagementAttributeApi.operationServers,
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

  public async getAllCustomAttributes(
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/cases/types/custom_attributes";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CaseManagementAttributeApi.getAllCustomAttributes",
      CaseManagementAttributeApi.operationServers,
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

  public async updateCustomAttributeConfig(
    caseTypeId: string,
    customAttributeId: string,
    body: CustomAttributeConfigUpdateRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'caseTypeId' is not null or undefined
    if (caseTypeId === null || caseTypeId === undefined) {
      throw new RequiredError("caseTypeId", "updateCustomAttributeConfig");
    }

    // verify required parameter 'customAttributeId' is not null or undefined
    if (customAttributeId === null || customAttributeId === undefined) {
      throw new RequiredError(
        "customAttributeId",
        "updateCustomAttributeConfig",
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateCustomAttributeConfig");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cases/types/{case_type_id}/custom_attributes/{custom_attribute_id}"
        .replace("{case_type_id}", encodeURIComponent(String(caseTypeId)))
        .replace(
          "{custom_attribute_id}",
          encodeURIComponent(String(customAttributeId)),
        );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.CaseManagementAttributeApi.updateCustomAttributeConfig",
      CaseManagementAttributeApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.PUT,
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
      serialize(body, TypingInfo, "CustomAttributeConfigUpdateRequest", ""),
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

export class CaseManagementAttributeApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createCustomAttributeConfig
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createCustomAttributeConfig(
    response: ResponseContext,
  ): Promise<CustomAttributeConfigResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 201) {
      const body: CustomAttributeConfigResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigResponse",
      ) as CustomAttributeConfigResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
      const body: CustomAttributeConfigResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigResponse",
        "",
      ) as CustomAttributeConfigResponse;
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
   * @params response Response returned by the server for a request to deleteCustomAttributeConfig
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteCustomAttributeConfig(
    response: ResponseContext,
  ): Promise<void> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403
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
   * @params response Response returned by the server for a request to getAllCustomAttributeConfigsByCaseType
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getAllCustomAttributeConfigsByCaseType(
    response: ResponseContext,
  ): Promise<CustomAttributeConfigsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: CustomAttributeConfigsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigsResponse",
      ) as CustomAttributeConfigsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403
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
      const body: CustomAttributeConfigsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigsResponse",
        "",
      ) as CustomAttributeConfigsResponse;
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
   * @params response Response returned by the server for a request to getAllCustomAttributes
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getAllCustomAttributes(
    response: ResponseContext,
  ): Promise<CustomAttributeConfigsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: CustomAttributeConfigsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigsResponse",
      ) as CustomAttributeConfigsResponse;
      return body;
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
      const body: CustomAttributeConfigsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigsResponse",
        "",
      ) as CustomAttributeConfigsResponse;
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
   * @params response Response returned by the server for a request to updateCustomAttributeConfig
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateCustomAttributeConfig(
    response: ResponseContext,
  ): Promise<CustomAttributeConfigResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: CustomAttributeConfigResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigResponse",
      ) as CustomAttributeConfigResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
      const body: CustomAttributeConfigResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "CustomAttributeConfigResponse",
        "",
      ) as CustomAttributeConfigResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface CaseManagementAttributeApiCreateCustomAttributeConfigRequest {
  /**
   * The UUID of the work item type.
   * @type string
   */
  caseTypeId: string;
  /**
   * Custom attribute config payload
   * @type CustomAttributeConfigCreateRequest
   */
  body: CustomAttributeConfigCreateRequest;
}

export interface CaseManagementAttributeApiDeleteCustomAttributeConfigRequest {
  /**
   * The UUID of the work item type.
   * @type string
   */
  caseTypeId: string;
  /**
   * Work item custom attribute's UUID.
   * @type string
   */
  customAttributeId: string;
}

export interface CaseManagementAttributeApiGetAllCustomAttributeConfigsByCaseTypeRequest {
  /**
   * The UUID of the work item type.
   * @type string
   */
  caseTypeId: string;
}

export interface CaseManagementAttributeApiUpdateCustomAttributeConfigRequest {
  /**
   * The UUID of the work item type.
   * @type string
   */
  caseTypeId: string;
  /**
   * Work item custom attribute's UUID.
   * @type string
   */
  customAttributeId: string;
  /**
   * Custom attribute config payload.
   * @type CustomAttributeConfigUpdateRequest
   */
  body: CustomAttributeConfigUpdateRequest;
}

export class CaseManagementAttributeApi {
  private requestFactory: CaseManagementAttributeApiRequestFactory;
  private responseProcessor: CaseManagementAttributeApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: CaseManagementAttributeApiRequestFactory,
    responseProcessor?: CaseManagementAttributeApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory ||
      new CaseManagementAttributeApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new CaseManagementAttributeApiResponseProcessor();
  }

  /**
   * Create a custom attribute configuration for a work item type.
   * @param param The request object
   */
  public createCustomAttributeConfig(
    param: CaseManagementAttributeApiCreateCustomAttributeConfigRequest,
    options?: Configuration,
  ): Promise<CustomAttributeConfigResponse> {
    const requestContextPromise =
      this.requestFactory.createCustomAttributeConfig(
        param.caseTypeId,
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createCustomAttributeConfig(
            responseContext,
          );
        });
    });
  }

  /**
   * Delete custom attribute config
   * @param param The request object
   */
  public deleteCustomAttributeConfig(
    param: CaseManagementAttributeApiDeleteCustomAttributeConfigRequest,
    options?: Configuration,
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteCustomAttributeConfig(
        param.caseTypeId,
        param.customAttributeId,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteCustomAttributeConfig(
            responseContext,
          );
        });
    });
  }

  /**
   * Get custom attribute configurations for a work item type.
   * @param param The request object
   */
  public getAllCustomAttributeConfigsByCaseType(
    param: CaseManagementAttributeApiGetAllCustomAttributeConfigsByCaseTypeRequest,
    options?: Configuration,
  ): Promise<CustomAttributeConfigsResponse> {
    const requestContextPromise =
      this.requestFactory.getAllCustomAttributeConfigsByCaseType(
        param.caseTypeId,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getAllCustomAttributeConfigsByCaseType(
            responseContext,
          );
        });
    });
  }

  /**
   * Get all custom attributes
   * @param param The request object
   */
  public getAllCustomAttributes(
    options?: Configuration,
  ): Promise<CustomAttributeConfigsResponse> {
    const requestContextPromise =
      this.requestFactory.getAllCustomAttributes(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getAllCustomAttributes(responseContext);
        });
    });
  }

  /**
   * Updates the display name, description, type, or options of an existing custom attribute configuration for a work item type.
   * @param param The request object
   */
  public updateCustomAttributeConfig(
    param: CaseManagementAttributeApiUpdateCustomAttributeConfigRequest,
    options?: Configuration,
  ): Promise<CustomAttributeConfigResponse> {
    const requestContextPromise =
      this.requestFactory.updateCustomAttributeConfig(
        param.caseTypeId,
        param.customAttributeId,
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateCustomAttributeConfig(
            responseContext,
          );
        });
    });
  }
}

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

import { APIErrorResponse } from "../models/APIErrorResponse";
import { GetInvestigationResponse } from "../models/GetInvestigationResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { ListInvestigationsResponse } from "../models/ListInvestigationsResponse";
import { ListInvestigationsResponseData } from "../models/ListInvestigationsResponseData";
import { ResumeInvestigationRequest } from "../models/ResumeInvestigationRequest";
import { ResumeInvestigationResponse } from "../models/ResumeInvestigationResponse";
import { SteerInvestigationRequest } from "../models/SteerInvestigationRequest";
import { SteerInvestigationResponse } from "../models/SteerInvestigationResponse";
import { TriggerInvestigationRequest } from "../models/TriggerInvestigationRequest";
import { TriggerInvestigationResponse } from "../models/TriggerInvestigationResponse";

export class BitsAIApiRequestFactory extends BaseAPIRequestFactory {
  public async getInvestigation(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getInvestigation");
    }

    // Path Params
    const localVarPath = "/api/v2/bits-ai/investigations/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsAIApi.getInvestigation")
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

  public async listInvestigations(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterMonitorId?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/bits-ai/investigations";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsAIApi.listInvestigations")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (filterMonitorId !== undefined) {
      requestContext.setQueryParam(
        "filter[monitor_id]",
        ObjectSerializer.serialize(filterMonitorId, "number", "int64"),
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

  public async resumeInvestigation(
    id: string,
    body: ResumeInvestigationRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'resumeInvestigation'");
    if (!_config.unstableOperations["v2.resumeInvestigation"]) {
      throw new Error("Unstable operation 'resumeInvestigation' is disabled");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "resumeInvestigation");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "resumeInvestigation");
    }

    // Path Params
    const localVarPath = "/api/v2/bits-ai/investigations/{id}/resume".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsAIApi.resumeInvestigation")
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
      ObjectSerializer.serialize(body, "ResumeInvestigationRequest", ""),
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

  public async steerInvestigation(
    id: string,
    body: SteerInvestigationRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'steerInvestigation'");
    if (!_config.unstableOperations["v2.steerInvestigation"]) {
      throw new Error("Unstable operation 'steerInvestigation' is disabled");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "steerInvestigation");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "steerInvestigation");
    }

    // Path Params
    const localVarPath = "/api/v2/bits-ai/investigations/{id}/steer".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsAIApi.steerInvestigation")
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
      ObjectSerializer.serialize(body, "SteerInvestigationRequest", ""),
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

  public async triggerInvestigation(
    body: TriggerInvestigationRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "triggerInvestigation");
    }

    // Path Params
    const localVarPath = "/api/v2/bits-ai/investigations";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.BitsAIApi.triggerInvestigation")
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
      ObjectSerializer.serialize(body, "TriggerInvestigationRequest", ""),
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

export class BitsAIApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getInvestigation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getInvestigation(
    response: ResponseContext
  ): Promise<GetInvestigationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GetInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GetInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GetInvestigationResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 404) {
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
    if (response.httpStatusCode === 429) {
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: GetInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GetInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GetInvestigationResponse;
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
   * @params response Response returned by the server for a request to listInvestigations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listInvestigations(
    response: ResponseContext
  ): Promise<ListInvestigationsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListInvestigationsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListInvestigationsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListInvestigationsResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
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
    if (response.httpStatusCode === 429) {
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ListInvestigationsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListInvestigationsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListInvestigationsResponse;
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
   * @params response Response returned by the server for a request to resumeInvestigation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async resumeInvestigation(
    response: ResponseContext
  ): Promise<ResumeInvestigationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ResumeInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ResumeInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ResumeInvestigationResponse;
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
    if (response.httpStatusCode === 429) {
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ResumeInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ResumeInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ResumeInvestigationResponse;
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
   * @params response Response returned by the server for a request to steerInvestigation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async steerInvestigation(
    response: ResponseContext
  ): Promise<SteerInvestigationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SteerInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SteerInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SteerInvestigationResponse;
      return body;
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
    if (response.httpStatusCode === 429) {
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SteerInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SteerInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SteerInvestigationResponse;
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
   * @params response Response returned by the server for a request to triggerInvestigation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async triggerInvestigation(
    response: ResponseContext
  ): Promise<TriggerInvestigationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TriggerInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TriggerInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TriggerInvestigationResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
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
    if (response.httpStatusCode === 429) {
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: TriggerInvestigationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TriggerInvestigationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TriggerInvestigationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface BitsAIApiGetInvestigationRequest {
  /**
   * The ID of the investigation.
   * @type string
   */
  id: string;
}

export interface BitsAIApiListInvestigationsRequest {
  /**
   * Offset for pagination.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of investigations to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Filter investigations by monitor ID.
   * @type Int64Input
   */
  filterMonitorId?: Int64Input;
}

export interface BitsAIApiResumeInvestigationRequest {
  /**
   * The ID of the investigation.
   * @type string
   */
  id: string;
  /**
   * Resume investigation request body.
   * @type ResumeInvestigationRequest
   */
  body: ResumeInvestigationRequest;
}

export interface BitsAIApiSteerInvestigationRequest {
  /**
   * The ID of the investigation.
   * @type string
   */
  id: string;
  /**
   * Steer investigation request body.
   * @type SteerInvestigationRequest
   */
  body: SteerInvestigationRequest;
}

export interface BitsAIApiTriggerInvestigationRequest {
  /**
   * Trigger investigation request body.
   * @type TriggerInvestigationRequest
   */
  body: TriggerInvestigationRequest;
}

export class BitsAIApi {
  private requestFactory: BitsAIApiRequestFactory;
  private responseProcessor: BitsAIApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: BitsAIApiRequestFactory,
    responseProcessor?: BitsAIApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new BitsAIApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new BitsAIApiResponseProcessor(configuration);
  }

  /**
   * Get a specific Bits AI investigation by ID.
   * @param param The request object
   */
  public getInvestigation(
    param: BitsAIApiGetInvestigationRequest,
    options?: Configuration
  ): Promise<GetInvestigationResponse> {
    const requestContextPromise = this.requestFactory.getInvestigation(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getInvestigation(responseContext);
        });
    });
  }

  /**
   * List all Bits AI investigations for the organization.
   * @param param The request object
   */
  public listInvestigations(
    param: BitsAIApiListInvestigationsRequest = {},
    options?: Configuration
  ): Promise<ListInvestigationsResponse> {
    const requestContextPromise = this.requestFactory.listInvestigations(
      param.pageOffset,
      param.pageLimit,
      param.filterMonitorId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listInvestigations(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listInvestigations returning a generator with all the items.
   */
  public async *listInvestigationsWithPagination(
    param: BitsAIApiListInvestigationsRequest = {},
    options?: Configuration
  ): AsyncGenerator<ListInvestigationsResponseData> {
    let pageSize = 25;
    if (param.pageLimit !== undefined) {
      pageSize = Number(param.pageLimit);
    }
    param.pageLimit = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listInvestigations(
        param.pageOffset,
        param.pageLimit,
        param.filterMonitorId,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listInvestigations(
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
      if (results.length < pageSize) {
        break;
      }
      if (param.pageOffset === undefined) {
        param.pageOffset = pageSize;
      } else {
        param.pageOffset = Number(param.pageOffset) + pageSize;
      }
    }
  }

  /**
   * Resume a finished Bits AI investigation with a follow-up message. The investigation runs again as a
   * new attempt under the same investigation ID, starting from the conversation of its previous attempt,
   * and its status changes to `in progress`. A resumed attempt uses AI credits like any other investigation run.
   *
   * The request is rejected when:
   * - The investigation has not finished (its status is `pending` or `in progress`): `400` with the error
   *   code `FAILED_PRECONDITION`. To guide a running investigation, steer it instead.
   * - The investigation has no stored conversation to resume from: `400` with the error code `FAILED_PRECONDITION`.
   * - Another resume of the investigation is already in flight: `409` with the error code `ALREADY_EXISTS`.
   * - AI credit products are disabled for the organization: `403` with the error code `AI_CREDITS_DISABLED`.
   * - The organization does not have enough AI credits: `429` with the error code `AI_CREDITS_EXHAUSTED`.
   *
   * Resuming must be enabled for the organization.
   *
   * This endpoint requires the `bits_investigations_write` permission.
   * @param param The request object
   */
  public resumeInvestigation(
    param: BitsAIApiResumeInvestigationRequest,
    options?: Configuration
  ): Promise<ResumeInvestigationResponse> {
    const requestContextPromise = this.requestFactory.resumeInvestigation(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.resumeInvestigation(responseContext);
        });
    });
  }

  /**
   * Send a steering message to a Bits AI investigation that is still running. The investigation
   * takes the message into account as it continues.
   *
   * The request is rejected when:
   * - The investigation has already finished: `400` with the error code `FAILED_PRECONDITION`.
   *   To follow up on a finished investigation, resume it instead.
   *
   * Steering must be enabled for the organization.
   *
   * This endpoint requires the `bits_investigations_write` permission.
   * @param param The request object
   */
  public steerInvestigation(
    param: BitsAIApiSteerInvestigationRequest,
    options?: Configuration
  ): Promise<SteerInvestigationResponse> {
    const requestContextPromise = this.requestFactory.steerInvestigation(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.steerInvestigation(responseContext);
        });
    });
  }

  /**
   * Trigger a Bits AI investigation from a monitor alert or a general investigation.
   * This endpoint requires the `bits_investigations_write` permission. When the trigger type is
   * `monitor_alert_trigger`, the `monitors_read` permission is also required.
   * @param param The request object
   */
  public triggerInvestigation(
    param: BitsAIApiTriggerInvestigationRequest,
    options?: Configuration
  ): Promise<TriggerInvestigationResponse> {
    const requestContextPromise = this.requestFactory.triggerInvestigation(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.triggerInvestigation(responseContext);
        });
    });
  }
}

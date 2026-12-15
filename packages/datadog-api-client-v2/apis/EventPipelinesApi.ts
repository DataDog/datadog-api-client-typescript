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

import { EventPipelineCreateRequest } from "../models/EventPipelineCreateRequest";
import { EventPipelineOrderResponse } from "../models/EventPipelineOrderResponse";
import { EventPipelineOrderUpdateRequest } from "../models/EventPipelineOrderUpdateRequest";
import { EventPipelineResponse } from "../models/EventPipelineResponse";
import { EventPipelinesListResponse } from "../models/EventPipelinesListResponse";
import { EventPipelineUpdateRequest } from "../models/EventPipelineUpdateRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class EventPipelinesApiRequestFactory extends BaseAPIRequestFactory {
  public async createEventPipeline(
    body: EventPipelineCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createEventPipeline'");
    if (!_config.unstableOperations["v2.createEventPipeline"]) {
      throw new Error("Unstable operation 'createEventPipeline' is disabled");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createEventPipeline");
    }

    // Path Params
    const localVarPath = "/api/v2/events/config/pipelines";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.createEventPipeline")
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
      ObjectSerializer.serialize(body, "EventPipelineCreateRequest", ""),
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

  public async deleteEventPipeline(
    pipelineId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteEventPipeline'");
    if (!_config.unstableOperations["v2.deleteEventPipeline"]) {
      throw new Error("Unstable operation 'deleteEventPipeline' is disabled");
    }

    // verify required parameter 'pipelineId' is not null or undefined
    if (pipelineId === null || pipelineId === undefined) {
      throw new RequiredError("pipelineId", "deleteEventPipeline");
    }

    // Path Params
    const localVarPath =
      "/api/v2/events/config/pipelines/{pipeline_id}".replace(
        "{pipeline_id}",
        encodeURIComponent(String(pipelineId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.deleteEventPipeline")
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

  public async getEventPipeline(
    pipelineId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getEventPipeline'");
    if (!_config.unstableOperations["v2.getEventPipeline"]) {
      throw new Error("Unstable operation 'getEventPipeline' is disabled");
    }

    // verify required parameter 'pipelineId' is not null or undefined
    if (pipelineId === null || pipelineId === undefined) {
      throw new RequiredError("pipelineId", "getEventPipeline");
    }

    // Path Params
    const localVarPath =
      "/api/v2/events/config/pipelines/{pipeline_id}".replace(
        "{pipeline_id}",
        encodeURIComponent(String(pipelineId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.getEventPipeline")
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

  public async getEventPipelineOrder(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getEventPipelineOrder'");
    if (!_config.unstableOperations["v2.getEventPipelineOrder"]) {
      throw new Error("Unstable operation 'getEventPipelineOrder' is disabled");
    }

    // Path Params
    const localVarPath = "/api/v2/events/config/pipeline_order";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.getEventPipelineOrder")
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

  public async listEventPipelines(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listEventPipelines'");
    if (!_config.unstableOperations["v2.listEventPipelines"]) {
      throw new Error("Unstable operation 'listEventPipelines' is disabled");
    }

    // Path Params
    const localVarPath = "/api/v2/events/config/pipelines";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.listEventPipelines")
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

  public async updateEventPipeline(
    pipelineId: string,
    body: EventPipelineUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateEventPipeline'");
    if (!_config.unstableOperations["v2.updateEventPipeline"]) {
      throw new Error("Unstable operation 'updateEventPipeline' is disabled");
    }

    // verify required parameter 'pipelineId' is not null or undefined
    if (pipelineId === null || pipelineId === undefined) {
      throw new RequiredError("pipelineId", "updateEventPipeline");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateEventPipeline");
    }

    // Path Params
    const localVarPath =
      "/api/v2/events/config/pipelines/{pipeline_id}".replace(
        "{pipeline_id}",
        encodeURIComponent(String(pipelineId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.updateEventPipeline")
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
      ObjectSerializer.serialize(body, "EventPipelineUpdateRequest", ""),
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

  public async updateEventPipelineOrder(
    body: EventPipelineOrderUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateEventPipelineOrder'");
    if (!_config.unstableOperations["v2.updateEventPipelineOrder"]) {
      throw new Error(
        "Unstable operation 'updateEventPipelineOrder' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateEventPipelineOrder");
    }

    // Path Params
    const localVarPath = "/api/v2/events/config/pipeline_order";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.EventPipelinesApi.updateEventPipelineOrder")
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
      ObjectSerializer.serialize(body, "EventPipelineOrderUpdateRequest", ""),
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

export class EventPipelinesApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createEventPipeline
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createEventPipeline(
    response: ResponseContext
  ): Promise<EventPipelineResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: EventPipelineResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineResponse;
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
      const body: EventPipelineResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineResponse;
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
   * @params response Response returned by the server for a request to deleteEventPipeline
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteEventPipeline(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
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
   * @params response Response returned by the server for a request to getEventPipeline
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getEventPipeline(
    response: ResponseContext
  ): Promise<EventPipelineResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: EventPipelineResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineResponse;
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
      const body: EventPipelineResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineResponse;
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
   * @params response Response returned by the server for a request to getEventPipelineOrder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getEventPipelineOrder(
    response: ResponseContext
  ): Promise<EventPipelineOrderResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: EventPipelineOrderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineOrderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineOrderResponse;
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
      const body: EventPipelineOrderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineOrderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineOrderResponse;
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
   * @params response Response returned by the server for a request to listEventPipelines
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listEventPipelines(
    response: ResponseContext
  ): Promise<EventPipelinesListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: EventPipelinesListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelinesListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelinesListResponse;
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
      const body: EventPipelinesListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelinesListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelinesListResponse;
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
   * @params response Response returned by the server for a request to updateEventPipeline
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateEventPipeline(
    response: ResponseContext
  ): Promise<EventPipelineResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: EventPipelineResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineResponse;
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
      const body: EventPipelineResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineResponse;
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
   * @params response Response returned by the server for a request to updateEventPipelineOrder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateEventPipelineOrder(
    response: ResponseContext
  ): Promise<EventPipelineOrderResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: EventPipelineOrderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineOrderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineOrderResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: EventPipelineOrderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EventPipelineOrderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EventPipelineOrderResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface EventPipelinesApiCreateEventPipelineRequest {
  /**
   * The definition of the new event pipeline.
   * @type EventPipelineCreateRequest
   */
  body: EventPipelineCreateRequest;
}

export interface EventPipelinesApiDeleteEventPipelineRequest {
  /**
   * The ID of the event pipeline.
   * @type string
   */
  pipelineId: string;
}

export interface EventPipelinesApiGetEventPipelineRequest {
  /**
   * The ID of the event pipeline.
   * @type string
   */
  pipelineId: string;
}

export interface EventPipelinesApiUpdateEventPipelineRequest {
  /**
   * The ID of the event pipeline.
   * @type string
   */
  pipelineId: string;
  /**
   * The new definition of the event pipeline.
   * @type EventPipelineUpdateRequest
   */
  body: EventPipelineUpdateRequest;
}

export interface EventPipelinesApiUpdateEventPipelineOrderRequest {
  /**
   * The new event pipeline order.
   * @type EventPipelineOrderUpdateRequest
   */
  body: EventPipelineOrderUpdateRequest;
}

export class EventPipelinesApi {
  private requestFactory: EventPipelinesApiRequestFactory;
  private responseProcessor: EventPipelinesApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: EventPipelinesApiRequestFactory,
    responseProcessor?: EventPipelinesApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new EventPipelinesApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new EventPipelinesApiResponseProcessor(configuration);
  }

  /**
   * Create an event pipeline, with its processors, at the end of the pipeline order.
   * The `events_write_pipelines` permission also grants writing the pipeline's processors.
   * @param param The request object
   */
  public createEventPipeline(
    param: EventPipelinesApiCreateEventPipelineRequest,
    options?: Configuration
  ): Promise<EventPipelineResponse> {
    const requestContextPromise = this.requestFactory.createEventPipeline(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createEventPipeline(responseContext);
        });
    });
  }

  /**
   * Delete an event pipeline and its processors. Deleting a read-only integration pipeline returns 403.
   * @param param The request object
   */
  public deleteEventPipeline(
    param: EventPipelinesApiDeleteEventPipelineRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteEventPipeline(
      param.pipelineId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteEventPipeline(responseContext);
        });
    });
  }

  /**
   * Get an event pipeline of your organization, with its processors.
   * @param param The request object
   */
  public getEventPipeline(
    param: EventPipelinesApiGetEventPipelineRequest,
    options?: Configuration
  ): Promise<EventPipelineResponse> {
    const requestContextPromise = this.requestFactory.getEventPipeline(
      param.pipelineId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getEventPipeline(responseContext);
        });
    });
  }

  /**
   * Get the order in which event pipelines run, including read-only integration pipelines.
   * @param param The request object
   */
  public getEventPipelineOrder(
    options?: Configuration
  ): Promise<EventPipelineOrderResponse> {
    const requestContextPromise =
      this.requestFactory.getEventPipelineOrder(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getEventPipelineOrder(responseContext);
        });
    });
  }

  /**
   * Get every event pipeline of your organization, in processing order.
   * The list includes read-only integration pipelines.
   * @param param The request object
   */
  public listEventPipelines(
    options?: Configuration
  ): Promise<EventPipelinesListResponse> {
    const requestContextPromise =
      this.requestFactory.listEventPipelines(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listEventPipelines(responseContext);
        });
    });
  }

  /**
   * Replace an event pipeline, including its full ordered list of processors.
   * Any omitted optional attribute is reset, and omitting `processors` removes every processor.
   * The `events_write_pipelines` permission also grants writing the pipeline's processors.
   * Updating a read-only integration pipeline returns 403.
   * @param param The request object
   */
  public updateEventPipeline(
    param: EventPipelinesApiUpdateEventPipelineRequest,
    options?: Configuration
  ): Promise<EventPipelineResponse> {
    const requestContextPromise = this.requestFactory.updateEventPipeline(
      param.pipelineId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateEventPipeline(responseContext);
        });
    });
  }

  /**
   * Set the order in which event pipelines run. The request must list the ID of every event pipeline
   * in the organization, including read-only integration pipelines, each exactly once.
   * @param param The request object
   */
  public updateEventPipelineOrder(
    param: EventPipelinesApiUpdateEventPipelineOrderRequest,
    options?: Configuration
  ): Promise<EventPipelineOrderResponse> {
    const requestContextPromise = this.requestFactory.updateEventPipelineOrder(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateEventPipelineOrder(
            responseContext
          );
        });
    });
  }
}

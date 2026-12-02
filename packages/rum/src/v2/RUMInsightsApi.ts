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
import { AggregatedLongTasksRequest } from "./models/AggregatedLongTasksRequest";
import { AggregatedLongTasksResponse } from "./models/AggregatedLongTasksResponse";
import { AggregatedWaterfallRequest } from "./models/AggregatedWaterfallRequest";
import { AggregatedWaterfallResponse } from "./models/AggregatedWaterfallResponse";
import { APIErrorResponse } from "./models/APIErrorResponse";
import { JSONAPIErrorResponse } from "./models/JSONAPIErrorResponse";
import { version } from "../version";

export class RUMInsightsApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("rum", version);
    }
  }
  public async queryAggregatedLongTasks(
    body: AggregatedLongTasksRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'queryAggregatedLongTasks'");
    if (!_config.unstableOperations["v2.queryAggregatedLongTasks"]) {
      throw new Error(
        "Unstable operation 'queryAggregatedLongTasks' is disabled. Enable it by setting `configuration.unstableOperations['v2.queryAggregatedLongTasks'] = true`",
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "queryAggregatedLongTasks");
    }

    // Path Params
    const localVarPath = "/api/v2/rum/query/insight/aggregated_long_tasks";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.RUMInsightsApi.queryAggregatedLongTasks",
      RUMInsightsApi.operationServers,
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
      serialize(body, TypingInfo, "AggregatedLongTasksRequest", ""),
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

  public async queryAggregatedWaterfall(
    body: AggregatedWaterfallRequest,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'queryAggregatedWaterfall'");
    if (!_config.unstableOperations["v2.queryAggregatedWaterfall"]) {
      throw new Error(
        "Unstable operation 'queryAggregatedWaterfall' is disabled. Enable it by setting `configuration.unstableOperations['v2.queryAggregatedWaterfall'] = true`",
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "queryAggregatedWaterfall");
    }

    // Path Params
    const localVarPath = "/api/v2/rum/query/insight/aggregated_waterfall";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.RUMInsightsApi.queryAggregatedWaterfall",
      RUMInsightsApi.operationServers,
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
      serialize(body, TypingInfo, "AggregatedWaterfallRequest", ""),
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

export class RUMInsightsApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to queryAggregatedLongTasks
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async queryAggregatedLongTasks(
    response: ResponseContext,
  ): Promise<AggregatedLongTasksResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 201) {
      const body: AggregatedLongTasksResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "AggregatedLongTasksResponse",
      ) as AggregatedLongTasksResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 401) {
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
    if (response.httpStatusCode === 429) {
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
      const body: AggregatedLongTasksResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "AggregatedLongTasksResponse",
        "",
      ) as AggregatedLongTasksResponse;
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
   * @params response Response returned by the server for a request to queryAggregatedWaterfall
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async queryAggregatedWaterfall(
    response: ResponseContext,
  ): Promise<AggregatedWaterfallResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 201) {
      const body: AggregatedWaterfallResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "AggregatedWaterfallResponse",
      ) as AggregatedWaterfallResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 401) {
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
    if (response.httpStatusCode === 429) {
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
      const body: AggregatedWaterfallResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "AggregatedWaterfallResponse",
        "",
      ) as AggregatedWaterfallResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface RUMInsightsApiQueryAggregatedLongTasksRequest {
  /**
   * @type AggregatedLongTasksRequest
   */
  body: AggregatedLongTasksRequest;
}

export interface RUMInsightsApiQueryAggregatedWaterfallRequest {
  /**
   * @type AggregatedWaterfallRequest
   */
  body: AggregatedWaterfallRequest;
}

export class RUMInsightsApi {
  private requestFactory: RUMInsightsApiRequestFactory;
  private responseProcessor: RUMInsightsApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: RUMInsightsApiRequestFactory,
    responseProcessor?: RUMInsightsApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory || new RUMInsightsApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new RUMInsightsApiResponseProcessor();
  }

  /**
   * Get aggregated long task data for a RUM view, grouped by invoker type and sampled across
   * multiple view instances.
   * @param param The request object
   */
  public queryAggregatedLongTasks(
    param: RUMInsightsApiQueryAggregatedLongTasksRequest,
    options?: Configuration,
  ): Promise<AggregatedLongTasksResponse> {
    const requestContextPromise = this.requestFactory.queryAggregatedLongTasks(
      param.body,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.queryAggregatedLongTasks(
            responseContext,
          );
        });
    });
  }

  /**
   * Get aggregated network resource waterfall data for a RUM view, sampled across multiple view
   * instances.
   * @param param The request object
   */
  public queryAggregatedWaterfall(
    param: RUMInsightsApiQueryAggregatedWaterfallRequest,
    options?: Configuration,
  ): Promise<AggregatedWaterfallResponse> {
    const requestContextPromise = this.requestFactory.queryAggregatedWaterfall(
      param.body,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.queryAggregatedWaterfall(
            responseContext,
          );
        });
    });
  }
}

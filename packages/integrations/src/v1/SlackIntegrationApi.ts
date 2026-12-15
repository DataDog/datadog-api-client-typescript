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
import { SlackIntegrationChannel } from "./models/SlackIntegrationChannel";
import { version } from "../version";

export class SlackIntegrationApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("integrations", version);
    }
  }
  public async createSlackIntegrationChannel(
    accountName: string,
    body: SlackIntegrationChannel,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'accountName' is not null or undefined
    if (accountName === null || accountName === undefined) {
      throw new RequiredError("accountName", "createSlackIntegrationChannel");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createSlackIntegrationChannel");
    }

    // Path Params
    const localVarPath =
      "/api/v1/integration/slack/configuration/accounts/{account_name}/channels".replace(
        "{account_name}",
        encodeURIComponent(String(accountName)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.SlackIntegrationApi.createSlackIntegrationChannel",
      SlackIntegrationApi.operationServers,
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
      serialize(body, TypingInfo, "SlackIntegrationChannel", ""),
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

  public async getSlackIntegrationChannel(
    accountName: string,
    channelName: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'accountName' is not null or undefined
    if (accountName === null || accountName === undefined) {
      throw new RequiredError("accountName", "getSlackIntegrationChannel");
    }

    // verify required parameter 'channelName' is not null or undefined
    if (channelName === null || channelName === undefined) {
      throw new RequiredError("channelName", "getSlackIntegrationChannel");
    }

    // Path Params
    const localVarPath =
      "/api/v1/integration/slack/configuration/accounts/{account_name}/channels/{channel_name}"
        .replace("{account_name}", encodeURIComponent(String(accountName)))
        .replace("{channel_name}", encodeURIComponent(String(channelName)));

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.SlackIntegrationApi.getSlackIntegrationChannel",
      SlackIntegrationApi.operationServers,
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

  public async getSlackIntegrationChannels(
    accountName: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'accountName' is not null or undefined
    if (accountName === null || accountName === undefined) {
      throw new RequiredError("accountName", "getSlackIntegrationChannels");
    }

    // Path Params
    const localVarPath =
      "/api/v1/integration/slack/configuration/accounts/{account_name}/channels".replace(
        "{account_name}",
        encodeURIComponent(String(accountName)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.SlackIntegrationApi.getSlackIntegrationChannels",
      SlackIntegrationApi.operationServers,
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

  public async removeSlackIntegrationChannel(
    accountName: string,
    channelName: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'accountName' is not null or undefined
    if (accountName === null || accountName === undefined) {
      throw new RequiredError("accountName", "removeSlackIntegrationChannel");
    }

    // verify required parameter 'channelName' is not null or undefined
    if (channelName === null || channelName === undefined) {
      throw new RequiredError("channelName", "removeSlackIntegrationChannel");
    }

    // Path Params
    const localVarPath =
      "/api/v1/integration/slack/configuration/accounts/{account_name}/channels/{channel_name}"
        .replace("{account_name}", encodeURIComponent(String(accountName)))
        .replace("{channel_name}", encodeURIComponent(String(channelName)));

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.SlackIntegrationApi.removeSlackIntegrationChannel",
      SlackIntegrationApi.operationServers,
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

  public async updateSlackIntegrationChannel(
    accountName: string,
    channelName: string,
    body: SlackIntegrationChannel,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'accountName' is not null or undefined
    if (accountName === null || accountName === undefined) {
      throw new RequiredError("accountName", "updateSlackIntegrationChannel");
    }

    // verify required parameter 'channelName' is not null or undefined
    if (channelName === null || channelName === undefined) {
      throw new RequiredError("channelName", "updateSlackIntegrationChannel");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateSlackIntegrationChannel");
    }

    // Path Params
    const localVarPath =
      "/api/v1/integration/slack/configuration/accounts/{account_name}/channels/{channel_name}"
        .replace("{account_name}", encodeURIComponent(String(accountName)))
        .replace("{channel_name}", encodeURIComponent(String(channelName)));

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.SlackIntegrationApi.updateSlackIntegrationChannel",
      SlackIntegrationApi.operationServers,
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
      serialize(body, TypingInfo, "SlackIntegrationChannel", ""),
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

export class SlackIntegrationApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createSlackIntegrationChannel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createSlackIntegrationChannel(
    response: ResponseContext,
  ): Promise<SlackIntegrationChannel> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SlackIntegrationChannel = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SlackIntegrationChannel",
      ) as SlackIntegrationChannel;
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
      const body: SlackIntegrationChannel = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SlackIntegrationChannel",
        "",
      ) as SlackIntegrationChannel;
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
   * @params response Response returned by the server for a request to getSlackIntegrationChannel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSlackIntegrationChannel(
    response: ResponseContext,
  ): Promise<SlackIntegrationChannel> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SlackIntegrationChannel = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SlackIntegrationChannel",
      ) as SlackIntegrationChannel;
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
      const body: SlackIntegrationChannel = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SlackIntegrationChannel",
        "",
      ) as SlackIntegrationChannel;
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
   * @params response Response returned by the server for a request to getSlackIntegrationChannels
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getSlackIntegrationChannels(
    response: ResponseContext,
  ): Promise<Array<SlackIntegrationChannel>> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: Array<SlackIntegrationChannel> = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "Array<SlackIntegrationChannel>",
      ) as Array<SlackIntegrationChannel>;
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
      const body: Array<SlackIntegrationChannel> = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "Array<SlackIntegrationChannel>",
        "",
      ) as Array<SlackIntegrationChannel>;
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
   * @params response Response returned by the server for a request to removeSlackIntegrationChannel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async removeSlackIntegrationChannel(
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
   * @params response Response returned by the server for a request to updateSlackIntegrationChannel
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateSlackIntegrationChannel(
    response: ResponseContext,
  ): Promise<SlackIntegrationChannel> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SlackIntegrationChannel = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SlackIntegrationChannel",
      ) as SlackIntegrationChannel;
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
      const body: SlackIntegrationChannel = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SlackIntegrationChannel",
        "",
      ) as SlackIntegrationChannel;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface SlackIntegrationApiCreateSlackIntegrationChannelRequest {
  /**
   * Your Slack account name.
   * @type string
   */
  accountName: string;
  /**
   * Payload describing Slack channel to be created
   * @type SlackIntegrationChannel
   */
  body: SlackIntegrationChannel;
}

export interface SlackIntegrationApiGetSlackIntegrationChannelRequest {
  /**
   * Your Slack account name.
   * @type string
   */
  accountName: string;
  /**
   * The name of the Slack channel being operated on.
   * @type string
   */
  channelName: string;
}

export interface SlackIntegrationApiGetSlackIntegrationChannelsRequest {
  /**
   * Your Slack account name.
   * @type string
   */
  accountName: string;
}

export interface SlackIntegrationApiRemoveSlackIntegrationChannelRequest {
  /**
   * Your Slack account name.
   * @type string
   */
  accountName: string;
  /**
   * The name of the Slack channel being operated on.
   * @type string
   */
  channelName: string;
}

export interface SlackIntegrationApiUpdateSlackIntegrationChannelRequest {
  /**
   * Your Slack account name.
   * @type string
   */
  accountName: string;
  /**
   * The name of the Slack channel being operated on.
   * @type string
   */
  channelName: string;
  /**
   * Payload describing fields and values to be updated.
   * @type SlackIntegrationChannel
   */
  body: SlackIntegrationChannel;
}

export class SlackIntegrationApi {
  private requestFactory: SlackIntegrationApiRequestFactory;
  private responseProcessor: SlackIntegrationApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: SlackIntegrationApiRequestFactory,
    responseProcessor?: SlackIntegrationApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory ||
      new SlackIntegrationApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new SlackIntegrationApiResponseProcessor();
  }

  /**
   * Add a channel to your Datadog-Slack integration.
   * @param param The request object
   */
  public createSlackIntegrationChannel(
    param: SlackIntegrationApiCreateSlackIntegrationChannelRequest,
    options?: Configuration,
  ): Promise<SlackIntegrationChannel> {
    const requestContextPromise =
      this.requestFactory.createSlackIntegrationChannel(
        param.accountName,
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createSlackIntegrationChannel(
            responseContext,
          );
        });
    });
  }

  /**
   * Get a channel configured for your Datadog-Slack integration.
   * @param param The request object
   */
  public getSlackIntegrationChannel(
    param: SlackIntegrationApiGetSlackIntegrationChannelRequest,
    options?: Configuration,
  ): Promise<SlackIntegrationChannel> {
    const requestContextPromise =
      this.requestFactory.getSlackIntegrationChannel(
        param.accountName,
        param.channelName,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSlackIntegrationChannel(
            responseContext,
          );
        });
    });
  }

  /**
   * Get a list of all channels configured for your Datadog-Slack integration.
   * @param param The request object
   */
  public getSlackIntegrationChannels(
    param: SlackIntegrationApiGetSlackIntegrationChannelsRequest,
    options?: Configuration,
  ): Promise<Array<SlackIntegrationChannel>> {
    const requestContextPromise =
      this.requestFactory.getSlackIntegrationChannels(
        param.accountName,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getSlackIntegrationChannels(
            responseContext,
          );
        });
    });
  }

  /**
   * Remove a channel from your Datadog-Slack integration.
   * @param param The request object
   */
  public removeSlackIntegrationChannel(
    param: SlackIntegrationApiRemoveSlackIntegrationChannelRequest,
    options?: Configuration,
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.removeSlackIntegrationChannel(
        param.accountName,
        param.channelName,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.removeSlackIntegrationChannel(
            responseContext,
          );
        });
    });
  }

  /**
   * Update a channel used in your Datadog-Slack integration.
   * @param param The request object
   */
  public updateSlackIntegrationChannel(
    param: SlackIntegrationApiUpdateSlackIntegrationChannelRequest,
    options?: Configuration,
  ): Promise<SlackIntegrationChannel> {
    const requestContextPromise =
      this.requestFactory.updateSlackIntegrationChannel(
        param.accountName,
        param.channelName,
        param.body,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateSlackIntegrationChannel(
            responseContext,
          );
        });
    });
  }
}

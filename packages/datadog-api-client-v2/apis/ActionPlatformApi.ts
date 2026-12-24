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

import { ActionPlatformCatalogBundleResponse } from "../models/ActionPlatformCatalogBundleResponse";
import { ActionPlatformCatalogResponse } from "../models/ActionPlatformCatalogResponse";
import { ActionPlatformConnection } from "../models/ActionPlatformConnection";
import { ActionPlatformConnectionsResponse } from "../models/ActionPlatformConnectionsResponse";
import { ActionPlatformCreateSavedActionRequest } from "../models/ActionPlatformCreateSavedActionRequest";
import { ActionPlatformSavedAction } from "../models/ActionPlatformSavedAction";
import { ActionPlatformSavedActionResponse } from "../models/ActionPlatformSavedActionResponse";
import { ActionPlatformSavedActionsResponse } from "../models/ActionPlatformSavedActionsResponse";
import { ActionPlatformUpdateSavedActionRequest } from "../models/ActionPlatformUpdateSavedActionRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class ActionPlatformApiRequestFactory extends BaseAPIRequestFactory {
  public async createActionPlatformSavedAction(
    body: ActionPlatformCreateSavedActionRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createActionPlatformSavedAction");
    }

    // Path Params
    const localVarPath = "/api/v2/saved_action";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.createActionPlatformSavedAction")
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
        "ActionPlatformCreateSavedActionRequest",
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

  public async deleteActionPlatformSavedAction(
    savedActionId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'savedActionId' is not null or undefined
    if (savedActionId === null || savedActionId === undefined) {
      throw new RequiredError(
        "savedActionId",
        "deleteActionPlatformSavedAction"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/saved_action/{saved_action_id}".replace(
      "{saved_action_id}",
      encodeURIComponent(String(savedActionId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.deleteActionPlatformSavedAction")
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

  public async getActionPlatformBundle(
    bundleName: string,
    client?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'bundleName' is not null or undefined
    if (bundleName === null || bundleName === undefined) {
      throw new RequiredError("bundleName", "getActionPlatformBundle");
    }

    // Path Params
    const localVarPath = "/api/v2/workflow_actions/{bundle_name}".replace(
      "{bundle_name}",
      encodeURIComponent(String(bundleName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.getActionPlatformBundle")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (client !== undefined) {
      requestContext.setQueryParam(
        "client",
        ObjectSerializer.serialize(client, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
    ]);

    return requestContext;
  }

  public async listActionConnections(
    pageSize?: Int64Input,
    pageNumber?: Int64Input,
    filterIntegration?: Array<string>,
    filterSearch?: string,
    filterTags?: Array<string>,
    filterEnvironment?: string,
    filterConnectionIds?: Array<string>,
    filterCreatorIds?: Array<string>,
    sort?: Array<string>,
    include?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/actions/connections";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.listActionConnections")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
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
    if (filterIntegration !== undefined) {
      requestContext.setQueryParam(
        "filter[integration]",
        ObjectSerializer.serialize(filterIntegration, "Array<string>", ""),
        "multi"
      );
    }
    if (filterSearch !== undefined) {
      requestContext.setQueryParam(
        "filter[search]",
        ObjectSerializer.serialize(filterSearch, "string", ""),
        ""
      );
    }
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "Array<string>", ""),
        "multi"
      );
    }
    if (filterEnvironment !== undefined) {
      requestContext.setQueryParam(
        "filter[environment]",
        ObjectSerializer.serialize(filterEnvironment, "string", ""),
        ""
      );
    }
    if (filterConnectionIds !== undefined) {
      requestContext.setQueryParam(
        "filter[connection_ids]",
        ObjectSerializer.serialize(filterConnectionIds, "Array<string>", ""),
        "multi"
      );
    }
    if (filterCreatorIds !== undefined) {
      requestContext.setQueryParam(
        "filter[creator_ids]",
        ObjectSerializer.serialize(filterCreatorIds, "Array<string>", ""),
        "multi"
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "Array<string>", ""),
        "multi"
      );
    }
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "string", ""),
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

  public async listActionPlatformBundles(
    client?: string,
    filterIntegrations?: string,
    filterEnvironments?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/workflow_actions";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.listActionPlatformBundles")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (client !== undefined) {
      requestContext.setQueryParam(
        "client",
        ObjectSerializer.serialize(client, "string", ""),
        ""
      );
    }
    if (filterIntegrations !== undefined) {
      requestContext.setQueryParam(
        "filter[integrations]",
        ObjectSerializer.serialize(filterIntegrations, "string", ""),
        ""
      );
    }
    if (filterEnvironments !== undefined) {
      requestContext.setQueryParam(
        "filter[environments]",
        ObjectSerializer.serialize(filterEnvironments, "string", ""),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
    ]);

    return requestContext;
  }

  public async listActionPlatformSavedActions(
    pageSize?: Int64Input,
    pageNumber?: Int64Input,
    filterSearchTextLike?: string,
    client?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/saved_action";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.listActionPlatformSavedActions")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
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
    if (filterSearchTextLike !== undefined) {
      requestContext.setQueryParam(
        "filter[search_text_like]",
        ObjectSerializer.serialize(filterSearchTextLike, "string", ""),
        ""
      );
    }
    if (client !== undefined) {
      requestContext.setQueryParam(
        "client",
        ObjectSerializer.serialize(client, "string", ""),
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

  public async updateActionPlatformSavedAction(
    savedActionId: string,
    body: ActionPlatformUpdateSavedActionRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'savedActionId' is not null or undefined
    if (savedActionId === null || savedActionId === undefined) {
      throw new RequiredError(
        "savedActionId",
        "updateActionPlatformSavedAction"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateActionPlatformSavedAction");
    }

    // Path Params
    const localVarPath = "/api/v2/saved_action/{saved_action_id}".replace(
      "{saved_action_id}",
      encodeURIComponent(String(savedActionId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ActionPlatformApi.updateActionPlatformSavedAction")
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
        "ActionPlatformUpdateSavedActionRequest",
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

export class ActionPlatformApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createActionPlatformSavedAction
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createActionPlatformSavedAction(
    response: ResponseContext
  ): Promise<ActionPlatformSavedActionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ActionPlatformSavedActionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformSavedActionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformSavedActionResponse;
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
      const body: ActionPlatformSavedActionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformSavedActionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformSavedActionResponse;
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
   * @params response Response returned by the server for a request to deleteActionPlatformSavedAction
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteActionPlatformSavedAction(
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
   * @params response Response returned by the server for a request to getActionPlatformBundle
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getActionPlatformBundle(
    response: ResponseContext
  ): Promise<ActionPlatformCatalogBundleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ActionPlatformCatalogBundleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformCatalogBundleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformCatalogBundleResponse;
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
      const body: ActionPlatformCatalogBundleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformCatalogBundleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformCatalogBundleResponse;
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
   * @params response Response returned by the server for a request to listActionConnections
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listActionConnections(
    response: ResponseContext
  ): Promise<ActionPlatformConnectionsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ActionPlatformConnectionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformConnectionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformConnectionsResponse;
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
      const body: ActionPlatformConnectionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformConnectionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformConnectionsResponse;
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
   * @params response Response returned by the server for a request to listActionPlatformBundles
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listActionPlatformBundles(
    response: ResponseContext
  ): Promise<ActionPlatformCatalogResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ActionPlatformCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ActionPlatformCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ActionPlatformCatalogResponse;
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
      const body: ActionPlatformCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ActionPlatformCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ActionPlatformCatalogResponse;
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
   * @params response Response returned by the server for a request to listActionPlatformSavedActions
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listActionPlatformSavedActions(
    response: ResponseContext
  ): Promise<ActionPlatformSavedActionsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ActionPlatformSavedActionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformSavedActionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformSavedActionsResponse;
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
      const body: ActionPlatformSavedActionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformSavedActionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformSavedActionsResponse;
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
   * @params response Response returned by the server for a request to updateActionPlatformSavedAction
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateActionPlatformSavedAction(
    response: ResponseContext
  ): Promise<ActionPlatformSavedActionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ActionPlatformSavedActionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformSavedActionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformSavedActionResponse;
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
      const body: ActionPlatformSavedActionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ActionPlatformSavedActionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ActionPlatformSavedActionResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface ActionPlatformApiCreateActionPlatformSavedActionRequest {
  /**
   * Request document.
   * @type ActionPlatformCreateSavedActionRequest
   */
  body: ActionPlatformCreateSavedActionRequest;
}

export interface ActionPlatformApiDeleteActionPlatformSavedActionRequest {
  /**
   * Resource identifier.
   * @type string
   */
  savedActionId: string;
}

export interface ActionPlatformApiGetActionPlatformBundleRequest {
  /**
   * Resource identifier.
   * @type string
   */
  bundleName: string;
  /**
   * Legacy client selector. The API accepts this unwrapped query parameter.
   * @type string
   */
  client?: string;
}

export interface ActionPlatformApiListActionConnectionsRequest {
  /**
   * Number of resources per page. Defaults to 50.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Zero-based page number. Defaults to 0.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Integration types to include, such as AWS, HTTP, or RemoteAction.
   * @type Array<string>
   */
  filterIntegration?: Array<string>;
  /**
   * Comma-separated search terms to match against connections.
   * @type string
   */
  filterSearch?: string;
  /**
   * Connection tags to filter by.
   * @type Array<string>
   */
  filterTags?: Array<string>;
  /**
   * Connection environment to filter by.
   * @type string
   */
  filterEnvironment?: string;
  /**
   * Connection identifiers to include.
   * @type Array<string>
   */
  filterConnectionIds?: Array<string>;
  /**
   * Creator identifiers to include.
   * @type Array<string>
   */
  filterCreatorIds?: Array<string>;
  /**
   * Sort fields, such as connection_name or created_at. Prefix a field with `-` for descending order.
   * @type Array<string>
   */
  sort?: Array<string>;
  /**
   * Related resources to include in the response.
   * @type string
   */
  include?: string;
}

export interface ActionPlatformApiListActionPlatformBundlesRequest {
  /**
   * Legacy client selector. The API accepts this unwrapped query parameter.
   * @type string
   */
  client?: string;
  /**
   * Comma-separated integration enum names to include, such as INTEGRATION_AWS.
   * @type string
   */
  filterIntegrations?: string;
  /**
   * Comma-separated action environments to include, such as aws or azure.
   * @type string
   */
  filterEnvironments?: string;
}

export interface ActionPlatformApiListActionPlatformSavedActionsRequest {
  /**
   * Number of resources per page. Defaults to 50.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Zero-based page number. Defaults to 0.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Text to match against saved actions.
   * @type string
   */
  filterSearchTextLike?: string;
  /**
   * Legacy client selector. The API accepts this unwrapped query parameter.
   * @type string
   */
  client?: string;
}

export interface ActionPlatformApiUpdateActionPlatformSavedActionRequest {
  /**
   * Resource identifier.
   * @type string
   */
  savedActionId: string;
  /**
   * Request document.
   * @type ActionPlatformUpdateSavedActionRequest
   */
  body: ActionPlatformUpdateSavedActionRequest;
}

export class ActionPlatformApi {
  private requestFactory: ActionPlatformApiRequestFactory;
  private responseProcessor: ActionPlatformApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: ActionPlatformApiRequestFactory,
    responseProcessor?: ActionPlatformApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new ActionPlatformApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new ActionPlatformApiResponseProcessor(configuration);
  }

  /**
   * Create a saved action. This API requires a registered application key with Actions API access
   * enabled.
   * @param param The request object
   */
  public createActionPlatformSavedAction(
    param: ActionPlatformApiCreateActionPlatformSavedActionRequest,
    options?: Configuration
  ): Promise<ActionPlatformSavedActionResponse> {
    const requestContextPromise =
      this.requestFactory.createActionPlatformSavedAction(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createActionPlatformSavedAction(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a saved action. This API requires a registered application key with Actions API access
   * enabled.
   * @param param The request object
   */
  public deleteActionPlatformSavedAction(
    param: ActionPlatformApiDeleteActionPlatformSavedActionRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteActionPlatformSavedAction(
        param.savedActionId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteActionPlatformSavedAction(
            responseContext
          );
        });
    });
  }

  /**
   * Get an action bundle manifest. This API requires a registered application key with Actions API
   * access enabled. OAuth bearer tokens are not supported by this endpoint.
   * @param param The request object
   */
  public getActionPlatformBundle(
    param: ActionPlatformApiGetActionPlatformBundleRequest,
    options?: Configuration
  ): Promise<ActionPlatformCatalogBundleResponse> {
    const requestContextPromise = this.requestFactory.getActionPlatformBundle(
      param.bundleName,
      param.client,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getActionPlatformBundle(
            responseContext
          );
        });
    });
  }

  /**
   * List action connections. This API requires a registered application key with Actions API access
   * enabled.
   * @param param The request object
   */
  public listActionConnections(
    param: ActionPlatformApiListActionConnectionsRequest = {},
    options?: Configuration
  ): Promise<ActionPlatformConnectionsResponse> {
    const requestContextPromise = this.requestFactory.listActionConnections(
      param.pageSize,
      param.pageNumber,
      param.filterIntegration,
      param.filterSearch,
      param.filterTags,
      param.filterEnvironment,
      param.filterConnectionIds,
      param.filterCreatorIds,
      param.sort,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listActionConnections(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listActionConnections returning a generator with all the items.
   */
  public async *listActionConnectionsWithPagination(
    param: ActionPlatformApiListActionConnectionsRequest = {},
    options?: Configuration
  ): AsyncGenerator<ActionPlatformConnection> {
    let pageSize = None;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    param.pageNumber = 0;
    while (true) {
      const requestContext = await this.requestFactory.listActionConnections(
        param.pageSize,
        param.pageNumber,
        param.filterIntegration,
        param.filterSearch,
        param.filterTags,
        param.filterEnvironment,
        param.filterConnectionIds,
        param.filterCreatorIds,
        param.sort,
        param.include,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listActionConnections(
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
      param.pageNumber = Number(param.pageNumber) + 1;
    }
  }

  /**
   * List action bundles. This API requires a registered application key with Actions API access
   * enabled. OAuth bearer tokens are not supported by this endpoint.
   * @param param The request object
   */
  public listActionPlatformBundles(
    param: ActionPlatformApiListActionPlatformBundlesRequest = {},
    options?: Configuration
  ): Promise<ActionPlatformCatalogResponse> {
    const requestContextPromise = this.requestFactory.listActionPlatformBundles(
      param.client,
      param.filterIntegrations,
      param.filterEnvironments,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listActionPlatformBundles(
            responseContext
          );
        });
    });
  }

  /**
   * List saved actions. This API requires a registered application key with Actions API access enabled.
   * @param param The request object
   */
  public listActionPlatformSavedActions(
    param: ActionPlatformApiListActionPlatformSavedActionsRequest = {},
    options?: Configuration
  ): Promise<ActionPlatformSavedActionsResponse> {
    const requestContextPromise =
      this.requestFactory.listActionPlatformSavedActions(
        param.pageSize,
        param.pageNumber,
        param.filterSearchTextLike,
        param.client,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listActionPlatformSavedActions(
            responseContext
          );
        });
    });
  }

  /**
   * Provide a paginated version of listActionPlatformSavedActions returning a generator with all the items.
   */
  public async *listActionPlatformSavedActionsWithPagination(
    param: ActionPlatformApiListActionPlatformSavedActionsRequest = {},
    options?: Configuration
  ): AsyncGenerator<ActionPlatformSavedAction> {
    let pageSize = None;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    param.pageNumber = 0;
    while (true) {
      const requestContext =
        await this.requestFactory.listActionPlatformSavedActions(
          param.pageSize,
          param.pageNumber,
          param.filterSearchTextLike,
          param.client,
          options
        );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response =
        await this.responseProcessor.listActionPlatformSavedActions(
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
      param.pageNumber = Number(param.pageNumber) + 1;
    }
  }

  /**
   * Update a saved action. This API requires a registered application key with Actions API access
   * enabled.
   * @param param The request object
   */
  public updateActionPlatformSavedAction(
    param: ActionPlatformApiUpdateActionPlatformSavedActionRequest,
    options?: Configuration
  ): Promise<ActionPlatformSavedActionResponse> {
    const requestContextPromise =
      this.requestFactory.updateActionPlatformSavedAction(
        param.savedActionId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateActionPlatformSavedAction(
            responseContext
          );
        });
    });
  }
}

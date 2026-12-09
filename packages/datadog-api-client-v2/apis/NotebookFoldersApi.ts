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
import { FolderCreateRequest } from "../models/FolderCreateRequest";
import { FolderDetailResponse } from "../models/FolderDetailResponse";
import { FolderInclude } from "../models/FolderInclude";
import { FolderItemParentAddRequest } from "../models/FolderItemParentAddRequest";
import { FolderItemParentRequest } from "../models/FolderItemParentRequest";
import { FolderItemParentResponse } from "../models/FolderItemParentResponse";
import { FolderItemsRequest } from "../models/FolderItemsRequest";
import { FolderItemsResponse } from "../models/FolderItemsResponse";
import { FolderListResponse } from "../models/FolderListResponse";
import { FolderResponse } from "../models/FolderResponse";
import { FolderUpdateRequest } from "../models/FolderUpdateRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class NotebookFoldersApiRequestFactory extends BaseAPIRequestFactory {
  public async addFolderItemParent(
    item: string,
    body: FolderItemParentAddRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'addFolderItemParent'");
    if (!_config.unstableOperations["v2.addFolderItemParent"]) {
      throw new Error("Unstable operation 'addFolderItemParent' is disabled");
    }

    // verify required parameter 'item' is not null or undefined
    if (item === null || item === undefined) {
      throw new RequiredError("item", "addFolderItemParent");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "addFolderItemParent");
    }

    // Path Params
    const localVarPath =
      "/api/v2/folders/items/{item}/relationships/parent".replace(
        "{item}",
        encodeURIComponent(String(item))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.addFolderItemParent")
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
      ObjectSerializer.serialize(body, "FolderItemParentAddRequest", ""),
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

  public async addFolderItems(
    folderId: string,
    body: FolderItemsRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'addFolderItems'");
    if (!_config.unstableOperations["v2.addFolderItems"]) {
      throw new Error("Unstable operation 'addFolderItems' is disabled");
    }

    // verify required parameter 'folderId' is not null or undefined
    if (folderId === null || folderId === undefined) {
      throw new RequiredError("folderId", "addFolderItems");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "addFolderItems");
    }

    // Path Params
    const localVarPath =
      "/api/v2/folders/{folder_id}/relationships/items".replace(
        "{folder_id}",
        encodeURIComponent(String(folderId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.addFolderItems")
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
      ObjectSerializer.serialize(body, "FolderItemsRequest", ""),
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

  public async createFolder(
    body: FolderCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createFolder'");
    if (!_config.unstableOperations["v2.createFolder"]) {
      throw new Error("Unstable operation 'createFolder' is disabled");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createFolder");
    }

    // Path Params
    const localVarPath = "/api/v2/folders";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.createFolder")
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
      ObjectSerializer.serialize(body, "FolderCreateRequest", ""),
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

  public async deleteFolder(
    folderId: string,
    recursiveDelete?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteFolder'");
    if (!_config.unstableOperations["v2.deleteFolder"]) {
      throw new Error("Unstable operation 'deleteFolder' is disabled");
    }

    // verify required parameter 'folderId' is not null or undefined
    if (folderId === null || folderId === undefined) {
      throw new RequiredError("folderId", "deleteFolder");
    }

    // Path Params
    const localVarPath = "/api/v2/folders/{folder_id}".replace(
      "{folder_id}",
      encodeURIComponent(String(folderId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.deleteFolder")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (recursiveDelete !== undefined) {
      requestContext.setQueryParam(
        "recursiveDelete",
        ObjectSerializer.serialize(recursiveDelete, "boolean", ""),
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

  public async getFolder(
    folderId: string,
    include?: FolderInclude,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getFolder'");
    if (!_config.unstableOperations["v2.getFolder"]) {
      throw new Error("Unstable operation 'getFolder' is disabled");
    }

    // verify required parameter 'folderId' is not null or undefined
    if (folderId === null || folderId === undefined) {
      throw new RequiredError("folderId", "getFolder");
    }

    // Path Params
    const localVarPath = "/api/v2/folders/{folder_id}".replace(
      "{folder_id}",
      encodeURIComponent(String(folderId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.getFolder")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "FolderInclude", ""),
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

  public async listFolderItems(
    folderId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listFolderItems'");
    if (!_config.unstableOperations["v2.listFolderItems"]) {
      throw new Error("Unstable operation 'listFolderItems' is disabled");
    }

    // verify required parameter 'folderId' is not null or undefined
    if (folderId === null || folderId === undefined) {
      throw new RequiredError("folderId", "listFolderItems");
    }

    // Path Params
    const localVarPath = "/api/v2/folders/{folder_id}/items".replace(
      "{folder_id}",
      encodeURIComponent(String(folderId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.listFolderItems")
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

  public async listFolders(
    filterFavorited?: boolean,
    filterQ?: string,
    filterAuthorId?: string,
    filterTeamId?: string,
    filterRootOnly?: boolean,
    filterResourceId?: string,
    pageNumber?: Int64Input,
    pageSize?: Int64Input,
    sort?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listFolders'");
    if (!_config.unstableOperations["v2.listFolders"]) {
      throw new Error("Unstable operation 'listFolders' is disabled");
    }

    // Path Params
    const localVarPath = "/api/v2/folders";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.listFolders")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFavorited !== undefined) {
      requestContext.setQueryParam(
        "filter[favorited]",
        ObjectSerializer.serialize(filterFavorited, "boolean", ""),
        ""
      );
    }
    if (filterQ !== undefined) {
      requestContext.setQueryParam(
        "filter[q]",
        ObjectSerializer.serialize(filterQ, "string", ""),
        ""
      );
    }
    if (filterAuthorId !== undefined) {
      requestContext.setQueryParam(
        "filter[author_id]",
        ObjectSerializer.serialize(filterAuthorId, "string", ""),
        ""
      );
    }
    if (filterTeamId !== undefined) {
      requestContext.setQueryParam(
        "filter[team_id]",
        ObjectSerializer.serialize(filterTeamId, "string", ""),
        ""
      );
    }
    if (filterRootOnly !== undefined) {
      requestContext.setQueryParam(
        "filter[root_only]",
        ObjectSerializer.serialize(filterRootOnly, "boolean", ""),
        ""
      );
    }
    if (filterResourceId !== undefined) {
      requestContext.setQueryParam(
        "filter[resource_id]",
        ObjectSerializer.serialize(filterResourceId, "string", ""),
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
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "string", ""),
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

  public async removeFolderItemParent(
    item: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'removeFolderItemParent'");
    if (!_config.unstableOperations["v2.removeFolderItemParent"]) {
      throw new Error(
        "Unstable operation 'removeFolderItemParent' is disabled"
      );
    }

    // verify required parameter 'item' is not null or undefined
    if (item === null || item === undefined) {
      throw new RequiredError("item", "removeFolderItemParent");
    }

    // Path Params
    const localVarPath =
      "/api/v2/folders/items/{item}/relationships/parent".replace(
        "{item}",
        encodeURIComponent(String(item))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.removeFolderItemParent")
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

  public async removeFolderItems(
    folderId: string,
    body: FolderItemsRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'removeFolderItems'");
    if (!_config.unstableOperations["v2.removeFolderItems"]) {
      throw new Error("Unstable operation 'removeFolderItems' is disabled");
    }

    // verify required parameter 'folderId' is not null or undefined
    if (folderId === null || folderId === undefined) {
      throw new RequiredError("folderId", "removeFolderItems");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "removeFolderItems");
    }

    // Path Params
    const localVarPath =
      "/api/v2/folders/{folder_id}/relationships/items".replace(
        "{folder_id}",
        encodeURIComponent(String(folderId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.removeFolderItems")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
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
      ObjectSerializer.serialize(body, "FolderItemsRequest", ""),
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

  public async updateFolder(
    folderId: string,
    body: FolderUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateFolder'");
    if (!_config.unstableOperations["v2.updateFolder"]) {
      throw new Error("Unstable operation 'updateFolder' is disabled");
    }

    // verify required parameter 'folderId' is not null or undefined
    if (folderId === null || folderId === undefined) {
      throw new RequiredError("folderId", "updateFolder");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateFolder");
    }

    // Path Params
    const localVarPath = "/api/v2/folders/{folder_id}".replace(
      "{folder_id}",
      encodeURIComponent(String(folderId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.updateFolder")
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
      ObjectSerializer.serialize(body, "FolderUpdateRequest", ""),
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

  public async updateFolderItemParent(
    item: string,
    body: FolderItemParentRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateFolderItemParent'");
    if (!_config.unstableOperations["v2.updateFolderItemParent"]) {
      throw new Error(
        "Unstable operation 'updateFolderItemParent' is disabled"
      );
    }

    // verify required parameter 'item' is not null or undefined
    if (item === null || item === undefined) {
      throw new RequiredError("item", "updateFolderItemParent");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateFolderItemParent");
    }

    // Path Params
    const localVarPath =
      "/api/v2/folders/items/{item}/relationships/parent".replace(
        "{item}",
        encodeURIComponent(String(item))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.NotebookFoldersApi.updateFolderItemParent")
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
      ObjectSerializer.serialize(body, "FolderItemParentRequest", ""),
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

export class NotebookFoldersApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to addFolderItemParent
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async addFolderItemParent(
    response: ResponseContext
  ): Promise<FolderItemParentResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderItemParentResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemParentResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemParentResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderItemParentResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemParentResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemParentResponse;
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
   * @params response Response returned by the server for a request to addFolderItems
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async addFolderItems(
    response: ResponseContext
  ): Promise<FolderDetailResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderDetailResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderDetailResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderDetailResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderDetailResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderDetailResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderDetailResponse;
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
   * @params response Response returned by the server for a request to createFolder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createFolder(
    response: ResponseContext
  ): Promise<FolderResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: FolderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderResponse;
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
   * @params response Response returned by the server for a request to deleteFolder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteFolder(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
    if (
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
   * @params response Response returned by the server for a request to getFolder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getFolder(
    response: ResponseContext
  ): Promise<FolderDetailResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderDetailResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderDetailResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderDetailResponse;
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderDetailResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderDetailResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderDetailResponse;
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
   * @params response Response returned by the server for a request to listFolderItems
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listFolderItems(
    response: ResponseContext
  ): Promise<FolderItemsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderItemsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemsResponse;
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderItemsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemsResponse;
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
   * @params response Response returned by the server for a request to listFolders
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listFolders(
    response: ResponseContext
  ): Promise<FolderListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderListResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderListResponse;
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
   * @params response Response returned by the server for a request to removeFolderItemParent
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async removeFolderItemParent(
    response: ResponseContext
  ): Promise<FolderItemParentResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderItemParentResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemParentResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemParentResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderItemParentResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemParentResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemParentResponse;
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
   * @params response Response returned by the server for a request to removeFolderItems
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async removeFolderItems(
    response: ResponseContext
  ): Promise<FolderDetailResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderDetailResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderDetailResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderDetailResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderDetailResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderDetailResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderDetailResponse;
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
   * @params response Response returned by the server for a request to updateFolder
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateFolder(
    response: ResponseContext
  ): Promise<FolderResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderResponse;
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
   * @params response Response returned by the server for a request to updateFolderItemParent
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateFolderItemParent(
    response: ResponseContext
  ): Promise<FolderItemParentResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: FolderItemParentResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemParentResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemParentResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409 ||
      response.httpStatusCode === 422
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 429) {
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
      const body: FolderItemParentResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "FolderItemParentResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as FolderItemParentResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface NotebookFoldersApiAddFolderItemParentRequest {
  /**
   * The item resource type and ID, such as `notebook:1234` or `folder:{uuid}`.
   * @type string
   */
  item: string;
  /**
   * @type FolderItemParentAddRequest
   */
  body: FolderItemParentAddRequest;
}

export interface NotebookFoldersApiAddFolderItemsRequest {
  /**
   * The notebook folder UUID.
   * @type string
   */
  folderId: string;
  /**
   * @type FolderItemsRequest
   */
  body: FolderItemsRequest;
}

export interface NotebookFoldersApiCreateFolderRequest {
  /**
   * @type FolderCreateRequest
   */
  body: FolderCreateRequest;
}

export interface NotebookFoldersApiDeleteFolderRequest {
  /**
   * The notebook folder UUID.
   * @type string
   */
  folderId: string;
  /**
   * Delete all nested folders while preserving notebooks when true.
   * @type boolean
   */
  recursiveDelete?: boolean;
}

export interface NotebookFoldersApiGetFolderRequest {
  /**
   * The notebook folder UUID.
   * @type string
   */
  folderId: string;
  /**
   * Include the visible direct contents in the top-level `included` array.
   * @type FolderInclude
   */
  include?: FolderInclude;
}

export interface NotebookFoldersApiListFolderItemsRequest {
  /**
   * The notebook folder UUID.
   * @type string
   */
  folderId: string;
}

export interface NotebookFoldersApiListFoldersRequest {
  /**
   * Return only notebook folders favorited by the requesting user when true.
   * @type boolean
   */
  filterFavorited?: boolean;
  /**
   * Case-insensitive literal substring search on the notebook folder name.
   * @type string
   */
  filterQ?: string;
  /**
   * Comma-separated author UUIDs. A notebook folder matches any supplied author.
   * @type string
   */
  filterAuthorId?: string;
  /**
   * Comma-separated team UUIDs. A notebook folder matches when its author belongs to any supplied team.
   * Supplying this filter requires the `teams_read` permission in addition to `notebooks_read`.
   * @type string
   */
  filterTeamId?: string;
  /**
   * Exclude notebook folders nested in another active folder when true.
   * @type boolean
   */
  filterRootOnly?: boolean;
  /**
   * Return only notebook folders directly containing this visible notebook ID.
   * @type string
   */
  filterResourceId?: string;
  /**
   * Page number, starting at 1.
   * @type Int64Input
   */
  pageNumber?: Int64Input;
  /**
   * Maximum notebook folders per page.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Comma-separated fields from name, modified_at, created_at, and is_favorited.
   * Prefix a field with `-` for descending order.
   * @type string
   */
  sort?: string;
}

export interface NotebookFoldersApiRemoveFolderItemParentRequest {
  /**
   * The item resource type and ID, such as `notebook:1234` or `folder:{uuid}`.
   * @type string
   */
  item: string;
}

export interface NotebookFoldersApiRemoveFolderItemsRequest {
  /**
   * The notebook folder UUID.
   * @type string
   */
  folderId: string;
  /**
   * @type FolderItemsRequest
   */
  body: FolderItemsRequest;
}

export interface NotebookFoldersApiUpdateFolderRequest {
  /**
   * The notebook folder UUID.
   * @type string
   */
  folderId: string;
  /**
   * @type FolderUpdateRequest
   */
  body: FolderUpdateRequest;
}

export interface NotebookFoldersApiUpdateFolderItemParentRequest {
  /**
   * The item resource type and ID, such as `notebook:1234` or `folder:{uuid}`.
   * @type string
   */
  item: string;
  /**
   * @type FolderItemParentRequest
   */
  body: FolderItemParentRequest;
}

export class NotebookFoldersApi {
  private requestFactory: NotebookFoldersApiRequestFactory;
  private responseProcessor: NotebookFoldersApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: NotebookFoldersApiRequestFactory,
    responseProcessor?: NotebookFoldersApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new NotebookFoldersApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new NotebookFoldersApiResponseProcessor(configuration);
  }

  /**
   * Move one notebook or folder into a destination folder by adding its parent relationship. The item URL uses
   * the item's existing ID, remains stable across moves, and has no source-folder precondition.
   * @param param The request object
   */
  public addFolderItemParent(
    param: NotebookFoldersApiAddFolderItemParentRequest,
    options?: Configuration
  ): Promise<FolderItemParentResponse> {
    const requestContextPromise = this.requestFactory.addFolderItemParent(
      param.item,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.addFolderItemParent(responseContext);
        });
    });
  }

  /**
   * Add notebooks or nested folders to a notebook folder. Items already filed in another folder return `409`,
   * and the API validates hierarchy constraints before writing. Existing memberships remain unchanged, and an
   * empty request is accepted as a no-op.
   * @param param The request object
   */
  public addFolderItems(
    param: NotebookFoldersApiAddFolderItemsRequest,
    options?: Configuration
  ): Promise<FolderDetailResponse> {
    const requestContextPromise = this.requestFactory.addFolderItems(
      param.folderId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.addFolderItems(responseContext);
        });
    });
  }

  /**
   * Create a notebook folder, optionally adding existing notebooks and nesting existing folders.
   * @param param The request object
   */
  public createFolder(
    param: NotebookFoldersApiCreateFolderRequest,
    options?: Configuration
  ): Promise<FolderResponse> {
    const requestContextPromise = this.requestFactory.createFolder(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createFolder(responseContext);
        });
    });
  }

  /**
   * Delete an empty notebook folder. A non-empty folder returns `409 folder_not_empty` by default. Set
   * `recursiveDelete=true` to atomically delete the nested folder hierarchy while preserving all notebooks.
   * @param param The request object
   */
  public deleteFolder(
    param: NotebookFoldersApiDeleteFolderRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteFolder(
      param.folderId,
      param.recursiveDelete,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteFolder(responseContext);
        });
    });
  }

  /**
   * Get notebook folder metadata and direct-content relationship linkage. Set `include=items` to include the
   * visible direct contents as JSON:API included resources. Expanded folder trees are not supported.
   * @param param The request object
   */
  public getFolder(
    param: NotebookFoldersApiGetFolderRequest,
    options?: Configuration
  ): Promise<FolderDetailResponse> {
    const requestContextPromise = this.requestFactory.getFolder(
      param.folderId,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getFolder(responseContext);
        });
    });
  }

  /**
   * List the visible notebooks and nested folders directly contained in a notebook folder. Expanded folder trees
   * are not supported.
   * @param param The request object
   */
  public listFolderItems(
    param: NotebookFoldersApiListFolderItemsRequest,
    options?: Configuration
  ): Promise<FolderItemsResponse> {
    const requestContextPromise = this.requestFactory.listFolderItems(
      param.folderId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listFolderItems(responseContext);
        });
    });
  }

  /**
   * List notebook folders visible in the current organization, with filtering, sorting, and pagination.
   * Favorite metadata and filtering are read-only; this API does not include favorite mutations.
   * @param param The request object
   */
  public listFolders(
    param: NotebookFoldersApiListFoldersRequest = {},
    options?: Configuration
  ): Promise<FolderListResponse> {
    const requestContextPromise = this.requestFactory.listFolders(
      param.filterFavorited,
      param.filterQ,
      param.filterAuthorId,
      param.filterTeamId,
      param.filterRootOnly,
      param.filterResourceId,
      param.pageNumber,
      param.pageSize,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listFolders(responseContext);
        });
    });
  }

  /**
   * Detach one notebook or folder from its parent folder without deleting the item. The detached item becomes a
   * top-level item. The API ignores an item that has no parent.
   * @param param The request object
   */
  public removeFolderItemParent(
    param: NotebookFoldersApiRemoveFolderItemParentRequest,
    options?: Configuration
  ): Promise<FolderItemParentResponse> {
    const requestContextPromise = this.requestFactory.removeFolderItemParent(
      param.item,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.removeFolderItemParent(responseContext);
        });
    });
  }

  /**
   * Remove memberships from a notebook folder without deleting the underlying notebooks or nested folders.
   * The API ignores IDs that are not direct members and accepts an empty request as a no-op.
   * @param param The request object
   */
  public removeFolderItems(
    param: NotebookFoldersApiRemoveFolderItemsRequest,
    options?: Configuration
  ): Promise<FolderDetailResponse> {
    const requestContextPromise = this.requestFactory.removeFolderItems(
      param.folderId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.removeFolderItems(responseContext);
        });
    });
  }

  /**
   * Rename a notebook folder or update its description. Omit a property to leave it unchanged, or set
   * `description` to null to clear the description.
   * @param param The request object
   */
  public updateFolder(
    param: NotebookFoldersApiUpdateFolderRequest,
    options?: Configuration
  ): Promise<FolderResponse> {
    const requestContextPromise = this.requestFactory.updateFolder(
      param.folderId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateFolder(responseContext);
        });
    });
  }

  /**
   * Move or file one notebook or folder by updating its parent relationship. Set `data` to null to detach the
   * item from its folder. The item URL is stable across moves and has no source-folder precondition.
   * @param param The request object
   */
  public updateFolderItemParent(
    param: NotebookFoldersApiUpdateFolderItemParentRequest,
    options?: Configuration
  ): Promise<FolderItemParentResponse> {
    const requestContextPromise = this.requestFactory.updateFolderItemParent(
      param.item,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateFolderItemParent(responseContext);
        });
    });
  }
}

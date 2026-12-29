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
import { EntityData } from "../models/EntityData";
import { EntityResponseArray } from "../models/EntityResponseArray";
import { IncludeType } from "../models/IncludeType";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { KindData } from "../models/KindData";
import { ListEntityCatalogResponse } from "../models/ListEntityCatalogResponse";
import { ListKindCatalogResponse } from "../models/ListKindCatalogResponse";
import { ListRelationCatalogResponse } from "../models/ListRelationCatalogResponse";
import { RelationIncludeType } from "../models/RelationIncludeType";
import { RelationResponse } from "../models/RelationResponse";
import { RelationType } from "../models/RelationType";
import { UpdateCatalogEntityRequest } from "../models/UpdateCatalogEntityRequest";
import { UpdateCatalogEntityResponse } from "../models/UpdateCatalogEntityResponse";
import { UpsertCatalogEntityRequest } from "../models/UpsertCatalogEntityRequest";
import { UpsertCatalogEntityResponse } from "../models/UpsertCatalogEntityResponse";
import { UpsertCatalogKindRequest } from "../models/UpsertCatalogKindRequest";
import { UpsertCatalogKindResponse } from "../models/UpsertCatalogKindResponse";

export class SoftwareCatalogApiRequestFactory extends BaseAPIRequestFactory {
  public async deleteCatalogEntity(
    entityId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'entityId' is not null or undefined
    if (entityId === null || entityId === undefined) {
      throw new RequiredError("entityId", "deleteCatalogEntity");
    }

    // Path Params
    const localVarPath = "/api/v2/catalog/entity/{entity_id}".replace(
      "{entity_id}",
      encodeURIComponent(String(entityId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.deleteCatalogEntity")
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

  public async deleteCatalogKind(
    kindId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'kindId' is not null or undefined
    if (kindId === null || kindId === undefined) {
      throw new RequiredError("kindId", "deleteCatalogKind");
    }

    // Path Params
    const localVarPath = "/api/v2/catalog/kind/{kind_id}".replace(
      "{kind_id}",
      encodeURIComponent(String(kindId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.deleteCatalogKind")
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

  public async listCatalogEntity(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterId?: string,
    filterRef?: string,
    filterName?: string,
    filterKind?: string,
    filterOwner?: string,
    filterRelationType?: RelationType,
    filterExcludeSnapshot?: string,
    include?: IncludeType,
    includeDiscovered?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/catalog/entity";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.listCatalogEntity")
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
    if (filterId !== undefined) {
      requestContext.setQueryParam(
        "filter[id]",
        ObjectSerializer.serialize(filterId, "string", ""),
        ""
      );
    }
    if (filterRef !== undefined) {
      requestContext.setQueryParam(
        "filter[ref]",
        ObjectSerializer.serialize(filterRef, "string", ""),
        ""
      );
    }
    if (filterName !== undefined) {
      requestContext.setQueryParam(
        "filter[name]",
        ObjectSerializer.serialize(filterName, "string", ""),
        ""
      );
    }
    if (filterKind !== undefined) {
      requestContext.setQueryParam(
        "filter[kind]",
        ObjectSerializer.serialize(filterKind, "string", ""),
        ""
      );
    }
    if (filterOwner !== undefined) {
      requestContext.setQueryParam(
        "filter[owner]",
        ObjectSerializer.serialize(filterOwner, "string", ""),
        ""
      );
    }
    if (filterRelationType !== undefined) {
      requestContext.setQueryParam(
        "filter[relation][type]",
        ObjectSerializer.serialize(filterRelationType, "RelationType", ""),
        ""
      );
    }
    if (filterExcludeSnapshot !== undefined) {
      requestContext.setQueryParam(
        "filter[exclude_snapshot]",
        ObjectSerializer.serialize(filterExcludeSnapshot, "string", ""),
        ""
      );
    }
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "IncludeType", ""),
        ""
      );
    }
    if (includeDiscovered !== undefined) {
      requestContext.setQueryParam(
        "includeDiscovered",
        ObjectSerializer.serialize(includeDiscovered, "boolean", ""),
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

  public async listCatalogKind(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterId?: string,
    filterName?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/catalog/kind";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.listCatalogKind")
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
    if (filterId !== undefined) {
      requestContext.setQueryParam(
        "filter[id]",
        ObjectSerializer.serialize(filterId, "string", ""),
        ""
      );
    }
    if (filterName !== undefined) {
      requestContext.setQueryParam(
        "filter[name]",
        ObjectSerializer.serialize(filterName, "string", ""),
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

  public async listCatalogRelation(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterType?: RelationType,
    filterFromRef?: string,
    filterToRef?: string,
    include?: RelationIncludeType,
    includeDiscovered?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/catalog/relation";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.listCatalogRelation")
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
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        ObjectSerializer.serialize(filterType, "RelationType", ""),
        ""
      );
    }
    if (filterFromRef !== undefined) {
      requestContext.setQueryParam(
        "filter[from_ref]",
        ObjectSerializer.serialize(filterFromRef, "string", ""),
        ""
      );
    }
    if (filterToRef !== undefined) {
      requestContext.setQueryParam(
        "filter[to_ref]",
        ObjectSerializer.serialize(filterToRef, "string", ""),
        ""
      );
    }
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "RelationIncludeType", ""),
        ""
      );
    }
    if (includeDiscovered !== undefined) {
      requestContext.setQueryParam(
        "includeDiscovered",
        ObjectSerializer.serialize(includeDiscovered, "boolean", ""),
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

  public async previewCatalogEntities(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/catalog/entity/preview";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.previewCatalogEntities")
      .makeRequestContext(localVarPath, HttpMethod.POST);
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

  public async updateCatalogEntity(
    body: UpdateCatalogEntityRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateCatalogEntity");
    }

    // Path Params
    const localVarPath = "/api/v2/catalog/entity";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.updateCatalogEntity")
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
      ObjectSerializer.serialize(body, "UpdateCatalogEntityRequest", ""),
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

  public async upsertCatalogEntity(
    body: UpsertCatalogEntityRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "upsertCatalogEntity");
    }

    // Path Params
    const localVarPath = "/api/v2/catalog/entity";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.upsertCatalogEntity")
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
      ObjectSerializer.serialize(body, "UpsertCatalogEntityRequest", ""),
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

  public async upsertCatalogKind(
    body: UpsertCatalogKindRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "upsertCatalogKind");
    }

    // Path Params
    const localVarPath = "/api/v2/catalog/kind";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SoftwareCatalogApi.upsertCatalogKind")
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
      ObjectSerializer.serialize(body, "UpsertCatalogKindRequest", ""),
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

export class SoftwareCatalogApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteCatalogEntity
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteCatalogEntity(response: ResponseContext): Promise<void> {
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
   * @params response Response returned by the server for a request to deleteCatalogKind
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteCatalogKind(response: ResponseContext): Promise<void> {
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
   * @params response Response returned by the server for a request to listCatalogEntity
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listCatalogEntity(
    response: ResponseContext
  ): Promise<ListEntityCatalogResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListEntityCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListEntityCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListEntityCatalogResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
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
      const body: ListEntityCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListEntityCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListEntityCatalogResponse;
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
   * @params response Response returned by the server for a request to listCatalogKind
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listCatalogKind(
    response: ResponseContext
  ): Promise<ListKindCatalogResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListKindCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListKindCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListKindCatalogResponse;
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
      const body: ListKindCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListKindCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListKindCatalogResponse;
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
   * @params response Response returned by the server for a request to listCatalogRelation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listCatalogRelation(
    response: ResponseContext
  ): Promise<ListRelationCatalogResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListRelationCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListRelationCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListRelationCatalogResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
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
      const body: ListRelationCatalogResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListRelationCatalogResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListRelationCatalogResponse;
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
   * @params response Response returned by the server for a request to previewCatalogEntities
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async previewCatalogEntities(
    response: ResponseContext
  ): Promise<EntityResponseArray> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: EntityResponseArray = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EntityResponseArray",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EntityResponseArray;
      return body;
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
      const body: EntityResponseArray = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "EntityResponseArray",
        "",
        this.configuration?.preserveLargeIntegers
      ) as EntityResponseArray;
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
   * @params response Response returned by the server for a request to updateCatalogEntity
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateCatalogEntity(
    response: ResponseContext
  ): Promise<UpdateCatalogEntityResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: UpdateCatalogEntityResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpdateCatalogEntityResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpdateCatalogEntityResponse;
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
      const body: UpdateCatalogEntityResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpdateCatalogEntityResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpdateCatalogEntityResponse;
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
   * @params response Response returned by the server for a request to upsertCatalogEntity
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async upsertCatalogEntity(
    response: ResponseContext
  ): Promise<UpsertCatalogEntityResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: UpsertCatalogEntityResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpsertCatalogEntityResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpsertCatalogEntityResponse;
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
      const body: UpsertCatalogEntityResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpsertCatalogEntityResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpsertCatalogEntityResponse;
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
   * @params response Response returned by the server for a request to upsertCatalogKind
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async upsertCatalogKind(
    response: ResponseContext
  ): Promise<UpsertCatalogKindResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: UpsertCatalogKindResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpsertCatalogKindResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpsertCatalogKindResponse;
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
      const body: UpsertCatalogKindResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpsertCatalogKindResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpsertCatalogKindResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface SoftwareCatalogApiDeleteCatalogEntityRequest {
  /**
   * UUID or Entity Ref.
   * @type string
   */
  entityId: string;
}

export interface SoftwareCatalogApiDeleteCatalogKindRequest {
  /**
   * Entity kind.
   * @type string
   */
  kindId: string;
}

export interface SoftwareCatalogApiListCatalogEntityRequest {
  /**
   * Specific offset to use as the beginning of the returned page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of entities in the response.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Filter entities by UUID.
   * @type string
   */
  filterId?: string;
  /**
   * Filter entities by reference
   * @type string
   */
  filterRef?: string;
  /**
   * Filter entities by name.
   * @type string
   */
  filterName?: string;
  /**
   * Filter entities by kind.
   * @type string
   */
  filterKind?: string;
  /**
   * Filter entities by owner.
   * @type string
   */
  filterOwner?: string;
  /**
   * Filter entities by relation type.
   * @type RelationType
   */
  filterRelationType?: RelationType;
  /**
   * Filter entities by excluding snapshotted entities.
   * @type string
   */
  filterExcludeSnapshot?: string;
  /**
   * Include relationship data.
   * @type IncludeType
   */
  include?: IncludeType;
  /**
   * If true, includes discovered services from APM and USM that do not have entity definitions.
   * @type boolean
   */
  includeDiscovered?: boolean;
}

export interface SoftwareCatalogApiListCatalogKindRequest {
  /**
   * Specific offset to use as the beginning of the returned page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of kinds in the response.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Filter entities by UUID.
   * @type string
   */
  filterId?: string;
  /**
   * Filter entities by name.
   * @type string
   */
  filterName?: string;
}

export interface SoftwareCatalogApiListCatalogRelationRequest {
  /**
   * Specific offset to use as the beginning of the returned page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of relations in the response.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Filter relations by type.
   * @type RelationType
   */
  filterType?: RelationType;
  /**
   * Filter relations by the reference of the first entity in the relation.
   * @type string
   */
  filterFromRef?: string;
  /**
   * Filter relations by the reference of the second entity in the relation.
   * @type string
   */
  filterToRef?: string;
  /**
   * Include relationship data.
   * @type RelationIncludeType
   */
  include?: RelationIncludeType;
  /**
   * If true, includes relationships discovered by APM and USM.
   * @type boolean
   */
  includeDiscovered?: boolean;
}

export interface SoftwareCatalogApiUpdateCatalogEntityRequest {
  /**
   * Partial entity JSON. `apiVersion`, `kind`, `metadata.name`, and `metadata.namespace` identify the entity.
   * If you omit `metadata.namespace`, it defaults to `default`.
   * @type UpdateCatalogEntityRequest
   */
  body: UpdateCatalogEntityRequest;
}

export interface SoftwareCatalogApiUpsertCatalogEntityRequest {
  /**
   * Entity YAML or JSON.
   * @type UpsertCatalogEntityRequest
   */
  body: UpsertCatalogEntityRequest;
}

export interface SoftwareCatalogApiUpsertCatalogKindRequest {
  /**
   * Kind YAML or JSON.
   * @type UpsertCatalogKindRequest
   */
  body: UpsertCatalogKindRequest;
}

export class SoftwareCatalogApi {
  private requestFactory: SoftwareCatalogApiRequestFactory;
  private responseProcessor: SoftwareCatalogApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: SoftwareCatalogApiRequestFactory,
    responseProcessor?: SoftwareCatalogApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new SoftwareCatalogApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new SoftwareCatalogApiResponseProcessor(configuration);
  }

  /**
   * Delete a single entity in Software Catalog.
   * @param param The request object
   */
  public deleteCatalogEntity(
    param: SoftwareCatalogApiDeleteCatalogEntityRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteCatalogEntity(
      param.entityId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteCatalogEntity(responseContext);
        });
    });
  }

  /**
   * Delete a single kind in Software Catalog.
   * @param param The request object
   */
  public deleteCatalogKind(
    param: SoftwareCatalogApiDeleteCatalogKindRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteCatalogKind(
      param.kindId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteCatalogKind(responseContext);
        });
    });
  }

  /**
   * Get a list of entities from Software Catalog.
   * @param param The request object
   */
  public listCatalogEntity(
    param: SoftwareCatalogApiListCatalogEntityRequest = {},
    options?: Configuration
  ): Promise<ListEntityCatalogResponse> {
    const requestContextPromise = this.requestFactory.listCatalogEntity(
      param.pageOffset,
      param.pageLimit,
      param.filterId,
      param.filterRef,
      param.filterName,
      param.filterKind,
      param.filterOwner,
      param.filterRelationType,
      param.filterExcludeSnapshot,
      param.include,
      param.includeDiscovered,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listCatalogEntity(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listCatalogEntity returning a generator with all the items.
   */
  public async *listCatalogEntityWithPagination(
    param: SoftwareCatalogApiListCatalogEntityRequest = {},
    options?: Configuration
  ): AsyncGenerator<EntityData> {
    let pageSize = 100;
    if (param.pageLimit !== undefined) {
      pageSize = Number(param.pageLimit);
    }
    param.pageLimit = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listCatalogEntity(
        param.pageOffset,
        param.pageLimit,
        param.filterId,
        param.filterRef,
        param.filterName,
        param.filterKind,
        param.filterOwner,
        param.filterRelationType,
        param.filterExcludeSnapshot,
        param.include,
        param.includeDiscovered,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listCatalogEntity(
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
   * Get a list of entity kinds from Software Catalog.
   * @param param The request object
   */
  public listCatalogKind(
    param: SoftwareCatalogApiListCatalogKindRequest = {},
    options?: Configuration
  ): Promise<ListKindCatalogResponse> {
    const requestContextPromise = this.requestFactory.listCatalogKind(
      param.pageOffset,
      param.pageLimit,
      param.filterId,
      param.filterName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listCatalogKind(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listCatalogKind returning a generator with all the items.
   */
  public async *listCatalogKindWithPagination(
    param: SoftwareCatalogApiListCatalogKindRequest = {},
    options?: Configuration
  ): AsyncGenerator<KindData> {
    let pageSize = 100;
    if (param.pageLimit !== undefined) {
      pageSize = Number(param.pageLimit);
    }
    param.pageLimit = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listCatalogKind(
        param.pageOffset,
        param.pageLimit,
        param.filterId,
        param.filterName,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listCatalogKind(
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
   * Get a list of entity relations from Software Catalog.
   * @param param The request object
   */
  public listCatalogRelation(
    param: SoftwareCatalogApiListCatalogRelationRequest = {},
    options?: Configuration
  ): Promise<ListRelationCatalogResponse> {
    const requestContextPromise = this.requestFactory.listCatalogRelation(
      param.pageOffset,
      param.pageLimit,
      param.filterType,
      param.filterFromRef,
      param.filterToRef,
      param.include,
      param.includeDiscovered,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listCatalogRelation(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listCatalogRelation returning a generator with all the items.
   */
  public async *listCatalogRelationWithPagination(
    param: SoftwareCatalogApiListCatalogRelationRequest = {},
    options?: Configuration
  ): AsyncGenerator<RelationResponse> {
    let pageSize = 100;
    if (param.pageLimit !== undefined) {
      pageSize = Number(param.pageLimit);
    }
    param.pageLimit = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listCatalogRelation(
        param.pageOffset,
        param.pageLimit,
        param.filterType,
        param.filterFromRef,
        param.filterToRef,
        param.include,
        param.includeDiscovered,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listCatalogRelation(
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
   * @param param The request object
   */
  public previewCatalogEntities(
    options?: Configuration
  ): Promise<EntityResponseArray> {
    const requestContextPromise =
      this.requestFactory.previewCatalogEntities(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.previewCatalogEntities(responseContext);
        });
    });
  }

  /**
   * Change only some fields of an existing entity in Software Catalog.
   * The request body uses the same entity format as `POST`, with only the fields to change.
   * Use `POST` to replace the whole entity.
   *
   * This endpoint follows these rules:
   *
   * 1. Only the fields in the request change. A field that the entity does not have yet is added.
   * 2. Objects merge key by key. Lists and single values are replaced as a whole.
   *    - `metadata.tags: ["a"]` replaces the whole tag list. To add one tag, send the full list.
   *    - Each `extensions.<name>` is replaced as a whole. A patch to one extension does not change the others.
   *    - `spec.interface.definition` is replaced as a whole.
   * 3. `null` removes a field. If a parent object becomes empty, it is removed too.
   *    - `null` on `apiVersion`, `kind`, `metadata.name`, or `metadata.namespace` returns `400`.
   *    - `null` does not remove a value that the entity inherits from its parent (`metadata.inheritFrom`).
   *      Software Catalog applies the parent value again. To change an inherited value, change the parent.
   * 4. The server validates the merged entity with the same rules as `POST`. It does not validate the patch alone.
   *    If the merged entity is not valid, or `apiVersion` does not match the stored entity, the response is `400`.
   * 5. This endpoint supports only v3 entities that have a stored raw document. Other entities return `400`.
   * 6. This endpoint never creates an entity. If the entity does not exist, it returns `404`.
   * 7. The write is asynchronous. The response is `202` and contains the merged entity, like `POST`.
   * 8. The server does not check for concurrent changes, and the last write wins. If you send a patch before an
   *    earlier write to the same entity finishes, the patch can undo that write, even if it changes other fields.
   * @param param The request object
   */
  public updateCatalogEntity(
    param: SoftwareCatalogApiUpdateCatalogEntityRequest,
    options?: Configuration
  ): Promise<UpdateCatalogEntityResponse> {
    const requestContextPromise = this.requestFactory.updateCatalogEntity(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateCatalogEntity(responseContext);
        });
    });
  }

  /**
   * Create or update entities in Software Catalog.
   * @param param The request object
   */
  public upsertCatalogEntity(
    param: SoftwareCatalogApiUpsertCatalogEntityRequest,
    options?: Configuration
  ): Promise<UpsertCatalogEntityResponse> {
    const requestContextPromise = this.requestFactory.upsertCatalogEntity(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.upsertCatalogEntity(responseContext);
        });
    });
  }

  /**
   * Create or update kinds in Software Catalog.
   * @param param The request object
   */
  public upsertCatalogKind(
    param: SoftwareCatalogApiUpsertCatalogKindRequest,
    options?: Configuration
  ): Promise<UpsertCatalogKindResponse> {
    const requestContextPromise = this.requestFactory.upsertCatalogKind(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.upsertCatalogKind(responseContext);
        });
    });
  }
}

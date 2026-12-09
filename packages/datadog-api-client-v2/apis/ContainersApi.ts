import { BaseAPIRequestFactory } from "../../datadog-api-client-common/baseapi";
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

import { APIErrorResponse } from "../models/APIErrorResponse";
import { ContainerItem } from "../models/ContainerItem";
import { ContainersResponse } from "../models/ContainersResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class ContainersApiRequestFactory extends BaseAPIRequestFactory {
  public async listContainers(
    filterTags?: string,
    groupBy?: string,
    sort?: string,
    pageSize?: number,
    pageCursor?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/containers";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ContainersApi.listContainers")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "string", ""),
        ""
      );
    }
    if (groupBy !== undefined) {
      requestContext.setQueryParam(
        "group_by",
        ObjectSerializer.serialize(groupBy, "string", ""),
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
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int32"),
        ""
      );
    }
    if (pageCursor !== undefined) {
      requestContext.setQueryParam(
        "page[cursor]",
        ObjectSerializer.serialize(pageCursor, "string", ""),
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
}

export class ContainersApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listContainers
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listContainers(
    response: ResponseContext
  ): Promise<ContainersResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ContainersResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ContainersResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ContainersResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 429) {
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: ContainersResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ContainersResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ContainersResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface ContainersApiListContainersRequest {
  /**
   * Comma-separated `key:value` tags. A container must match every tag. Each tag starts with a letter and
   * contains only letters, digits, `_`, `-`, `.`, `/`, `@`, and `:`. Values match exactly and are
   * case-sensitive (tags are usually lowercase).
   * In a value, `*` matches any run of characters, including none. It can appear anywhere in the value and
   * more than once, and it can't be escaped. For example, `env:prod*` matches `env:prod` and `env:prod-eu`,
   * `kube_namespace:*-web` matches `kube_namespace:shop-web`, and `container_id:a4cf*` matches containers
   * whose ID starts with `a4cf`.
   * These return `400 Bad Request`, with the reason in `errors[0].detail`: a `*` in a key or in a tag
   * without `:` (`kube_*:prod`, `*:prod`, `prod*`), a `?`, a leading `-` (negation), spaces (so `OR` and
   * `IN (...)` can't be used), an empty value (`env:`), and more than 1024 characters in total. To match
   * unrelated values of one key, make one request per value.
   * @type string
   */
  filterTags?: string;
  /**
   * Comma-separated list of up to three tag keys to group containers by. Returns `container_group`
   * objects with counts and tags. Grouped results ignore `sort` and do not support pagination.
   * Containers with multiple values for a grouping tag can appear in multiple groups.
   * Summing group counts can overcount distinct containers.
   * @type string
   */
  groupBy?: string;
  /**
   * Attribute to sort individual containers by: `name`, `created_at`, `started_at`, `state`,
   * `container_id`, `host`, `image_name`, or `image_digest`. Defaults to `started_at` in ascending
   * order. Prefix the attribute with `-` for descending order, such as `-started_at`.
   * Ignored when `group_by` is specified.
   * @type string
   */
  sort?: string;
  /**
   * Maximum number of results returned. For grouped results, defaults to `100` with a maximum
   * of `1000` groups.
   * @type number
   */
  pageSize?: number;
  /**
   * String to query the next page of results.
   * This key is provided with each valid response from the API in `meta.pagination.next_cursor`.
   * @type string
   */
  pageCursor?: string;
}

export class ContainersApi {
  private requestFactory: ContainersApiRequestFactory;
  private responseProcessor: ContainersApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: ContainersApiRequestFactory,
    responseProcessor?: ContainersApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new ContainersApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new ContainersApiResponseProcessor(configuration);
  }

  /**
   * Get all containers for your organization. Use `group_by` to return container groups with counts.
   * Grouped results are limited by `page[size]` and do not support pagination.
   *
   * To get CPU or memory metrics, use a `container` data source query with `/api/v2/query/scalar`
   * or `/api/v2/query/timeseries`.
   * @param param The request object
   */
  public listContainers(
    param: ContainersApiListContainersRequest = {},
    options?: Configuration
  ): Promise<ContainersResponse> {
    const requestContextPromise = this.requestFactory.listContainers(
      param.filterTags,
      param.groupBy,
      param.sort,
      param.pageSize,
      param.pageCursor,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listContainers(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listContainers returning a generator with all the items.
   */
  public async *listContainersWithPagination(
    param: ContainersApiListContainersRequest = {},
    options?: Configuration
  ): AsyncGenerator<ContainerItem> {
    let pageSize = 1000;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listContainers(
        param.filterTags,
        param.groupBy,
        param.sort,
        param.pageSize,
        param.pageCursor,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listContainers(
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
      const cursorMetaPaginationNextCursor = cursorMetaPagination.nextCursor;
      if (cursorMetaPaginationNextCursor === undefined) {
        break;
      }

      param.pageCursor = cursorMetaPaginationNextCursor;
    }
  }
}

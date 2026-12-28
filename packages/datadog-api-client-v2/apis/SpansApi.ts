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

import { APIErrorResponse } from "../models/APIErrorResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { Span } from "../models/Span";
import { SpansAggregateRequest } from "../models/SpansAggregateRequest";
import { SpansAggregateResponse } from "../models/SpansAggregateResponse";
import { SpansListRequest } from "../models/SpansListRequest";
import { SpansListRequestAttributes } from "../models/SpansListRequestAttributes";
import { SpansListRequestData } from "../models/SpansListRequestData";
import { SpansListRequestPage } from "../models/SpansListRequestPage";
import { SpansListResponse } from "../models/SpansListResponse";
import { SpansSort } from "../models/SpansSort";

export class SpansApiRequestFactory extends BaseAPIRequestFactory {
  public async aggregateSpans(
    body: SpansAggregateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "aggregateSpans");
    }

    // Path Params
    const localVarPath = "/api/v2/spans/analytics/aggregate";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SpansApi.aggregateSpans")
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
      ObjectSerializer.serialize(body, "SpansAggregateRequest", ""),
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

  public async listSpans(
    body: SpansListRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "listSpans");
    }

    // Path Params
    const localVarPath = "/api/v2/spans/events/search";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SpansApi.listSpans")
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
      ObjectSerializer.serialize(body, "SpansListRequest", ""),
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

  public async listSpansGet(
    filterQuery?: string,
    filterFrom?: string,
    filterTo?: string,
    sort?: SpansSort,
    pageCursor?: string,
    pageLimit?: number,
    includeFields?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/spans/events";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SpansApi.listSpansGet")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "string", ""),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "string", ""),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "SpansSort", ""),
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
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int32"),
        ""
      );
    }
    if (includeFields !== undefined) {
      requestContext.setQueryParam(
        "include_fields",
        ObjectSerializer.serialize(includeFields, "Array<string>", ""),
        "multi"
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

export class SpansApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to aggregateSpans
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async aggregateSpans(
    response: ResponseContext
  ): Promise<SpansAggregateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SpansAggregateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SpansAggregateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SpansAggregateResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 408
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
      const body: SpansAggregateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SpansAggregateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SpansAggregateResponse;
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
   * @params response Response returned by the server for a request to listSpans
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSpans(
    response: ResponseContext
  ): Promise<SpansListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SpansListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SpansListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SpansListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: SpansListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SpansListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SpansListResponse;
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
   * @params response Response returned by the server for a request to listSpansGet
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listSpansGet(
    response: ResponseContext
  ): Promise<SpansListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SpansListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SpansListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SpansListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: SpansListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "SpansListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as SpansListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface SpansApiAggregateSpansRequest {
  /**
   * @type SpansAggregateRequest
   */
  body: SpansAggregateRequest;
}

export interface SpansApiListSpansRequest {
  /**
   * @type SpansListRequest
   */
  body: SpansListRequest;
}

export interface SpansApiListSpansGetRequest {
  /**
   * The search query, following the
   * [span search syntax](https://docs.datadoghq.com/tracing/trace_explorer/query_syntax/).
   * Reserved fields (`service`, `env`, `version`, `resource_name`, `operation_name`, `status`, `span_id`,
   * `trace_id`, `type`) take no `@` prefix, and neither do tags such as `host` or primary tags such as
   * `datacenter`. Span attributes need one, for example `@span.kind:server` or `@http.status_code:500`.
   * Wrap values that contain special characters such as `:`, `{`, `}`, `(`, `)`, or spaces in double quotes,
   * for example `@http.route:"/api/v1/users/{id}"` or `resource_name:"GET /api/v1/users"`.
   * Wildcards do not work inside quotes, so to combine a wildcard with special characters, escape each one
   * with `\` instead, for example `resource_name:Clients\:\:*`.
   * @type string
   */
  filterQuery?: string;
  /**
   * Minimum timestamp for requested spans. Supports date-time ISO8601, date math, and regular timestamps (milliseconds).
   * Pass a string, such as `"now-15m"` or an ISO8601 timestamp. In JavaScript, use
   * `startDate.toISOString()` to convert the start `Date` to a string before passing it.
   * @type string
   */
  filterFrom?: string;
  /**
   * Maximum timestamp for requested spans. Supports date-time ISO8601, date math, and regular timestamps (milliseconds).
   * Pass a string, such as `"now"` or an ISO8601 timestamp. In JavaScript, use
   * `endDate.toISOString()` to convert the end `Date` to a string before passing it.
   * @type string
   */
  filterTo?: string;
  /**
   * Sort by `timestamp` for oldest first or `-timestamp` for newest first.
   * @type SpansSort
   */
  sort?: SpansSort;
  /**
   * List following results with a cursor provided in the previous query.
   * @type string
   */
  pageCursor?: string;
  /**
   * Maximum number of spans in the response. Use an integer, such as `25`, not a quoted number or a fractional value.
   * @type number
   */
  pageLimit?: number;
  /**
   * Span fields to return, for example `error.message`, `http.*`, or `kube_cluster_name`. Each entry matches custom attribute
   * paths and tag keys, with or without a leading `@`, and `*` matches any run of characters.
   * Selecting a parent such as `error` or `http` returns its whole object.
   * The `custom`, `tags`, and `error` fields are filtered; top-level span fields such as IDs, `service`,
   * `resource_name`, `status`, and timestamps are always returned.
   * When omitted, all fields are returned. At most 100 entries of up to 256 characters each.
   * Values may be passed as repeated query parameters or as a single comma-separated value.
   * @type Array<string>
   */
  includeFields?: Array<string>;
}

export class SpansApi {
  private requestFactory: SpansApiRequestFactory;
  private responseProcessor: SpansApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: SpansApiRequestFactory,
    responseProcessor?: SpansApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new SpansApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new SpansApiResponseProcessor(configuration);
  }

  /**
   * The API endpoint to aggregate spans into buckets and compute metrics and timeseries.
   * This endpoint is rate limited to `300` requests per minute per organization.
   *
   * A request can generate at most 10,000 groups across all `group_by` entries, or 400,000 groups
   * including time buckets when a `timeseries` compute is used. Set `limit` on each `group_by` entry
   * to stay within these bounds. Requests over long time ranges or with many groups are more resource-intensive
   * and can fail. To reduce load, narrow the time range or lower the `limit` on each `group_by` entry.
   * @param param The request object
   */
  public aggregateSpans(
    param: SpansApiAggregateSpansRequest,
    options?: Configuration
  ): Promise<SpansAggregateResponse> {
    const requestContextPromise = this.requestFactory.aggregateSpans(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.aggregateSpans(responseContext);
        });
    });
  }

  /**
   * List endpoint returns spans that match a span search query.
   * [Results are paginated][1].
   *
   * Use this endpoint to build complex spans filtering and search.
   * Set `sort` to `timestamp` (oldest first) or `-timestamp` (newest first).
   * Omit `page.cursor` for the first page. For subsequent pages, pass the response
   * `meta.page.after` as `page.cursor` with the same filters and sort, until no cursor is returned.
   * This endpoint is rate limited to `300` requests per minute per organization.
   *
   * [1]: /logs/guide/collect-multiple-logs-with-pagination?tab=v2api
   * @param param The request object
   */
  public listSpans(
    param: SpansApiListSpansRequest,
    options?: Configuration
  ): Promise<SpansListResponse> {
    const requestContextPromise = this.requestFactory.listSpans(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSpans(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listSpans returning a generator with all the items.
   */
  public async *listSpansWithPagination(
    param: SpansApiListSpansRequest,
    options?: Configuration
  ): AsyncGenerator<Span> {
    let pageSize = 10;
    if (param.body.data === undefined) {
      param.body.data = new SpansListRequestData();
    }
    if (param.body.data.attributes === undefined) {
      param.body.data.attributes = new SpansListRequestAttributes();
    }
    if (param.body.data.attributes.page === undefined) {
      param.body.data.attributes.page = new SpansListRequestPage();
    }
    if (param.body.data.attributes.page.limit === undefined) {
      param.body.data.attributes.page.limit = pageSize;
    } else {
      pageSize = Number(param.body.data.attributes.page.limit);
    }
    while (true) {
      const requestContext = await this.requestFactory.listSpans(
        param.body,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listSpans(responseContext);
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
      const cursorMetaPage = cursorMeta.page;
      if (cursorMetaPage === undefined) {
        break;
      }
      const cursorMetaPageAfter = cursorMetaPage.after;
      if (cursorMetaPageAfter === undefined) {
        break;
      }

      param.body.data.attributes.page.cursor = cursorMetaPageAfter;
    }
  }

  /**
   * List endpoint returns spans that match a span search query.
   * [Results are paginated][1].
   *
   * Use this endpoint to see your latest spans.
   * Omit `page[cursor]` for the first page. For subsequent pages, pass the response
   * `meta.page.after` as `page[cursor]` with the same filters and sort, until no cursor is returned.
   * This endpoint is rate limited to `300` requests per minute per organization.
   *
   * [1]: /logs/guide/collect-multiple-logs-with-pagination?tab=v2api
   * @param param The request object
   */
  public listSpansGet(
    param: SpansApiListSpansGetRequest = {},
    options?: Configuration
  ): Promise<SpansListResponse> {
    const requestContextPromise = this.requestFactory.listSpansGet(
      param.filterQuery,
      param.filterFrom,
      param.filterTo,
      param.sort,
      param.pageCursor,
      param.pageLimit,
      param.includeFields,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listSpansGet(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listSpansGet returning a generator with all the items.
   */
  public async *listSpansGetWithPagination(
    param: SpansApiListSpansGetRequest = {},
    options?: Configuration
  ): AsyncGenerator<Span> {
    let pageSize = 10;
    if (param.pageLimit !== undefined) {
      pageSize = Number(param.pageLimit);
    }
    param.pageLimit = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listSpansGet(
        param.filterQuery,
        param.filterFrom,
        param.filterTo,
        param.sort,
        param.pageCursor,
        param.pageLimit,
        param.includeFields,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listSpansGet(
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
      const cursorMetaPage = cursorMeta.page;
      if (cursorMetaPage === undefined) {
        break;
      }
      const cursorMetaPageAfter = cursorMetaPage.after;
      if (cursorMetaPageAfter === undefined) {
        break;
      }

      param.pageCursor = cursorMetaPageAfter;
    }
  }
}

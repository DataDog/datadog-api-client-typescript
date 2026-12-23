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

import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { PrunedTraceResponse } from "../models/PrunedTraceResponse";
import { TraceResponse } from "../models/TraceResponse";

export class APMTraceApiRequestFactory extends BaseAPIRequestFactory {
  public async getPrunedTraceByID(
    traceId: string,
    expandSpanId?: Int64Input,
    timeHint?: number,
    forceSource?: string,
    includePath?: Array<string>,
    tagInclude?: Array<string>,
    tagExclude?: Array<string>,
    onlyServiceEntrySpans?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getPrunedTraceByID'");
    if (!_config.unstableOperations["v2.getPrunedTraceByID"]) {
      throw new Error("Unstable operation 'getPrunedTraceByID' is disabled");
    }

    // verify required parameter 'traceId' is not null or undefined
    if (traceId === null || traceId === undefined) {
      throw new RequiredError("traceId", "getPrunedTraceByID");
    }

    // Path Params
    const localVarPath = "/api/v2/pruned_trace/{trace_id}".replace(
      "{trace_id}",
      encodeURIComponent(String(traceId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.APMTraceApi.getPrunedTraceByID")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (expandSpanId !== undefined) {
      requestContext.setQueryParam(
        "expand_span_id",
        ObjectSerializer.serialize(expandSpanId, "number", "int64"),
        ""
      );
    }
    if (timeHint !== undefined) {
      requestContext.setQueryParam(
        "time_hint",
        ObjectSerializer.serialize(timeHint, "number", "int32"),
        ""
      );
    }
    if (forceSource !== undefined) {
      requestContext.setQueryParam(
        "force_source",
        ObjectSerializer.serialize(forceSource, "string", ""),
        ""
      );
    }
    if (includePath !== undefined) {
      requestContext.setQueryParam(
        "include_path",
        ObjectSerializer.serialize(includePath, "Array<string>", ""),
        "multi"
      );
    }
    if (tagInclude !== undefined) {
      requestContext.setQueryParam(
        "tag_include",
        ObjectSerializer.serialize(tagInclude, "Array<string>", ""),
        "multi"
      );
    }
    if (tagExclude !== undefined) {
      requestContext.setQueryParam(
        "tag_exclude",
        ObjectSerializer.serialize(tagExclude, "Array<string>", ""),
        "multi"
      );
    }
    if (onlyServiceEntrySpans !== undefined) {
      requestContext.setQueryParam(
        "only_service_entry_spans",
        ObjectSerializer.serialize(onlyServiceEntrySpans, "boolean", ""),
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

  public async getTraceByID(
    traceId: string,
    timeHint?: number,
    includeFields?: Array<string>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getTraceByID'");
    if (!_config.unstableOperations["v2.getTraceByID"]) {
      throw new Error("Unstable operation 'getTraceByID' is disabled");
    }

    // verify required parameter 'traceId' is not null or undefined
    if (traceId === null || traceId === undefined) {
      throw new RequiredError("traceId", "getTraceByID");
    }

    // Path Params
    const localVarPath = "/api/v2/trace/{trace_id}".replace(
      "{trace_id}",
      encodeURIComponent(String(traceId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.APMTraceApi.getTraceByID")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (timeHint !== undefined) {
      requestContext.setQueryParam(
        "time_hint",
        ObjectSerializer.serialize(timeHint, "number", "int32"),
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

export class APMTraceApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getPrunedTraceByID
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getPrunedTraceByID(
    response: ResponseContext
  ): Promise<PrunedTraceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: PrunedTraceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "PrunedTraceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as PrunedTraceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429 ||
      response.httpStatusCode === 504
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
      const body: PrunedTraceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "PrunedTraceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as PrunedTraceResponse;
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
   * @params response Response returned by the server for a request to getTraceByID
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getTraceByID(response: ResponseContext): Promise<TraceResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TraceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TraceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TraceResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 413 ||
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
      const body: TraceResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TraceResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TraceResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface APMTraceApiGetPrunedTraceByIDRequest {
  /**
   * The trace ID. Accepts either a hexadecimal string of up to 32 characters (128-bit trace ID)
   * or a decimal string of up to 39 digits. Hexadecimal IDs are case-insensitive, and shorter
   * values are left-padded with zeros. Values made only of digits are treated as decimal.
   * Use the `trace_id` attribute of a span returned by the Search spans or Get a list of spans endpoints.
   * Values in any other format, such as UUIDs, return `400 Bad Request`. A well-formed ID with
   * no matching trace returns `404 Not Found`.
   * @type string
   */
  traceId: string;
  /**
   * Span ID to expand and preserve in the pruned tree even when its branch would
   * normally be summarized.
   * @type Int64Input
   */
  expandSpanId?: Int64Input;
  /**
   * Optional Unix timestamp, in seconds, used to optimize trace lookup in long-term storage and
   * to classify `404 Not Found` retention reasons. When provided, `time_hint` takes precedence
   * over any timestamp embedded in a 128-bit trace ID.
   * @type number
   */
  timeHint?: number;
  /**
   * Force the trace to be loaded from a specific source. When unset, the API picks
   * the source automatically.
   * @type string
   */
  forceSource?: string;
  /**
   * Restrict the pruned tree to spans matching the given `key:value` pairs.
   * Values may be passed as repeated query parameters.
   * @type Array<string>
   */
  includePath?: Array<string>;
  /**
   * Regex patterns of tag keys whose values must be included in the pruned spans.
   * Values may be passed as repeated query parameters.
   * @type Array<string>
   */
  tagInclude?: Array<string>;
  /**
   * Regex patterns of tag keys whose values must be excluded from the pruned spans.
   * Values may be passed as repeated query parameters.
   * @type Array<string>
   */
  tagExclude?: Array<string>;
  /**
   * When set to `true`, only service entry spans are included in the pruned tree.
   * @type boolean
   */
  onlyServiceEntrySpans?: boolean;
}

export interface APMTraceApiGetTraceByIDRequest {
  /**
   * The trace ID. Accepts either a hexadecimal string of up to 32 characters (128-bit trace ID)
   * or a decimal string of up to 39 digits. Hexadecimal IDs are case-insensitive, and shorter
   * values are left-padded with zeros. Values made only of digits are treated as decimal.
   * Use the `trace_id` attribute of a span returned by the Search spans or Get a list of spans endpoints.
   * Values in any other format, such as UUIDs, return `400 Bad Request`. A well-formed ID with
   * no matching trace returns `404 Not Found`.
   * @type string
   */
  traceId: string;
  /**
   * Optional Unix timestamp, in seconds, used to optimize trace lookup in long-term storage and
   * to classify `404 Not Found` retention reasons. When provided, `time_hint` takes precedence
   * over any timestamp embedded in a 128-bit trace ID.
   * @type number
   */
  timeHint?: number;
  /**
   * Tag keys to keep in each span's `meta` and `metrics`, for example `http.status_code` or `error.message`.
   * Each value is matched against tag keys by exact name, with or without a leading `@`.
   * Passing `meta` or `metrics` doesn't return the whole map.
   * Core span fields such as `service`, `resource`, `name`, `duration`, IDs, and timestamps, and the `env` tag
   * in `meta`, are always returned.
   * When omitted, all tags are returned.
   * Values may be passed as repeated query parameters or as a single comma-separated value.
   * @type Array<string>
   */
  includeFields?: Array<string>;
}

export class APMTraceApi {
  private requestFactory: APMTraceApiRequestFactory;
  private responseProcessor: APMTraceApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: APMTraceApiRequestFactory,
    responseProcessor?: APMTraceApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new APMTraceApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new APMTraceApiResponseProcessor(configuration);
  }

  /**
   * Retrieve a pruned, hierarchical view of an APM trace by its trace ID.
   * The trace is summarized as a tree of spans rooted at the trace root and reduced in size
   * to keep rendering large traces in the UI practical.
   * A `400 Bad Request` response means the trace ID is malformed.
   * A `404 Not Found` response returns a JSON:API error object with `status` set to `"404"`,
   * `title` set to `"Trace not found"`, and an explanatory message in `detail`. Both `code` and `meta.reason` contain one of the following values:
   *
   * - `expired`: The trace start time (from `time_hint` if provided, otherwise extracted from a
   *   128-bit Datadog trace ID) is older than the 30-day live blob-store retention window. Includes
   *   `meta.retention_days` (`30`) and `meta.retention_cutoff` (an RFC 3339 UTC timestamp).
   * - `not_found_within_retention`: The derived trace start time falls on or after the 30-day
   *   retention cutoff. Check your APM retention filters and sampling configuration.
   * - `unknown`: No start time could be derived (for example, a 64-bit trace ID or a non-timestamp
   *   W3C 128-bit trace ID without `time_hint`), the request targets a CloudPrem (BYOC) index
   *   whose per-index retention is configurable, or the request explicitly targets an archive or
   *   snapshot source (`event_platform_store_archive` or `husky_snapshot`).
   *
   * This endpoint is rate limited to `200` requests per minute per organization.
   * @param param The request object
   */
  public getPrunedTraceByID(
    param: APMTraceApiGetPrunedTraceByIDRequest,
    options?: Configuration
  ): Promise<PrunedTraceResponse> {
    const requestContextPromise = this.requestFactory.getPrunedTraceByID(
      param.traceId,
      param.expandSpanId,
      param.timeHint,
      param.forceSource,
      param.includePath,
      param.tagInclude,
      param.tagExclude,
      param.onlyServiceEntrySpans,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getPrunedTraceByID(responseContext);
        });
    });
  }

  /**
   * Retrieve a full APM trace by its trace ID, including every span in the trace.
   * Traces are returned from live storage when available and fall back to longer-term storage.
   * A `400 Bad Request` response means the trace ID is malformed.
   * A `404 Not Found` response returns a JSON:API error object with `status` set to `"404"`,
   * `title` set to `"Trace not found"`, and an explanatory message in `detail`. Both `code` and `meta.reason` contain one of the following values:
   *
   * - `expired`: The trace start time (from `time_hint` if provided, otherwise extracted from a
   *   128-bit Datadog trace ID) is older than the 30-day live blob-store retention window. Includes
   *   `meta.retention_days` (`30`) and `meta.retention_cutoff` (an RFC 3339 UTC timestamp).
   * - `not_found_within_retention`: The derived trace start time falls on or after the 30-day
   *   retention cutoff. Check your APM retention filters and sampling configuration.
   * - `unknown`: No start time could be derived (for example, a 64-bit trace ID or a non-timestamp
   *   W3C 128-bit trace ID without `time_hint`), the request targets a CloudPrem (BYOC) index
   *   whose per-index retention is configurable, or the request explicitly targets an archive or
   *   snapshot source (`event_platform_store_archive` or `husky_snapshot`).
   *
   * This endpoint is rate limited to `200` requests per minute per organization.
   * For very large traces, use Get a pruned trace by ID, or set `include_fields` to keep only the tags you need.
   * @param param The request object
   */
  public getTraceByID(
    param: APMTraceApiGetTraceByIDRequest,
    options?: Configuration
  ): Promise<TraceResponse> {
    const requestContextPromise = this.requestFactory.getTraceByID(
      param.traceId,
      param.timeHint,
      param.includeFields,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getTraceByID(responseContext);
        });
    });
  }
}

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
import { HourlyUsageAttributionResponse } from "./models/HourlyUsageAttributionResponse";
import { HourlyUsageAttributionUsageType } from "./models/HourlyUsageAttributionUsageType";
import { JSONAPIErrorResponse } from "./models/JSONAPIErrorResponse";
import { MonthlyUsageAttributionResponse } from "./models/MonthlyUsageAttributionResponse";
import { MonthlyUsageAttributionSupportedMetrics } from "./models/MonthlyUsageAttributionSupportedMetrics";
import { UsageBillableSummaryResponse } from "./models/UsageBillableSummaryResponse";
import { UsageLogsByIndexResponse } from "./models/UsageLogsByIndexResponse";
import { UsageSortDirection } from "./models/UsageSortDirection";
import { UsageSummaryResponse } from "./models/UsageSummaryResponse";
import { UsageTopAvgMetricsResponse } from "./models/UsageTopAvgMetricsResponse";
import { version } from "../version";

export class UsageMeteringApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("usage-metering", version);
    }
  }
  public async getHourlyUsageAttribution(
    startHr: Date,
    usageType: HourlyUsageAttributionUsageType,
    endHr?: Date,
    nextRecordId?: string,
    tagBreakdownKeys?: string,
    includeDescendants?: boolean,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'startHr' is not null or undefined
    if (startHr === null || startHr === undefined) {
      throw new RequiredError("startHr", "getHourlyUsageAttribution");
    }

    // verify required parameter 'usageType' is not null or undefined
    if (usageType === null || usageType === undefined) {
      throw new RequiredError("usageType", "getHourlyUsageAttribution");
    }

    // Path Params
    const localVarPath = "/api/v1/usage/hourly-attribution";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.UsageMeteringApi.getHourlyUsageAttribution",
      UsageMeteringApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam(
      "Accept",
      "application/json;datetime-format=rfc3339",
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (startHr !== undefined) {
      requestContext.setQueryParam(
        "start_hr",
        serialize(startHr, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (endHr !== undefined) {
      requestContext.setQueryParam(
        "end_hr",
        serialize(endHr, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (usageType !== undefined) {
      requestContext.setQueryParam(
        "usage_type",
        serialize(usageType, TypingInfo, "HourlyUsageAttributionUsageType", ""),
        "",
      );
    }
    if (nextRecordId !== undefined) {
      requestContext.setQueryParam(
        "next_record_id",
        serialize(nextRecordId, TypingInfo, "string", ""),
        "",
      );
    }
    if (tagBreakdownKeys !== undefined) {
      requestContext.setQueryParam(
        "tag_breakdown_keys",
        serialize(tagBreakdownKeys, TypingInfo, "string", ""),
        "",
      );
    }
    if (includeDescendants !== undefined) {
      requestContext.setQueryParam(
        "include_descendants",
        serialize(includeDescendants, TypingInfo, "boolean", ""),
        "",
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

  public async getMonthlyUsageAttribution(
    startMonth: Date,
    fields: MonthlyUsageAttributionSupportedMetrics,
    endMonth?: Date,
    sortDirection?: UsageSortDirection,
    sortName?: MonthlyUsageAttributionSupportedMetrics,
    tagBreakdownKeys?: string,
    nextRecordId?: string,
    includeDescendants?: boolean,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'startMonth' is not null or undefined
    if (startMonth === null || startMonth === undefined) {
      throw new RequiredError("startMonth", "getMonthlyUsageAttribution");
    }

    // verify required parameter 'fields' is not null or undefined
    if (fields === null || fields === undefined) {
      throw new RequiredError("fields", "getMonthlyUsageAttribution");
    }

    // Path Params
    const localVarPath = "/api/v1/usage/monthly-attribution";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.UsageMeteringApi.getMonthlyUsageAttribution",
      UsageMeteringApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam(
      "Accept",
      "application/json;datetime-format=rfc3339",
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (startMonth !== undefined) {
      requestContext.setQueryParam(
        "start_month",
        serialize(startMonth, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (endMonth !== undefined) {
      requestContext.setQueryParam(
        "end_month",
        serialize(endMonth, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (fields !== undefined) {
      requestContext.setQueryParam(
        "fields",
        serialize(
          fields,
          TypingInfo,
          "MonthlyUsageAttributionSupportedMetrics",
          "",
        ),
        "",
      );
    }
    if (sortDirection !== undefined) {
      requestContext.setQueryParam(
        "sort_direction",
        serialize(sortDirection, TypingInfo, "UsageSortDirection", ""),
        "",
      );
    }
    if (sortName !== undefined) {
      requestContext.setQueryParam(
        "sort_name",
        serialize(
          sortName,
          TypingInfo,
          "MonthlyUsageAttributionSupportedMetrics",
          "",
        ),
        "",
      );
    }
    if (tagBreakdownKeys !== undefined) {
      requestContext.setQueryParam(
        "tag_breakdown_keys",
        serialize(tagBreakdownKeys, TypingInfo, "string", ""),
        "",
      );
    }
    if (nextRecordId !== undefined) {
      requestContext.setQueryParam(
        "next_record_id",
        serialize(nextRecordId, TypingInfo, "string", ""),
        "",
      );
    }
    if (includeDescendants !== undefined) {
      requestContext.setQueryParam(
        "include_descendants",
        serialize(includeDescendants, TypingInfo, "boolean", ""),
        "",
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

  public async getUsageBillableSummary(
    month?: Date,
    includeConnectedAccounts?: boolean,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v1/usage/billable-summary";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.UsageMeteringApi.getUsageBillableSummary",
      UsageMeteringApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam(
      "Accept",
      "application/json;datetime-format=rfc3339",
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (month !== undefined) {
      requestContext.setQueryParam(
        "month",
        serialize(month, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (includeConnectedAccounts !== undefined) {
      requestContext.setQueryParam(
        "include_connected_accounts",
        serialize(includeConnectedAccounts, TypingInfo, "boolean", ""),
        "",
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

  public async getUsageLogsByIndex(
    startHr: Date,
    endHr?: Date,
    indexName?: Array<string>,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'startHr' is not null or undefined
    if (startHr === null || startHr === undefined) {
      throw new RequiredError("startHr", "getUsageLogsByIndex");
    }

    // Path Params
    const localVarPath = "/api/v1/usage/logs_by_index";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.UsageMeteringApi.getUsageLogsByIndex",
      UsageMeteringApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam(
      "Accept",
      "application/json;datetime-format=rfc3339",
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (startHr !== undefined) {
      requestContext.setQueryParam(
        "start_hr",
        serialize(startHr, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (endHr !== undefined) {
      requestContext.setQueryParam(
        "end_hr",
        serialize(endHr, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (indexName !== undefined) {
      requestContext.setQueryParam(
        "index_name",
        serialize(indexName, TypingInfo, "Array<string>", ""),
        "multi",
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

  public async getUsageSummary(
    startMonth: Date,
    endMonth?: Date,
    includeOrgDetails?: boolean,
    includeConnectedAccounts?: boolean,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'startMonth' is not null or undefined
    if (startMonth === null || startMonth === undefined) {
      throw new RequiredError("startMonth", "getUsageSummary");
    }

    // Path Params
    const localVarPath = "/api/v1/usage/summary";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.UsageMeteringApi.getUsageSummary",
      UsageMeteringApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam(
      "Accept",
      "application/json;datetime-format=rfc3339",
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (startMonth !== undefined) {
      requestContext.setQueryParam(
        "start_month",
        serialize(startMonth, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (endMonth !== undefined) {
      requestContext.setQueryParam(
        "end_month",
        serialize(endMonth, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (includeOrgDetails !== undefined) {
      requestContext.setQueryParam(
        "include_org_details",
        serialize(includeOrgDetails, TypingInfo, "boolean", ""),
        "",
      );
    }
    if (includeConnectedAccounts !== undefined) {
      requestContext.setQueryParam(
        "include_connected_accounts",
        serialize(includeConnectedAccounts, TypingInfo, "boolean", ""),
        "",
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

  public async getUsageTopAvgMetrics(
    month?: Date,
    day?: Date,
    names?: Array<string>,
    limit?: number,
    nextRecordId?: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v1/usage/top_avg_metrics";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v1.UsageMeteringApi.getUsageTopAvgMetrics",
      UsageMeteringApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam(
      "Accept",
      "application/json;datetime-format=rfc3339",
    );
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (month !== undefined) {
      requestContext.setQueryParam(
        "month",
        serialize(month, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (day !== undefined) {
      requestContext.setQueryParam(
        "day",
        serialize(day, TypingInfo, "Date", "date-time"),
        "",
      );
    }
    if (names !== undefined) {
      requestContext.setQueryParam(
        "names",
        serialize(names, TypingInfo, "Array<string>", ""),
        "multi",
      );
    }
    if (limit !== undefined) {
      requestContext.setQueryParam(
        "limit",
        serialize(limit, TypingInfo, "number", "int32"),
        "",
      );
    }
    if (nextRecordId !== undefined) {
      requestContext.setQueryParam(
        "next_record_id",
        serialize(nextRecordId, TypingInfo, "string", ""),
        "",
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

export class UsageMeteringApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getHourlyUsageAttribution
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getHourlyUsageAttribution(
    response: ResponseContext,
  ): Promise<HourlyUsageAttributionResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: HourlyUsageAttributionResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "HourlyUsageAttributionResponse",
      ) as HourlyUsageAttributionResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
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
      const body: HourlyUsageAttributionResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "HourlyUsageAttributionResponse",
        "",
      ) as HourlyUsageAttributionResponse;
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
   * @params response Response returned by the server for a request to getMonthlyUsageAttribution
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getMonthlyUsageAttribution(
    response: ResponseContext,
  ): Promise<MonthlyUsageAttributionResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: MonthlyUsageAttributionResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "MonthlyUsageAttributionResponse",
      ) as MonthlyUsageAttributionResponse;
      return body;
    }
    if (response.httpStatusCode === 403) {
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
      const body: MonthlyUsageAttributionResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "MonthlyUsageAttributionResponse",
        "",
      ) as MonthlyUsageAttributionResponse;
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
   * @params response Response returned by the server for a request to getUsageBillableSummary
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getUsageBillableSummary(
    response: ResponseContext,
  ): Promise<UsageBillableSummaryResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: UsageBillableSummaryResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageBillableSummaryResponse",
      ) as UsageBillableSummaryResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
      const body: UsageBillableSummaryResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageBillableSummaryResponse",
        "",
      ) as UsageBillableSummaryResponse;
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
   * @params response Response returned by the server for a request to getUsageLogsByIndex
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getUsageLogsByIndex(
    response: ResponseContext,
  ): Promise<UsageLogsByIndexResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: UsageLogsByIndexResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageLogsByIndexResponse",
      ) as UsageLogsByIndexResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
      const body: UsageLogsByIndexResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageLogsByIndexResponse",
        "",
      ) as UsageLogsByIndexResponse;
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
   * @params response Response returned by the server for a request to getUsageSummary
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getUsageSummary(
    response: ResponseContext,
  ): Promise<UsageSummaryResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: UsageSummaryResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageSummaryResponse",
      ) as UsageSummaryResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
      const body: UsageSummaryResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageSummaryResponse",
        "",
      ) as UsageSummaryResponse;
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
   * @params response Response returned by the server for a request to getUsageTopAvgMetrics
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getUsageTopAvgMetrics(
    response: ResponseContext,
  ): Promise<UsageTopAvgMetricsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: UsageTopAvgMetricsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageTopAvgMetricsResponse",
      ) as UsageTopAvgMetricsResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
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
      const body: UsageTopAvgMetricsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "UsageTopAvgMetricsResponse",
        "",
      ) as UsageTopAvgMetricsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface UsageMeteringApiGetHourlyUsageAttributionRequest {
  /**
   * Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage beginning at this hour.
   * @type Date
   */
  startHr: Date;
  /**
   * Usage type to retrieve. Usage types are in the format `<usage_type>_usage`.
   * Example: `infra_host_usage`
   * To obtain the complete list of active usage types that can be used to replace
   * `<usage_type>` in the field names, make a request to the [Get usage attribution types API](https://docs.datadoghq.com/api/latest/usage-metering/#get-usage-attribution-types).
   * @type HourlyUsageAttributionUsageType
   */
  usageType: HourlyUsageAttributionUsageType;
  /**
   * Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage ending
   * **before** this hour.
   * @type Date
   */
  endHr?: Date;
  /**
   * List following results with a next_record_id provided in the previous query.
   * @type string
   */
  nextRecordId?: string;
  /**
   * Comma separated list of tags used to group usage. If no value is provided the usage will not be broken down by tags.
   *
   * To see which tags are available, look for the value of `tag_config_source` in the API response.
   * @type string
   */
  tagBreakdownKeys?: string;
  /**
   * Include child org usage in the response. Defaults to `true`.
   * @type boolean
   */
  includeDescendants?: boolean;
}

export interface UsageMeteringApiGetMonthlyUsageAttributionRequest {
  /**
   * Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for the month to retrieve.
   * Maximum of 15 months ago. Only one month is supported per request.
   * @type Date
   */
  startMonth: Date;
  /**
   * Comma-separated list of usage types to return, or `*` for all usage types.
   * Usage types are in the format `<usage_type>_usage` and `<usage_type>_percentage`.
   * Example: `infra_host_usage,infra_host_percentage`
   * To obtain the complete list of usage attribution types that can be used to replace
   * `<usage_type>` in the field names, make a request to the [Get usage attribution types API](https://docs.datadoghq.com/api/latest/usage-metering/#get-usage-attribution-types).
   * @type MonthlyUsageAttributionSupportedMetrics
   */
  fields: MonthlyUsageAttributionSupportedMetrics;
  /**
   * Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]`.
   * If omitted or different from `start_month`, it is treated as equal to `start_month`.
   * Only usage for `start_month` is returned; this parameter does not extend the requested range.
   * @type Date
   */
  endMonth?: Date;
  /**
   * The direction to sort by: `[desc, asc]`.
   * @type UsageSortDirection
   */
  sortDirection?: UsageSortDirection;
  /**
   * The field to sort by. Sort fields are in the format `<usage_type>_usage`.
   * Example: `infra_host_usage`
   * To obtain the complete list of usage attribution types that can be used to replace
   * `<usage_type>` in the field names, make a request to the [Get usage attribution types API](https://docs.datadoghq.com/api/latest/usage-metering/#get-usage-attribution-types).
   * @type MonthlyUsageAttributionSupportedMetrics
   */
  sortName?: MonthlyUsageAttributionSupportedMetrics;
  /**
   * Comma separated list of tag keys used to group usage. If no value is provided the usage will not be broken down by tags.
   *
   * To see which tags are available, look for the value of `tag_config_source` in the API response.
   * @type string
   */
  tagBreakdownKeys?: string;
  /**
   * List following results with a next_record_id provided in the previous query.
   * @type string
   */
  nextRecordId?: string;
  /**
   * Include child org usage in the response. Defaults to `true`.
   * @type boolean
   */
  includeDescendants?: boolean;
}

export interface UsageMeteringApiGetUsageBillableSummaryRequest {
  /**
   * Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for usage starting this month.
   * @type Date
   */
  month?: Date;
  /**
   * Boolean to specify whether to include accounts connected to the current account as partner customers in the Datadog partner network program. Defaults to `false`.
   * @type boolean
   */
  includeConnectedAccounts?: boolean;
}

export interface UsageMeteringApiGetUsageLogsByIndexRequest {
  /**
   * Datetime in ISO-8601 format, UTC, precise to hour: [YYYY-MM-DDThh] for usage beginning at this hour.
   * @type Date
   */
  startHr: Date;
  /**
   * Datetime in ISO-8601 format, UTC, precise to hour: [YYYY-MM-DDThh] for usage ending **before** this hour.
   * @type Date
   */
  endHr?: Date;
  /**
   * Comma-separated list of log index names.
   * @type Array<string>
   */
  indexName?: Array<string>;
}

export interface UsageMeteringApiGetUsageSummaryRequest {
  /**
   * Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for usage beginning in this month.
   * Maximum of 15 months ago.
   * @type Date
   */
  startMonth: Date;
  /**
   * Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for usage ending this month.
   * @type Date
   */
  endMonth?: Date;
  /**
   * Include usage summaries for each sub-org.
   * @type boolean
   */
  includeOrgDetails?: boolean;
  /**
   * Boolean to specify whether to include accounts connected to the current account as partner customers in the Datadog partner network program. Defaults to `false`.
   * @type boolean
   */
  includeConnectedAccounts?: boolean;
}

export interface UsageMeteringApiGetUsageTopAvgMetricsRequest {
  /**
   * Datetime in ISO-8601 format, UTC, precise to month: [YYYY-MM] for usage beginning at this hour. (Either month or day should be specified, but not both)
   * @type Date
   */
  month?: Date;
  /**
   * Datetime in ISO-8601 format, UTC, precise to day: [YYYY-MM-DD] for usage beginning at this hour. (Either month or day should be specified, but not both)
   * @type Date
   */
  day?: Date;
  /**
   * Comma-separated list of metric names.
   * @type Array<string>
   */
  names?: Array<string>;
  /**
   * Maximum number of results to return (between 1 and 5000) - defaults to 500 results if limit not specified.
   * @type number
   */
  limit?: number;
  /**
   * List following results with a next_record_id provided in the previous query.
   * @type string
   */
  nextRecordId?: string;
}

export class UsageMeteringApi {
  private requestFactory: UsageMeteringApiRequestFactory;
  private responseProcessor: UsageMeteringApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: UsageMeteringApiRequestFactory,
    responseProcessor?: UsageMeteringApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory || new UsageMeteringApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new UsageMeteringApiResponseProcessor();
  }

  /**
   * Get hourly usage attribution. Multi-region data is available starting March 1, 2023.
   *
   * **Note**: All `estimated_*` usage types will be deprecated on February 1, 2027.
   *
   * This API endpoint is paginated. To make sure you receive all records, check if the value of `next_record_id` is
   * set in the response. If it is, make another request and pass `next_record_id` as a parameter.
   * Pseudo code example:
   *
   * ```
   * response := GetHourlyUsageAttribution(start_month)
   * cursor := response.metadata.pagination.next_record_id
   * WHILE cursor != null BEGIN
   *   sleep(5 seconds)  # Avoid running into rate limit
   *   response := GetHourlyUsageAttribution(start_month, next_record_id=cursor)
   *   cursor := response.metadata.pagination.next_record_id
   * END
   * ```
   * @param param The request object
   */
  public getHourlyUsageAttribution(
    param: UsageMeteringApiGetHourlyUsageAttributionRequest,
    options?: Configuration,
  ): Promise<HourlyUsageAttributionResponse> {
    const requestContextPromise = this.requestFactory.getHourlyUsageAttribution(
      param.startHr,
      param.usageType,
      param.endHr,
      param.nextRecordId,
      param.tagBreakdownKeys,
      param.includeDescendants,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getHourlyUsageAttribution(
            responseContext,
          );
        });
    });
  }

  /**
   * Get monthly usage attribution. Multi-region data is available starting March 1, 2023.
   *
   * **Note**: All `estimated_*` usage types will be deprecated on February 1, 2027.
   *
   * Each request returns usage for the month specified by `start_month`. If `end_month` is omitted
   * or differs from `start_month`, it is treated as equal to `start_month`.
   * To retrieve multiple months, make a separate request for each month.
   *
   * This API endpoint is paginated. To make sure you receive all records, check if the value of `next_record_id` is
   * set in the response. If it is, make another request and pass `next_record_id` as a parameter.
   * Pseudo code example:
   *
   * ```
   * response := GetMonthlyUsageAttribution(start_month)
   * cursor := response.metadata.pagination.next_record_id
   * WHILE cursor != null BEGIN
   *   sleep(5 seconds)  # Avoid running into rate limit
   *   response := GetMonthlyUsageAttribution(start_month, next_record_id=cursor)
   *   cursor := response.metadata.pagination.next_record_id
   * END
   * ```
   * @param param The request object
   */
  public getMonthlyUsageAttribution(
    param: UsageMeteringApiGetMonthlyUsageAttributionRequest,
    options?: Configuration,
  ): Promise<MonthlyUsageAttributionResponse> {
    const requestContextPromise =
      this.requestFactory.getMonthlyUsageAttribution(
        param.startMonth,
        param.fields,
        param.endMonth,
        param.sortDirection,
        param.sortName,
        param.tagBreakdownKeys,
        param.nextRecordId,
        param.includeDescendants,
        options,
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getMonthlyUsageAttribution(
            responseContext,
          );
        });
    });
  }

  /**
   * Get billable usage across your account.
   *
   * This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   * @param param The request object
   */
  public getUsageBillableSummary(
    param: UsageMeteringApiGetUsageBillableSummaryRequest = {},
    options?: Configuration,
  ): Promise<UsageBillableSummaryResponse> {
    const requestContextPromise = this.requestFactory.getUsageBillableSummary(
      param.month,
      param.includeConnectedAccounts,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getUsageBillableSummary(
            responseContext,
          );
        });
    });
  }

  /**
   * Get hourly usage for logs by index.
   * @param param The request object
   */
  public getUsageLogsByIndex(
    param: UsageMeteringApiGetUsageLogsByIndexRequest,
    options?: Configuration,
  ): Promise<UsageLogsByIndexResponse> {
    const requestContextPromise = this.requestFactory.getUsageLogsByIndex(
      param.startHr,
      param.endHr,
      param.indexName,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getUsageLogsByIndex(responseContext);
        });
    });
  }

  /**
   * Get all usage across your account.
   *
   * For SDK users only: all fields on `UsageSummaryResponse`, `UsageSummaryDate`, and
   * `UsageSummaryDateOrg` are accessible through each object's `additionalProperties` map.
   * Existing typed-field getters are unchanged. New billing dimensions will not have
   * typed-field getters. Use
   * [Get available fields for usage summary](https://docs.datadoghq.com/api/latest/usage-metering/get-available-fields-for-usage-summary/)
   * to enumerate every available key at each response level.
   *
   * This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   * @param param The request object
   */
  public getUsageSummary(
    param: UsageMeteringApiGetUsageSummaryRequest,
    options?: Configuration,
  ): Promise<UsageSummaryResponse> {
    const requestContextPromise = this.requestFactory.getUsageSummary(
      param.startMonth,
      param.endMonth,
      param.includeOrgDetails,
      param.includeConnectedAccounts,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getUsageSummary(responseContext);
        });
    });
  }

  /**
   * Get all [custom metrics](https://docs.datadoghq.com/developers/metrics/custom_metrics/) by hourly average. Use the month parameter to get a month-to-date data resolution or use the day parameter to get a daily resolution. One of the two is required, and only one of the two is allowed.
   * @param param The request object
   */
  public getUsageTopAvgMetrics(
    param: UsageMeteringApiGetUsageTopAvgMetricsRequest = {},
    options?: Configuration,
  ): Promise<UsageTopAvgMetricsResponse> {
    const requestContextPromise = this.requestFactory.getUsageTopAvgMetrics(
      param.month,
      param.day,
      param.names,
      param.limit,
      param.nextRecordId,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getUsageTopAvgMetrics(responseContext);
        });
    });
  }
}

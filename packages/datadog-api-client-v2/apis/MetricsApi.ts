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
import { DerivedMetricCreateRequest } from "../models/DerivedMetricCreateRequest";
import { DerivedMetricResponse } from "../models/DerivedMetricResponse";
import { HistoricalMetricsConfigurationCreateRequest } from "../models/HistoricalMetricsConfigurationCreateRequest";
import { HistoricalMetricsConfigurationResponse } from "../models/HistoricalMetricsConfigurationResponse";
import { IntakePayloadAccepted } from "../models/IntakePayloadAccepted";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { MetricAllTagsResponse } from "../models/MetricAllTagsResponse";
import { MetricAssetsResponse } from "../models/MetricAssetsResponse";
import { MetricContentEncoding } from "../models/MetricContentEncoding";
import { MetricEstimateResponse } from "../models/MetricEstimateResponse";
import { MetricMetadataListResponse } from "../models/MetricMetadataListResponse";
import { MetricPayload } from "../models/MetricPayload";
import { MetricPercentileAggregationRequest } from "../models/MetricPercentileAggregationRequest";
import { MetricPercentileAggregationResponse } from "../models/MetricPercentileAggregationResponse";
import { MetricsAndMetricTagConfigurations } from "../models/MetricsAndMetricTagConfigurations";
import { MetricsAndMetricTagConfigurationsResponse } from "../models/MetricsAndMetricTagConfigurationsResponse";
import { MetricSuggestedTagsAndAggregationsResponse } from "../models/MetricSuggestedTagsAndAggregationsResponse";
import { MetricTagAggregationEstimateListResponse } from "../models/MetricTagAggregationEstimateListResponse";
import { MetricTagAggregationRuleCreateRequest } from "../models/MetricTagAggregationRuleCreateRequest";
import { MetricTagAggregationRuleListResponse } from "../models/MetricTagAggregationRuleListResponse";
import { MetricTagAggregationRuleMutationResponse } from "../models/MetricTagAggregationRuleMutationResponse";
import { MetricTagAggregationRuleResponse } from "../models/MetricTagAggregationRuleResponse";
import { MetricTagAggregationRuleUpdateRequest } from "../models/MetricTagAggregationRuleUpdateRequest";
import { MetricTagCardinalitiesResponse } from "../models/MetricTagCardinalitiesResponse";
import { MetricTagConfigurationCreateRequest } from "../models/MetricTagConfigurationCreateRequest";
import { MetricTagConfigurationMetricTypeCategory } from "../models/MetricTagConfigurationMetricTypeCategory";
import { MetricTagConfigurationResponse } from "../models/MetricTagConfigurationResponse";
import { MetricTagConfigurationUpdateRequest } from "../models/MetricTagConfigurationUpdateRequest";
import { MetricVolumesResponse } from "../models/MetricVolumesResponse";
import { ScalarFormulaQueryRequest } from "../models/ScalarFormulaQueryRequest";
import { ScalarFormulaQueryResponse } from "../models/ScalarFormulaQueryResponse";
import { TagIndexingRuleCreateRequest } from "../models/TagIndexingRuleCreateRequest";
import { TagIndexingRuleExemptionCreateRequest } from "../models/TagIndexingRuleExemptionCreateRequest";
import { TagIndexingRuleExemptionData } from "../models/TagIndexingRuleExemptionData";
import { TagIndexingRuleExemptionResponse } from "../models/TagIndexingRuleExemptionResponse";
import { TagIndexingRuleExemptionSort } from "../models/TagIndexingRuleExemptionSort";
import { TagIndexingRuleExemptionsResponse } from "../models/TagIndexingRuleExemptionsResponse";
import { TagIndexingRuleExemptionUpdateRequest } from "../models/TagIndexingRuleExemptionUpdateRequest";
import { TagIndexingRuleOrderRequest } from "../models/TagIndexingRuleOrderRequest";
import { TagIndexingRuleResponse } from "../models/TagIndexingRuleResponse";
import { TagIndexingRulesResponse } from "../models/TagIndexingRulesResponse";
import { TagIndexingRuleUpdateRequest } from "../models/TagIndexingRuleUpdateRequest";
import { TimeseriesFormulaQueryRequest } from "../models/TimeseriesFormulaQueryRequest";
import { TimeseriesFormulaQueryResponse } from "../models/TimeseriesFormulaQueryResponse";

export class MetricsApiRequestFactory extends BaseAPIRequestFactory {
  public async createDerivedMetric(
    body: DerivedMetricCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createDerivedMetric");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/derived-metrics";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.createDerivedMetric")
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
      ObjectSerializer.serialize(body, "DerivedMetricCreateRequest", ""),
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

  public async createHistoricalMetricsConfiguration(
    body: HistoricalMetricsConfigurationCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createHistoricalMetricsConfiguration");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/historical-metrics-configurations";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.createHistoricalMetricsConfiguration")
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
        "HistoricalMetricsConfigurationCreateRequest",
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

  public async createTagAggregationRule(
    body: MetricTagAggregationRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createTagAggregationRule'");
    if (!_config.unstableOperations["v2.createTagAggregationRule"]) {
      throw new Error(
        "Unstable operation 'createTagAggregationRule' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createTagAggregationRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-aggregation-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.createTagAggregationRule")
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
        "MetricTagAggregationRuleCreateRequest",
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

  public async createTagConfiguration(
    metricName: string,
    body: MetricTagConfigurationCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "createTagConfiguration");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createTagConfiguration");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/tags".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.createTagConfiguration")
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
        "MetricTagConfigurationCreateRequest",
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

  public async createTagIndexingRule(
    body: TagIndexingRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createTagIndexingRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-indexing-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.createTagIndexingRule")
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
      ObjectSerializer.serialize(body, "TagIndexingRuleCreateRequest", ""),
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

  public async createTagIndexingRuleExemption(
    metricName: string,
    body: TagIndexingRuleExemptionCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createTagIndexingRuleExemption'");
    if (!_config.unstableOperations["v2.createTagIndexingRuleExemption"]) {
      throw new Error(
        "Unstable operation 'createTagIndexingRuleExemption' is disabled"
      );
    }

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "createTagIndexingRuleExemption");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createTagIndexingRuleExemption");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/tag-indexing-rule-exemptions".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.createTagIndexingRuleExemption")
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
        "TagIndexingRuleExemptionCreateRequest",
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

  public async deleteDerivedMetric(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "deleteDerivedMetric");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/derived-metrics/{metric_name}".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteDerivedMetric")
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

  public async deleteHistoricalMetricsConfiguration(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError(
        "metricName",
        "deleteHistoricalMetricsConfiguration"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/historical-metrics-configurations/{metric_name}".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteHistoricalMetricsConfiguration")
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

  public async deleteMetricPercentileAggregations(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError(
        "metricName",
        "deleteMetricPercentileAggregations"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/percentile-aggregations".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteMetricPercentileAggregations")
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
    ]);

    return requestContext;
  }

  public async deleteTagAggregationRule(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteTagAggregationRule'");
    if (!_config.unstableOperations["v2.deleteTagAggregationRule"]) {
      throw new Error(
        "Unstable operation 'deleteTagAggregationRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "deleteTagAggregationRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-aggregation-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteTagAggregationRule")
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

  public async deleteTagConfiguration(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "deleteTagConfiguration");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/tags".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteTagConfiguration")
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

  public async deleteTagIndexingRule(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "deleteTagIndexingRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-indexing-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteTagIndexingRule")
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

  public async deleteTagIndexingRuleExemption(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteTagIndexingRuleExemption'");
    if (!_config.unstableOperations["v2.deleteTagIndexingRuleExemption"]) {
      throw new Error(
        "Unstable operation 'deleteTagIndexingRuleExemption' is disabled"
      );
    }

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "deleteTagIndexingRuleExemption");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/tag-indexing-rule-exemptions".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.deleteTagIndexingRuleExemption")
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

  public async estimateMetricsOutputSeries(
    metricName: string,
    filterGroups?: string,
    filterExcludeTagsMode?: boolean,
    filterHoursAgo?: number,
    filterNumAggregations?: number,
    filterPct?: boolean,
    filterTimespanH?: number,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "estimateMetricsOutputSeries");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/estimate".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.estimateMetricsOutputSeries")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterGroups !== undefined) {
      requestContext.setQueryParam(
        "filter[groups]",
        ObjectSerializer.serialize(filterGroups, "string", ""),
        ""
      );
    }
    if (filterExcludeTagsMode !== undefined) {
      requestContext.setQueryParam(
        "filter[exclude_tags_mode]",
        ObjectSerializer.serialize(filterExcludeTagsMode, "boolean", ""),
        ""
      );
    }
    if (filterHoursAgo !== undefined) {
      requestContext.setQueryParam(
        "filter[hours_ago]",
        ObjectSerializer.serialize(filterHoursAgo, "number", "int32"),
        ""
      );
    }
    if (filterNumAggregations !== undefined) {
      requestContext.setQueryParam(
        "filter[num_aggregations]",
        ObjectSerializer.serialize(filterNumAggregations, "number", "int32"),
        ""
      );
    }
    if (filterPct !== undefined) {
      requestContext.setQueryParam(
        "filter[pct]",
        ObjectSerializer.serialize(filterPct, "boolean", ""),
        ""
      );
    }
    if (filterTimespanH !== undefined) {
      requestContext.setQueryParam(
        "filter[timespan_h]",
        ObjectSerializer.serialize(filterTimespanH, "number", "int32"),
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

  public async getDerivedMetric(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "getDerivedMetric");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/derived-metrics/{metric_name}".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getDerivedMetric")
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

  public async getHistoricalMetricsConfiguration(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError(
        "metricName",
        "getHistoricalMetricsConfiguration"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/historical-metrics-configurations/{metric_name}".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getHistoricalMetricsConfiguration")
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

  public async getMetricPercentileAggregations(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "getMetricPercentileAggregations");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/percentile-aggregations".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getMetricPercentileAggregations")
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
    ]);

    return requestContext;
  }

  public async getMetricTagCardinalityDetails(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "getMetricTagCardinalityDetails");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/tag-cardinalities".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getMetricTagCardinalityDetails")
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

  public async getTagAggregationRule(
    id: string,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterSearch?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getTagAggregationRule'");
    if (!_config.unstableOperations["v2.getTagAggregationRule"]) {
      throw new Error("Unstable operation 'getTagAggregationRule' is disabled");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getTagAggregationRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-aggregation-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getTagAggregationRule")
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
    if (filterSearch !== undefined) {
      requestContext.setQueryParam(
        "filter[search]",
        ObjectSerializer.serialize(filterSearch, "string", ""),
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

  public async getTagIndexingRule(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getTagIndexingRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-indexing-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getTagIndexingRule")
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

  public async getTagIndexingRuleExemption(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getTagIndexingRuleExemption'");
    if (!_config.unstableOperations["v2.getTagIndexingRuleExemption"]) {
      throw new Error(
        "Unstable operation 'getTagIndexingRuleExemption' is disabled"
      );
    }

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "getTagIndexingRuleExemption");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/tag-indexing-rule-exemptions".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.getTagIndexingRuleExemption")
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

  public async listActiveMetricConfigurations(
    metricName: string,
    windowSeconds?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "listActiveMetricConfigurations");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/active-configurations".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listActiveMetricConfigurations")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (windowSeconds !== undefined) {
      requestContext.setQueryParam(
        "window[seconds]",
        ObjectSerializer.serialize(windowSeconds, "number", "int64"),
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

  public async listMetricAssets(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "listMetricAssets");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/assets".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listMetricAssets")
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

  public async listMetricMetadata(
    filterMetricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listMetricMetadata'");
    if (!_config.unstableOperations["v2.listMetricMetadata"]) {
      throw new Error("Unstable operation 'listMetricMetadata' is disabled");
    }

    // verify required parameter 'filterMetricName' is not null or undefined
    if (filterMetricName === null || filterMetricName === undefined) {
      throw new RequiredError("filterMetricName", "listMetricMetadata");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/metadata";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listMetricMetadata")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterMetricName !== undefined) {
      requestContext.setQueryParam(
        "filter[metric_name]",
        ObjectSerializer.serialize(filterMetricName, "string", ""),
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

  public async listMetricTagAggregationEstimates(
    filterMetricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listMetricTagAggregationEstimates'");
    if (!_config.unstableOperations["v2.listMetricTagAggregationEstimates"]) {
      throw new Error(
        "Unstable operation 'listMetricTagAggregationEstimates' is disabled"
      );
    }

    // verify required parameter 'filterMetricName' is not null or undefined
    if (filterMetricName === null || filterMetricName === undefined) {
      throw new RequiredError(
        "filterMetricName",
        "listMetricTagAggregationEstimates"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-aggregation-estimates";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listMetricTagAggregationEstimates")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterMetricName !== undefined) {
      requestContext.setQueryParam(
        "filter[metric_name]",
        ObjectSerializer.serialize(filterMetricName, "string", ""),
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

  public async listTagAggregationRules(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listTagAggregationRules'");
    if (!_config.unstableOperations["v2.listTagAggregationRules"]) {
      throw new Error(
        "Unstable operation 'listTagAggregationRules' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-aggregation-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagAggregationRules")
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

  public async listTagConfigurationByName(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "listTagConfigurationByName");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/tags".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagConfigurationByName")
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

  public async listTagConfigurations(
    filterConfigured?: boolean,
    filterIsConfigurable?: boolean,
    filterIsCustom?: boolean,
    filterTagsConfigured?: string,
    filterMetricType?: MetricTagConfigurationMetricTypeCategory,
    filterIncludePercentiles?: boolean,
    filterQueried?: boolean,
    filterQueriedWindowSeconds?: Int64Input,
    filterTags?: string,
    filterRelatedAssets?: boolean,
    filterMetricsId?: string,
    filterHistoricalMetrics?: boolean,
    include?: string,
    sort?: string,
    windowSeconds?: Int64Input,
    pageSize?: number,
    pageCursor?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/metrics";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagConfigurations")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterConfigured !== undefined) {
      requestContext.setQueryParam(
        "filter[configured]",
        ObjectSerializer.serialize(filterConfigured, "boolean", ""),
        ""
      );
    }
    if (filterIsConfigurable !== undefined) {
      requestContext.setQueryParam(
        "filter[is_configurable]",
        ObjectSerializer.serialize(filterIsConfigurable, "boolean", ""),
        ""
      );
    }
    if (filterIsCustom !== undefined) {
      requestContext.setQueryParam(
        "filter[is_custom]",
        ObjectSerializer.serialize(filterIsCustom, "boolean", ""),
        ""
      );
    }
    if (filterTagsConfigured !== undefined) {
      requestContext.setQueryParam(
        "filter[tags_configured]",
        ObjectSerializer.serialize(filterTagsConfigured, "string", ""),
        ""
      );
    }
    if (filterMetricType !== undefined) {
      requestContext.setQueryParam(
        "filter[metric_type]",
        ObjectSerializer.serialize(
          filterMetricType,
          "MetricTagConfigurationMetricTypeCategory",
          ""
        ),
        ""
      );
    }
    if (filterIncludePercentiles !== undefined) {
      requestContext.setQueryParam(
        "filter[include_percentiles]",
        ObjectSerializer.serialize(filterIncludePercentiles, "boolean", ""),
        ""
      );
    }
    if (filterQueried !== undefined) {
      requestContext.setQueryParam(
        "filter[queried]",
        ObjectSerializer.serialize(filterQueried, "boolean", ""),
        ""
      );
    }
    if (filterQueriedWindowSeconds !== undefined) {
      requestContext.setQueryParam(
        "filter[queried][window][seconds]",
        ObjectSerializer.serialize(
          filterQueriedWindowSeconds,
          "number",
          "int64"
        ),
        ""
      );
    }
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "string", ""),
        ""
      );
    }
    if (filterRelatedAssets !== undefined) {
      requestContext.setQueryParam(
        "filter[related_assets]",
        ObjectSerializer.serialize(filterRelatedAssets, "boolean", ""),
        ""
      );
    }
    if (filterMetricsId !== undefined) {
      requestContext.setQueryParam(
        "filter[metrics.id]",
        ObjectSerializer.serialize(filterMetricsId, "string", ""),
        ""
      );
    }
    if (filterHistoricalMetrics !== undefined) {
      requestContext.setQueryParam(
        "filter[historical_metrics]",
        ObjectSerializer.serialize(filterHistoricalMetrics, "boolean", ""),
        ""
      );
    }
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "string", ""),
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
    if (windowSeconds !== undefined) {
      requestContext.setQueryParam(
        "window[seconds]",
        ObjectSerializer.serialize(windowSeconds, "number", "int64"),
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

  public async listTagIndexingRuleExemptions(
    filterMetricPrefix?: string,
    filterSafe?: boolean,
    filterTagIndexingRuleId?: string,
    sort?: TagIndexingRuleExemptionSort,
    pageSize?: number,
    pageCursor?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listTagIndexingRuleExemptions'");
    if (!_config.unstableOperations["v2.listTagIndexingRuleExemptions"]) {
      throw new Error(
        "Unstable operation 'listTagIndexingRuleExemptions' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/list-tag-indexing-rule-exemptions";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagIndexingRuleExemptions")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterMetricPrefix !== undefined) {
      requestContext.setQueryParam(
        "filter[metric_prefix]",
        ObjectSerializer.serialize(filterMetricPrefix, "string", ""),
        ""
      );
    }
    if (filterSafe !== undefined) {
      requestContext.setQueryParam(
        "filter[safe]",
        ObjectSerializer.serialize(filterSafe, "boolean", ""),
        ""
      );
    }
    if (filterTagIndexingRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[tag_indexing_rule_id]",
        ObjectSerializer.serialize(filterTagIndexingRuleId, "string", "uuid"),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "TagIndexingRuleExemptionSort", ""),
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

  public async listTagIndexingRules(
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    search?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-indexing-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagIndexingRules")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
        ""
      );
    }
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
        ""
      );
    }
    if (search !== undefined) {
      requestContext.setQueryParam(
        "search",
        ObjectSerializer.serialize(search, "string", ""),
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

  public async listTagIndexingRulesForMetric(
    metricName: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "listTagIndexingRulesForMetric");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/tag-indexing-rules".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagIndexingRulesForMetric")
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

  public async listTagsByMetricName(
    metricName: string,
    windowSeconds?: Int64Input,
    filterTags?: string,
    filterMatch?: string,
    filterIncludeTagValues?: boolean,
    filterAllowPartial?: boolean,
    pageLimit?: number,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "listTagsByMetricName");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/all-tags".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listTagsByMetricName")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (windowSeconds !== undefined) {
      requestContext.setQueryParam(
        "window[seconds]",
        ObjectSerializer.serialize(windowSeconds, "number", "int64"),
        ""
      );
    }
    if (filterTags !== undefined) {
      requestContext.setQueryParam(
        "filter[tags]",
        ObjectSerializer.serialize(filterTags, "string", ""),
        ""
      );
    }
    if (filterMatch !== undefined) {
      requestContext.setQueryParam(
        "filter[match]",
        ObjectSerializer.serialize(filterMatch, "string", ""),
        ""
      );
    }
    if (filterIncludeTagValues !== undefined) {
      requestContext.setQueryParam(
        "filter[include_tag_values]",
        ObjectSerializer.serialize(filterIncludeTagValues, "boolean", ""),
        ""
      );
    }
    if (filterAllowPartial !== undefined) {
      requestContext.setQueryParam(
        "filter[allow_partial]",
        ObjectSerializer.serialize(filterAllowPartial, "boolean", ""),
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listVolumesByMetricName(
    metricName: string,
    windowSeconds?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "listVolumesByMetricName");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/volumes".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.listVolumesByMetricName")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (windowSeconds !== undefined) {
      requestContext.setQueryParam(
        "window[seconds]",
        ObjectSerializer.serialize(windowSeconds, "number", "int64"),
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

  public async queryScalarData(
    body: ScalarFormulaQueryRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "queryScalarData");
    }

    // Path Params
    const localVarPath = "/api/v2/query/scalar";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.queryScalarData")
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
      ObjectSerializer.serialize(body, "ScalarFormulaQueryRequest", ""),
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

  public async queryTimeseriesData(
    body: TimeseriesFormulaQueryRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "queryTimeseriesData");
    }

    // Path Params
    const localVarPath = "/api/v2/query/timeseries";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.queryTimeseriesData")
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
      ObjectSerializer.serialize(body, "TimeseriesFormulaQueryRequest", ""),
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

  public async reorderTagIndexingRules(
    body: TagIndexingRuleOrderRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "reorderTagIndexingRules");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-indexing-rules/order";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.reorderTagIndexingRules")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "*/*");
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
      ObjectSerializer.serialize(body, "TagIndexingRuleOrderRequest", ""),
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

  public async submitMetrics(
    body: MetricPayload,
    contentEncoding?: MetricContentEncoding,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "submitMetrics");
    }

    // Path Params
    const localVarPath = "/api/v2/series";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.submitMetrics")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Header Params
    if (contentEncoding !== undefined) {
      requestContext.setHeaderParam(
        "Content-Encoding",
        ObjectSerializer.serialize(contentEncoding, "MetricContentEncoding", "")
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "MetricPayload", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, ["apiKeyAuth"]);

    return requestContext;
  }

  public async updateDerivedMetric(
    metricName: string,
    body: DerivedMetricCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "updateDerivedMetric");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateDerivedMetric");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/derived-metrics/{metric_name}".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.updateDerivedMetric")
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
      ObjectSerializer.serialize(body, "DerivedMetricCreateRequest", ""),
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

  public async updateMetricPercentileAggregations(
    metricName: string,
    body: MetricPercentileAggregationRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError(
        "metricName",
        "updateMetricPercentileAggregations"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateMetricPercentileAggregations");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/percentile-aggregations".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.updateMetricPercentileAggregations")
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
      ObjectSerializer.serialize(
        body,
        "MetricPercentileAggregationRequest",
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
    ]);

    return requestContext;
  }

  public async updateTagAggregationRule(
    id: string,
    body: MetricTagAggregationRuleUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateTagAggregationRule'");
    if (!_config.unstableOperations["v2.updateTagAggregationRule"]) {
      throw new Error(
        "Unstable operation 'updateTagAggregationRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateTagAggregationRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateTagAggregationRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-aggregation-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.updateTagAggregationRule")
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
        "MetricTagAggregationRuleUpdateRequest",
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

  public async updateTagConfiguration(
    metricName: string,
    body: MetricTagConfigurationUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "updateTagConfiguration");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateTagConfiguration");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/{metric_name}/tags".replace(
      "{metric_name}",
      encodeURIComponent(String(metricName))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.updateTagConfiguration")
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
        "MetricTagConfigurationUpdateRequest",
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

  public async updateTagIndexingRule(
    id: string,
    body: TagIndexingRuleUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateTagIndexingRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateTagIndexingRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/tag-indexing-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.updateTagIndexingRule")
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
      ObjectSerializer.serialize(body, "TagIndexingRuleUpdateRequest", ""),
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

  public async updateTagIndexingRuleExemption(
    metricName: string,
    body: TagIndexingRuleExemptionUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateTagIndexingRuleExemption'");
    if (!_config.unstableOperations["v2.updateTagIndexingRuleExemption"]) {
      throw new Error(
        "Unstable operation 'updateTagIndexingRuleExemption' is disabled"
      );
    }

    // verify required parameter 'metricName' is not null or undefined
    if (metricName === null || metricName === undefined) {
      throw new RequiredError("metricName", "updateTagIndexingRuleExemption");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateTagIndexingRuleExemption");
    }

    // Path Params
    const localVarPath =
      "/api/v2/metrics/{metric_name}/tag-indexing-rule-exemptions".replace(
        "{metric_name}",
        encodeURIComponent(String(metricName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsApi.updateTagIndexingRuleExemption")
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
      ObjectSerializer.serialize(
        body,
        "TagIndexingRuleExemptionUpdateRequest",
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

export class MetricsApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createDerivedMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createDerivedMetric(
    response: ResponseContext
  ): Promise<DerivedMetricResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: DerivedMetricResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DerivedMetricResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DerivedMetricResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409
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
      const body: DerivedMetricResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DerivedMetricResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DerivedMetricResponse;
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
   * @params response Response returned by the server for a request to createHistoricalMetricsConfiguration
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createHistoricalMetricsConfiguration(
    response: ResponseContext
  ): Promise<HistoricalMetricsConfigurationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200 || response.httpStatusCode === 201) {
      const body: HistoricalMetricsConfigurationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "HistoricalMetricsConfigurationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HistoricalMetricsConfigurationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 404 ||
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
      const body: HistoricalMetricsConfigurationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "HistoricalMetricsConfigurationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HistoricalMetricsConfigurationResponse;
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
   * @params response Response returned by the server for a request to createTagAggregationRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createTagAggregationRule(
    response: ResponseContext
  ): Promise<MetricTagAggregationRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: MetricTagAggregationRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleMutationResponse;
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
      const body: MetricTagAggregationRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleMutationResponse;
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
   * @params response Response returned by the server for a request to createTagConfiguration
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createTagConfiguration(
    response: ResponseContext
  ): Promise<MetricTagConfigurationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: MetricTagConfigurationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagConfigurationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagConfigurationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 409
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
      const body: MetricTagConfigurationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagConfigurationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagConfigurationResponse;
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
   * @params response Response returned by the server for a request to createTagIndexingRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createTagIndexingRule(
    response: ResponseContext
  ): Promise<TagIndexingRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: TagIndexingRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: TagIndexingRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRuleResponse;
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
   * @params response Response returned by the server for a request to createTagIndexingRuleExemption
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createTagIndexingRuleExemption(
    response: ResponseContext
  ): Promise<TagIndexingRuleExemptionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: TagIndexingRuleExemptionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: TagIndexingRuleExemptionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionResponse;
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
   * @params response Response returned by the server for a request to deleteDerivedMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteDerivedMetric(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 400) {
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
   * @params response Response returned by the server for a request to deleteHistoricalMetricsConfiguration
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteHistoricalMetricsConfiguration(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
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
   * @params response Response returned by the server for a request to deleteMetricPercentileAggregations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteMetricPercentileAggregations(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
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
   * @params response Response returned by the server for a request to deleteTagAggregationRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteTagAggregationRule(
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
   * @params response Response returned by the server for a request to deleteTagConfiguration
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteTagConfiguration(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (response.httpStatusCode === 403 || response.httpStatusCode === 404) {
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
   * @params response Response returned by the server for a request to deleteTagIndexingRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteTagIndexingRule(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
   * @params response Response returned by the server for a request to deleteTagIndexingRuleExemption
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteTagIndexingRuleExemption(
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
   * @params response Response returned by the server for a request to estimateMetricsOutputSeries
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async estimateMetricsOutputSeries(
    response: ResponseContext
  ): Promise<MetricEstimateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricEstimateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricEstimateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricEstimateResponse;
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
      const body: MetricEstimateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricEstimateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricEstimateResponse;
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
   * @params response Response returned by the server for a request to getDerivedMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getDerivedMetric(
    response: ResponseContext
  ): Promise<DerivedMetricResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DerivedMetricResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DerivedMetricResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DerivedMetricResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 404) {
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
      const body: DerivedMetricResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DerivedMetricResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DerivedMetricResponse;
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
   * @params response Response returned by the server for a request to getHistoricalMetricsConfiguration
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getHistoricalMetricsConfiguration(
    response: ResponseContext
  ): Promise<HistoricalMetricsConfigurationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: HistoricalMetricsConfigurationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "HistoricalMetricsConfigurationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HistoricalMetricsConfigurationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
      const body: HistoricalMetricsConfigurationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "HistoricalMetricsConfigurationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HistoricalMetricsConfigurationResponse;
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
   * @params response Response returned by the server for a request to getMetricPercentileAggregations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getMetricPercentileAggregations(
    response: ResponseContext
  ): Promise<MetricPercentileAggregationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricPercentileAggregationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricPercentileAggregationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricPercentileAggregationResponse;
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
      const body: MetricPercentileAggregationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricPercentileAggregationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricPercentileAggregationResponse;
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
   * @params response Response returned by the server for a request to getMetricTagCardinalityDetails
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getMetricTagCardinalityDetails(
    response: ResponseContext
  ): Promise<MetricTagCardinalitiesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagCardinalitiesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagCardinalitiesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagCardinalitiesResponse;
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
      const body: MetricTagCardinalitiesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagCardinalitiesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagCardinalitiesResponse;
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
   * @params response Response returned by the server for a request to getTagAggregationRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getTagAggregationRule(
    response: ResponseContext
  ): Promise<MetricTagAggregationRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagAggregationRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleResponse;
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
      const body: MetricTagAggregationRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleResponse;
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
   * @params response Response returned by the server for a request to getTagIndexingRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getTagIndexingRule(
    response: ResponseContext
  ): Promise<TagIndexingRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRuleResponse;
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
      const body: TagIndexingRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRuleResponse;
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
   * @params response Response returned by the server for a request to getTagIndexingRuleExemption
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getTagIndexingRuleExemption(
    response: ResponseContext
  ): Promise<TagIndexingRuleExemptionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRuleExemptionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionResponse;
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
      const body: TagIndexingRuleExemptionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionResponse;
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
   * @params response Response returned by the server for a request to listActiveMetricConfigurations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listActiveMetricConfigurations(
    response: ResponseContext
  ): Promise<MetricSuggestedTagsAndAggregationsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricSuggestedTagsAndAggregationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricSuggestedTagsAndAggregationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricSuggestedTagsAndAggregationsResponse;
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
      const body: MetricSuggestedTagsAndAggregationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricSuggestedTagsAndAggregationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricSuggestedTagsAndAggregationsResponse;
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
   * @params response Response returned by the server for a request to listMetricAssets
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetricAssets(
    response: ResponseContext
  ): Promise<MetricAssetsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAssetsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricAssetsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricAssetsResponse;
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
      const body: MetricAssetsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricAssetsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricAssetsResponse;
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
   * @params response Response returned by the server for a request to listMetricMetadata
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetricMetadata(
    response: ResponseContext
  ): Promise<MetricMetadataListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricMetadataListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricMetadataListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricMetadataListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: MetricMetadataListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricMetadataListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricMetadataListResponse;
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
   * @params response Response returned by the server for a request to listMetricTagAggregationEstimates
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listMetricTagAggregationEstimates(
    response: ResponseContext
  ): Promise<MetricTagAggregationEstimateListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagAggregationEstimateListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationEstimateListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationEstimateListResponse;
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
      const body: MetricTagAggregationEstimateListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationEstimateListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationEstimateListResponse;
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
   * @params response Response returned by the server for a request to listTagAggregationRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagAggregationRules(
    response: ResponseContext
  ): Promise<MetricTagAggregationRuleListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagAggregationRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleListResponse;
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
      const body: MetricTagAggregationRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleListResponse;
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
   * @params response Response returned by the server for a request to listTagConfigurationByName
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagConfigurationByName(
    response: ResponseContext
  ): Promise<MetricTagConfigurationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagConfigurationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagConfigurationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagConfigurationResponse;
      return body;
    }
    if (response.httpStatusCode === 403 || response.httpStatusCode === 404) {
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
      const body: MetricTagConfigurationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagConfigurationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagConfigurationResponse;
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
   * @params response Response returned by the server for a request to listTagConfigurations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagConfigurations(
    response: ResponseContext
  ): Promise<MetricsAndMetricTagConfigurationsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricsAndMetricTagConfigurationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricsAndMetricTagConfigurationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricsAndMetricTagConfigurationsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 410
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
      const body: MetricsAndMetricTagConfigurationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricsAndMetricTagConfigurationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricsAndMetricTagConfigurationsResponse;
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
   * @params response Response returned by the server for a request to listTagIndexingRuleExemptions
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagIndexingRuleExemptions(
    response: ResponseContext
  ): Promise<TagIndexingRuleExemptionsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRuleExemptionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: TagIndexingRuleExemptionsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionsResponse;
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
   * @params response Response returned by the server for a request to listTagIndexingRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagIndexingRules(
    response: ResponseContext
  ): Promise<TagIndexingRulesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRulesResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: TagIndexingRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRulesResponse;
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
   * @params response Response returned by the server for a request to listTagIndexingRulesForMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagIndexingRulesForMetric(
    response: ResponseContext
  ): Promise<TagIndexingRulesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRulesResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: TagIndexingRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRulesResponse;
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
   * @params response Response returned by the server for a request to listTagsByMetricName
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTagsByMetricName(
    response: ResponseContext
  ): Promise<MetricAllTagsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAllTagsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricAllTagsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricAllTagsResponse;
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
      const body: MetricAllTagsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricAllTagsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricAllTagsResponse;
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
   * @params response Response returned by the server for a request to listVolumesByMetricName
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listVolumesByMetricName(
    response: ResponseContext
  ): Promise<MetricVolumesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricVolumesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricVolumesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricVolumesResponse;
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
      const body: MetricVolumesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricVolumesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricVolumesResponse;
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
   * @params response Response returned by the server for a request to queryScalarData
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async queryScalarData(
    response: ResponseContext
  ): Promise<ScalarFormulaQueryResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ScalarFormulaQueryResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ScalarFormulaQueryResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ScalarFormulaQueryResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403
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
      const body: ScalarFormulaQueryResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ScalarFormulaQueryResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ScalarFormulaQueryResponse;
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
   * @params response Response returned by the server for a request to queryTimeseriesData
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async queryTimeseriesData(
    response: ResponseContext
  ): Promise<TimeseriesFormulaQueryResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TimeseriesFormulaQueryResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TimeseriesFormulaQueryResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TimeseriesFormulaQueryResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403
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
      const body: TimeseriesFormulaQueryResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TimeseriesFormulaQueryResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TimeseriesFormulaQueryResponse;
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
   * @params response Response returned by the server for a request to reorderTagIndexingRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async reorderTagIndexingRules(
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
   * @params response Response returned by the server for a request to submitMetrics
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async submitMetrics(
    response: ResponseContext
  ): Promise<IntakePayloadAccepted> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: IntakePayloadAccepted = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IntakePayloadAccepted",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IntakePayloadAccepted;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 408 ||
      response.httpStatusCode === 413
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
      const body: IntakePayloadAccepted = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IntakePayloadAccepted",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IntakePayloadAccepted;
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
   * @params response Response returned by the server for a request to updateDerivedMetric
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateDerivedMetric(
    response: ResponseContext
  ): Promise<DerivedMetricResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DerivedMetricResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DerivedMetricResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DerivedMetricResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 404) {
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
      const body: DerivedMetricResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DerivedMetricResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DerivedMetricResponse;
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
   * @params response Response returned by the server for a request to updateMetricPercentileAggregations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateMetricPercentileAggregations(
    response: ResponseContext
  ): Promise<MetricPercentileAggregationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricPercentileAggregationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricPercentileAggregationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricPercentileAggregationResponse;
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
      const body: MetricPercentileAggregationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricPercentileAggregationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricPercentileAggregationResponse;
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
   * @params response Response returned by the server for a request to updateTagAggregationRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateTagAggregationRule(
    response: ResponseContext
  ): Promise<MetricTagAggregationRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagAggregationRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleMutationResponse;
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
    if (response.httpStatusCode === 409 || response.httpStatusCode === 429) {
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
      const body: MetricTagAggregationRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricTagAggregationRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricTagAggregationRuleMutationResponse;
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
   * @params response Response returned by the server for a request to updateTagConfiguration
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateTagConfiguration(
    response: ResponseContext
  ): Promise<MetricTagConfigurationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricTagConfigurationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagConfigurationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagConfigurationResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 422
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
      const body: MetricTagConfigurationResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "MetricTagConfigurationResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as MetricTagConfigurationResponse;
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
   * @params response Response returned by the server for a request to updateTagIndexingRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateTagIndexingRule(
    response: ResponseContext
  ): Promise<TagIndexingRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRuleResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
      const body: TagIndexingRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "TagIndexingRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as TagIndexingRuleResponse;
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
   * @params response Response returned by the server for a request to updateTagIndexingRuleExemption
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateTagIndexingRuleExemption(
    response: ResponseContext
  ): Promise<TagIndexingRuleExemptionResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: TagIndexingRuleExemptionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionResponse;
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
      const body: TagIndexingRuleExemptionResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "TagIndexingRuleExemptionResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as TagIndexingRuleExemptionResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface MetricsApiCreateDerivedMetricRequest {
  /**
   * @type DerivedMetricCreateRequest
   */
  body: DerivedMetricCreateRequest;
}

export interface MetricsApiCreateHistoricalMetricsConfigurationRequest {
  /**
   * @type HistoricalMetricsConfigurationCreateRequest
   */
  body: HistoricalMetricsConfigurationCreateRequest;
}

export interface MetricsApiCreateTagAggregationRuleRequest {
  /**
   * @type MetricTagAggregationRuleCreateRequest
   */
  body: MetricTagAggregationRuleCreateRequest;
}

export interface MetricsApiCreateTagConfigurationRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * @type MetricTagConfigurationCreateRequest
   */
  body: MetricTagConfigurationCreateRequest;
}

export interface MetricsApiCreateTagIndexingRuleRequest {
  /**
   * @type TagIndexingRuleCreateRequest
   */
  body: TagIndexingRuleCreateRequest;
}

export interface MetricsApiCreateTagIndexingRuleExemptionRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * @type TagIndexingRuleExemptionCreateRequest
   */
  body: TagIndexingRuleExemptionCreateRequest;
}

export interface MetricsApiDeleteDerivedMetricRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiDeleteHistoricalMetricsConfigurationRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiDeleteMetricPercentileAggregationsRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiDeleteTagAggregationRuleRequest {
  /**
   * Tag aggregation rule ID.
   * @type string
   */
  id: string;
}

export interface MetricsApiDeleteTagConfigurationRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiDeleteTagIndexingRuleRequest {
  /**
   * ID of the tag indexing rule.
   * @type string
   */
  id: string;
}

export interface MetricsApiDeleteTagIndexingRuleExemptionRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiEstimateMetricsOutputSeriesRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * Comma-separated list of tag keys that the metric is configured to query with. For example: `filter[groups]=app,host`.
   * @type string
   */
  filterGroups?: string;
  /**
   * When `true`, `filter[groups]` is treated as an exclude list instead of an include list. Defaults to `false`.
   * @type boolean
   */
  filterExcludeTagsMode?: boolean;
  /**
   * The number of hours of look back (from now) to estimate cardinality with.
   * If unspecified, it defaults to 0 hours (the most recent data). Values below 0 return `400 Bad Request`.
   * @type number
   */
  filterHoursAgo?: number;
  /**
   * Deprecated. Number of aggregations has no impact on volume.
   * @type number
   */
  filterNumAggregations?: number;
  /**
   * Deprecated. This query parameter has no effect on the estimate.
   * @type boolean
   */
  filterPct?: boolean;
  /**
   * A window, in hours, from the look back to estimate cardinality with. The minimum and default is 1 hour.
   * Smaller values return `400 Bad Request`.
   * @type number
   */
  filterTimespanH?: number;
}

export interface MetricsApiGetDerivedMetricRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiGetHistoricalMetricsConfigurationRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiGetMetricPercentileAggregationsRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiGetMetricTagCardinalityDetailsRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiGetTagAggregationRuleRequest {
  /**
   * Tag aggregation rule ID.
   * @type string
   */
  id: string;
  /**
   * Offset of the first metric to return.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of metrics to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Search on the metric name. Use `*` as a wildcard:
   * - `foo*` matches names that start with `foo`.
   * - `*foo` matches names that end with `foo`.
   * - `foo` or `*foo*` matches names that contain `foo`.
   * @type string
   */
  filterSearch?: string;
}

export interface MetricsApiGetTagIndexingRuleRequest {
  /**
   * ID of the tag indexing rule.
   * @type string
   */
  id: string;
}

export interface MetricsApiGetTagIndexingRuleExemptionRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiListActiveMetricConfigurationsRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * The number of seconds of look back (from now).
   * Default value is 604,800 (1 week), and the minimum value is 14,400 (4 hours).
   * Values below the minimum return `400 Bad Request`.
   * @type Int64Input
   */
  windowSeconds?: Int64Input;
}

export interface MetricsApiListMetricAssetsRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiListMetricMetadataRequest {
  /**
   * Comma-separated list of metric names, at most 50 distinct names of up to 350 characters each, and at most
   * 17,549 characters in total. Duplicate names are removed before counting, and results keep the order of each
   * name's first occurrence. A name that isn't a valid metric name is treated like any other metric that doesn't
   * exist: it's left out of `data` rather than failing the request.
   * @type string
   */
  filterMetricName: string;
}

export interface MetricsApiListMetricTagAggregationEstimatesRequest {
  /**
   * Comma-separated list of metric names to estimate, at most 10 distinct names.
   * @type string
   */
  filterMetricName: string;
}

export interface MetricsApiListTagConfigurationByNameRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiListTagConfigurationsRequest {
  /**
   * Only return custom metrics that have been configured (`true`) or not configured (`false`) with Metrics Without Limits.
   * @type boolean
   */
  filterConfigured?: boolean;
  /**
   * Only return metrics that are eligible (`true`) or ineligible (`false`) for configuration with Metrics Without Limits.
   * @type boolean
   */
  filterIsConfigurable?: boolean;
  /**
   * Only return custom metrics (`true`) or standard metrics (`false`).
   * @type boolean
   */
  filterIsCustom?: boolean;
  /**
   * Only return metrics that have the given tag key(s) in their Metrics Without Limits configuration (included or excluded).
   * @type string
   */
  filterTagsConfigured?: string;
  /**
   * Only return metrics of the given metric type. If omitted, metrics of all types are returned.
   * `distribution` also matches OpenTelemetry histograms; use `exponential_histogram` or `explicit_histogram`
   * to return only one kind of OpenTelemetry histogram.
   * @type MetricTagConfigurationMetricTypeCategory
   */
  filterMetricType?: MetricTagConfigurationMetricTypeCategory;
  /**
   * Only return distribution metrics that have percentile aggregations enabled (true) or disabled (false).
   * @type boolean
   */
  filterIncludePercentiles?: boolean;
  /**
   * Only return metrics that have been queried (true) or not queried (false) in the look back window. Set the window with `filter[queried][window][seconds]`; if omitted, a default window is used.
   * @type boolean
   */
  filterQueried?: boolean;
  /**
   * The look-back window for `filter[queried]`, in seconds. You must also set `filter[queried]`, or the request returns a 400 error. The default value is 2,592,000 seconds (30 days), the maximum value is 15,552,000 seconds (180 days), and the minimum value is 0. With `0`, the window ends now, so `filter[queried]=true` returns almost no metrics and `filter[queried]=false` returns all metrics. For example: `filter[queried]=true&filter[queried][window][seconds]=604800`.
   * @type Int64Input
   */
  filterQueriedWindowSeconds?: Int64Input;
  /**
   * Only return metrics that were submitted with tags matching this expression. You can use AND, OR, IN, and wildcards. For example: `filter[tags]=env IN (staging,test) AND service:web*`.
   * @type string
   */
  filterTags?: string;
  /**
   * Only return metrics that are used in at least one dashboard, monitor, notebook, or SLO.
   * @type boolean
   */
  filterRelatedAssets?: boolean;
  /**
   * Only return metrics whose name matches this value.
   * A value without `*` matches metric names that contain it, ignoring case (for example, `http.request`
   * matches `app.HTTP.request.count`). A full metric name also matches longer names that contain it.
   * `*` is a wildcard that can appear anywhere and more than once, and these patterns also ignore case:
   * `*.request.count` matches names that end with `.request.count`, and `app.*.count` matches names that
   * start with `app.` and end with `.count`. The exception is a value whose only `*` is at the end (for
   * example, `http.request*`): it matches names that start with that text and is case-sensitive.
   * Spaces are treated as `*`. Only one value is accepted; repeating the parameter returns
   * `400 Bad Request`. Allowed characters are letters, digits, `_`, `.`, `*`, and spaces. Surrounding spaces
   * are ignored, and an empty or spaces-only value is ignored. The value can be at most 200 characters (the
   * longest metric name); a longer value returns `400 Bad Request`.
   * @type string
   */
  filterMetricsId?: string;
  /**
   * Only return metrics that have historical metrics ingestion enabled (`true`) or not enabled (`false`).
   * @type boolean
   */
  filterHistoricalMetrics?: boolean;
  /**
   * Include related resources in the response. Set to `metric_volumes` to include indexed and ingested volume counts for each metric.
   * @type string
   */
  include?: string;
  /**
   * Sort results by metric volume. Prefix a key with `-` for descending order. Supported keys: `metric_volumes.indexed_volume`, `metric_volumes.ingested_volume`, `metric_volumes.indexed_volume_delta`, `metric_volumes.ingested_volume_delta`. Requires a paginated request (`page[size]` or `page[cursor]`).
   * @type string
   */
  sort?: string;
  /**
   * Only return metrics that have been actively reporting in this window. The default value is 3,600 seconds (1 hour), the maximum value is 5,184,000 seconds (60 days), and the minimum value is 0. With `0`, the API returns only metrics that reported in the last few minutes.
   * @type Int64Input
   */
  windowSeconds?: Int64Input;
  /**
   * Maximum number of results per page. Always send it: without `page[size]` or `page[cursor]`, the response
   * is not paginated and is capped at 250,000 metrics by default, with no indication when results are left
   * out. Send `page[size]` on the first request to opt in to pagination. On subsequent requests, send
   * `page[cursor]` set to the value of `meta.pagination.next_cursor` from the previous response. To retain a
   * custom page size, include `page[size]` on every request. The default value is 10000, the maximum value is
   * 10000, and the minimum value is 1.
   * @type number
   */
  pageSize?: number;
  /**
   * Cursor for pagination. Use `page[size]` to opt-in to pagination and get the first page; for subsequent pages, use the value from `meta.pagination.next_cursor` in the response. Pagination is complete when `next_cursor` is null.
   * An expired cursor returns `410 Gone`; restart from the first page without `page[cursor]`.
   * @type string
   */
  pageCursor?: string;
}

export interface MetricsApiListTagIndexingRuleExemptionsRequest {
  /**
   * Filter exemptions to metrics whose names start with this literal prefix.
   * Matching is case-sensitive. Wildcard characters are treated literally.
   * @type string
   */
  filterMetricPrefix?: string;
  /**
   * Filter exemptions by whether they are safe to remove. An exemption is considered safe when a fresh, usable
   * estimate indicates that removing it would not increase indexed volume and would not drop tags used to query
   * the metric in monitors, dashboards, notebooks, or SLOs. Set to `true` to return safe-to-remove exemptions,
   * or `false` to return all other exemptions, including those with unavailable or stale estimates.
   * @type boolean
   */
  filterSafe?: boolean;
  /**
   * Filter exemptions to metrics matched by the tag indexing rule with this UUID.
   * @type string
   */
  filterTagIndexingRuleId?: string;
  /**
   * Sort field. Prefix the field with `-` for descending order. The default is `estimated_change_in_volume` in ascending order, with the largest reductions (most negative values) first.
   * @type TagIndexingRuleExemptionSort
   */
  sort?: TagIndexingRuleExemptionSort;
  /**
   * Maximum number of results per page. Defaults to 10000; accepts values from 1 to 10000. If
   * `meta.pagination.next_cursor` is non-null, request the next page by passing that value as `page[cursor]`.
   * Continue until `next_cursor` is null.
   * @type number
   */
  pageSize?: number;
  /**
   * Cursor for pagination. Use `page[size]` to opt-in to pagination and get the first page; for subsequent pages, use the value from `meta.pagination.next_cursor` in the response. Pagination is complete when `next_cursor` is null.
   * @type string
   */
  pageCursor?: string;
}

export interface MetricsApiListTagIndexingRulesRequest {
  /**
   * Page size (1–1000, default 100).
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Page offset from the start of the list (default 0).
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Substring filter on rule name.
   * @type string
   */
  search?: string;
}

export interface MetricsApiListTagIndexingRulesForMetricRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
}

export interface MetricsApiListTagsByMetricNameRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * The number of seconds of look back (from now) to query for tag data.
   * Default value is 14400 (4 hours), minimum value is 14400 (4 hours).
   * If you send a value below 14400, the request still succeeds, but the API uses 14400 (4 hours) instead
   * of your value.
   * @type Int64Input
   */
  windowSeconds?: Int64Input;
  /**
   * Filter results to tags from data points that have the specified tags.
   * For example, `filter[tags]=env:staging,host:123` returns tags only from data points with both `env:staging` and `host:123`.
   * @type string
   */
  filterTags?: string;
  /**
   * Filter returned tags to those matching a substring.
   * For example, `filter[match]=env` returns tags like `env:prod`, `environment:staging`, etc.
   * @type string
   */
  filterMatch?: string;
  /**
   * Whether to include tag values in the response.
   * Defaults to true.
   * @type boolean
   */
  filterIncludeTagValues?: boolean;
  /**
   * Whether to allow partial results.
   * Defaults to false.
   * @type boolean
   */
  filterAllowPartial?: boolean;
  /**
   * Maximum number of results to return.
   * @type number
   */
  pageLimit?: number;
}

export interface MetricsApiListVolumesByMetricNameRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * The number of seconds of look back (from now).
   * Default value is 3,600 (1 hour), maximum value is 2,592,000 (1 month).
   * @type Int64Input
   */
  windowSeconds?: Int64Input;
}

export interface MetricsApiQueryScalarDataRequest {
  /**
   * @type ScalarFormulaQueryRequest
   */
  body: ScalarFormulaQueryRequest;
}

export interface MetricsApiQueryTimeseriesDataRequest {
  /**
   * @type TimeseriesFormulaQueryRequest
   */
  body: TimeseriesFormulaQueryRequest;
}

export interface MetricsApiReorderTagIndexingRulesRequest {
  /**
   * @type TagIndexingRuleOrderRequest
   */
  body: TagIndexingRuleOrderRequest;
}

export interface MetricsApiSubmitMetricsRequest {
  /**
   * @type MetricPayload
   */
  body: MetricPayload;
  /**
   * HTTP header used to compress the media-type.
   * @type MetricContentEncoding
   */
  contentEncoding?: MetricContentEncoding;
}

export interface MetricsApiUpdateDerivedMetricRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * @type DerivedMetricCreateRequest
   */
  body: DerivedMetricCreateRequest;
}

export interface MetricsApiUpdateMetricPercentileAggregationsRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * @type MetricPercentileAggregationRequest
   */
  body: MetricPercentileAggregationRequest;
}

export interface MetricsApiUpdateTagAggregationRuleRequest {
  /**
   * Tag aggregation rule ID.
   * @type string
   */
  id: string;
  /**
   * @type MetricTagAggregationRuleUpdateRequest
   */
  body: MetricTagAggregationRuleUpdateRequest;
}

export interface MetricsApiUpdateTagConfigurationRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * @type MetricTagConfigurationUpdateRequest
   */
  body: MetricTagConfigurationUpdateRequest;
}

export interface MetricsApiUpdateTagIndexingRuleRequest {
  /**
   * ID of the tag indexing rule.
   * @type string
   */
  id: string;
  /**
   * @type TagIndexingRuleUpdateRequest
   */
  body: TagIndexingRuleUpdateRequest;
}

export interface MetricsApiUpdateTagIndexingRuleExemptionRequest {
  /**
   * The name of the metric.
   * @type string
   */
  metricName: string;
  /**
   * @type TagIndexingRuleExemptionUpdateRequest
   */
  body: TagIndexingRuleExemptionUpdateRequest;
}

export class MetricsApi {
  private requestFactory: MetricsApiRequestFactory;
  private responseProcessor: MetricsApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: MetricsApiRequestFactory,
    responseProcessor?: MetricsApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new MetricsApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new MetricsApiResponseProcessor(configuration);
  }

  /**
   * Create a derived metric for the org. The metric name is supplied as the resource `id`,
   * and the `definition` sets the formula and the queries the formula is computed from.
   * Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public createDerivedMetric(
    param: MetricsApiCreateDerivedMetricRequest,
    options?: Configuration
  ): Promise<DerivedMetricResponse> {
    const requestContextPromise = this.requestFactory.createDerivedMetric(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createDerivedMetric(responseContext);
        });
    });
  }

  /**
   * Enable historical metrics ingestion for a metric. Idempotent:
   * enabling an already-enabled metric returns 200 instead of 201. Not supported for
   * distribution metrics, metrics with an existing tag configuration, or most standard
   * (non-custom) metrics.
   * @param param The request object
   */
  public createHistoricalMetricsConfiguration(
    param: MetricsApiCreateHistoricalMetricsConfigurationRequest,
    options?: Configuration
  ): Promise<HistoricalMetricsConfigurationResponse> {
    const requestContextPromise =
      this.requestFactory.createHistoricalMetricsConfiguration(
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createHistoricalMetricsConfiguration(
            responseContext
          );
        });
    });
  }

  /**
   * Create one tag aggregation rule. Each metric's tags are copied from its tag configuration.
   * Metrics without a tag configuration, and metrics that are not distributions or rates submitted through the Datadog Agent, are skipped and counted in the response. The request fails when every metric is skipped.
   * @param param The request object
   */
  public createTagAggregationRule(
    param: MetricsApiCreateTagAggregationRuleRequest,
    options?: Configuration
  ): Promise<MetricTagAggregationRuleMutationResponse> {
    const requestContextPromise = this.requestFactory.createTagAggregationRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createTagAggregationRule(
            responseContext
          );
        });
    });
  }

  /**
   * Define queryable tag keys for an existing count, gauge, rate, distribution, or native histogram metric.
   * Distribution and native histogram metrics support percentile aggregations. By setting `exclude_tags_mode`
   * to true, the behavior is changed from an allow-list to a deny-list, and tags in the defined list are
   * not queryable. Can only be used with application keys of users with the `Manage Tags for Metrics`
   * permission.
   * @param param The request object
   */
  public createTagConfiguration(
    param: MetricsApiCreateTagConfigurationRequest,
    options?: Configuration
  ): Promise<MetricTagConfigurationResponse> {
    const requestContextPromise = this.requestFactory.createTagConfiguration(
      param.metricName,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createTagConfiguration(responseContext);
        });
    });
  }

  /**
   * Create a tag indexing rule for the org. `rule_order` is assigned server-side as max+1
   * among existing rules; use the reorder endpoint to change the evaluation order.
   * Every rule that matches a metric applies, in `rule_order`; a rule with
   * `override_previous_rules` set to `false` (merge) adds to the tags configured by earlier
   * rules, and a rule with `override_previous_rules` set to `true` replaces them.
   * Requires the `Manage Tags for Metrics` permission.
   *
   * Limits:
   * - An org can have at most 1,000 active tag indexing rules. Creating a rule when the org
   *   already has 1,000 active rules returns a 403 error with the title
   *   `Tag indexing rule limit reached`.
   * - Tag indexing rules are unavailable for orgs with more than 700,000 custom metrics;
   *   requests from those orgs return a 403 error with the title `Tag indexing rules unavailable`.
   * - `name` can be at most 200 characters, and `metric_name_matches` can contain at most
   *   50 patterns of at most 200 characters each. Requests that exceed these limits return a
   *   400 error.
   * @param param The request object
   */
  public createTagIndexingRule(
    param: MetricsApiCreateTagIndexingRuleRequest,
    options?: Configuration
  ): Promise<TagIndexingRuleResponse> {
    const requestContextPromise = this.requestFactory.createTagIndexingRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createTagIndexingRule(responseContext);
        });
    });
  }

  /**
   * Exempt a metric from all tag indexing rules. The response includes the created
   * exemption resource. Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public createTagIndexingRuleExemption(
    param: MetricsApiCreateTagIndexingRuleExemptionRequest,
    options?: Configuration
  ): Promise<TagIndexingRuleExemptionResponse> {
    const requestContextPromise =
      this.requestFactory.createTagIndexingRuleExemption(
        param.metricName,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createTagIndexingRuleExemption(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a derived metric by name. Idempotent: returns 204 regardless of whether the derived
   * metric existed. Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public deleteDerivedMetric(
    param: MetricsApiDeleteDerivedMetricRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteDerivedMetric(
      param.metricName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteDerivedMetric(responseContext);
        });
    });
  }

  /**
   * Disable historical metrics ingestion for a metric. Idempotent: always returns 204,
   * whether or not the configuration existed or the metric itself still exists, so that
   * Terraform destroy succeeds for a metric removed out-of-band.
   * @param param The request object
   */
  public deleteHistoricalMetricsConfiguration(
    param: MetricsApiDeleteHistoricalMetricsConfigurationRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteHistoricalMetricsConfiguration(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteHistoricalMetricsConfiguration(
            responseContext
          );
        });
    });
  }

  /**
   * Disable percentile aggregations for one metric without deleting the metric or its tag
   * configuration. Existing tag keys, allow-list or deny-list mode, and tag indexing rule
   * ownership are preserved. A tag configuration is not required or created.
   *
   * Returns `204 No Content` with an empty response body when disabling succeeds, when
   * percentiles are already disabled, when the metric or its distribution aggregation
   * configuration is missing or deleted, or when the metric is no longer a distribution metric.
   * Unlike PUT with `enabled: false`, DELETE treats a non-distribution metric as a successful
   * no-op. Derived and other ineligible distribution metrics are still rejected with `400 Bad Request`;
   * other failures are not treated as successful cleanup.
   *
   * Subsequent GET requests are eventually consistent and can temporarily contain the previous setting.
   * Errors use an `errors` array of strings.
   * Requires either the `metric_percentiles_write` or `metric_tags_write` permission.
   * Grant `metric_percentiles_write` alone for least-privilege percentile management
   * without metric tag write access.
   * @param param The request object
   */
  public deleteMetricPercentileAggregations(
    param: MetricsApiDeleteMetricPercentileAggregationsRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteMetricPercentileAggregations(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteMetricPercentileAggregations(
            responseContext
          );
        });
    });
  }

  /**
   * Delete one tag aggregation rule.
   * @param param The request object
   */
  public deleteTagAggregationRule(
    param: MetricsApiDeleteTagAggregationRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteTagAggregationRule(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteTagAggregationRule(
            responseContext
          );
        });
    });
  }

  /**
   * Deletes a metric's tag configuration. Can only be used with application
   * keys from users with the `Manage Tags for Metrics` permission.
   * Note: This operation is irreversible.
   * @param param The request object
   */
  public deleteTagConfiguration(
    param: MetricsApiDeleteTagConfigurationRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteTagConfiguration(
      param.metricName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteTagConfiguration(responseContext);
        });
    });
  }

  /**
   * Soft-delete a tag indexing rule. Idempotent: returns 204 whether the rule existed or was already deleted.
   * Remaining rules in the org are automatically re-sequenced to keep `rule_order` dense and 1-based.
   * Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public deleteTagIndexingRule(
    param: MetricsApiDeleteTagIndexingRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteTagIndexingRule(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteTagIndexingRule(responseContext);
        });
    });
  }

  /**
   * Remove a metric's exemption from tag indexing rules. Idempotent: returns 204 whether or not
   * an exemption existed. Any associated legacy tag configuration record is also removed.
   * Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public deleteTagIndexingRuleExemption(
    param: MetricsApiDeleteTagIndexingRuleExemptionRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteTagIndexingRuleExemption(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteTagIndexingRuleExemption(
            responseContext
          );
        });
    });
  }

  /**
   * Returns the estimated cardinality for a metric with a given tag, percentile and number of aggregations
   * configuration using Metrics without Limits&trade;.
   *
   * To compare current volumes across many metrics, use `GET /api/v2/metrics` with `include=metric_volumes`
   * instead of calling this endpoint for each metric.
   *
   * A `404 Not Found` response means that no metric with this name exists in your organization. A
   * `400 Bad Request` response means that a query parameter is invalid, or that the metric has no data in the
   * queried window. For no data, the error message says so and names the window that was queried, which can
   * differ from the requested one.
   * @param param The request object
   */
  public estimateMetricsOutputSeries(
    param: MetricsApiEstimateMetricsOutputSeriesRequest,
    options?: Configuration
  ): Promise<MetricEstimateResponse> {
    const requestContextPromise =
      this.requestFactory.estimateMetricsOutputSeries(
        param.metricName,
        param.filterGroups,
        param.filterExcludeTagsMode,
        param.filterHoursAgo,
        param.filterNumAggregations,
        param.filterPct,
        param.filterTimespanH,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.estimateMetricsOutputSeries(
            responseContext
          );
        });
    });
  }

  /**
   * Get the definition of a derived metric by name.
   * @param param The request object
   */
  public getDerivedMetric(
    param: MetricsApiGetDerivedMetricRequest,
    options?: Configuration
  ): Promise<DerivedMetricResponse> {
    const requestContextPromise = this.requestFactory.getDerivedMetric(
      param.metricName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getDerivedMetric(responseContext);
        });
    });
  }

  /**
   * Get the historical metrics ingestion configuration for a metric. Existence of the
   * resource means historical metrics ingestion is enabled; returns 404 when it is not
   * enabled for the metric.
   * @param param The request object
   */
  public getHistoricalMetricsConfiguration(
    param: MetricsApiGetHistoricalMetricsConfigurationRequest,
    options?: Configuration
  ): Promise<HistoricalMetricsConfigurationResponse> {
    const requestContextPromise =
      this.requestFactory.getHistoricalMetricsConfiguration(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getHistoricalMetricsConfiguration(
            responseContext
          );
        });
    });
  }

  /**
   * Get the percentile aggregation setting for one distribution metric.
   * A tag configuration is not required. A distribution metric with disabled percentile
   * aggregations returns `200 OK` with `enabled: false`, not `404 Not Found`.
   *
   * Returns `404 Not Found` if the metric or its distribution aggregation configuration is
   * missing or deleted, or if the metric is no longer a distribution metric.
   * Reads are eventually consistent: after a PUT or DELETE, this response can temporarily
   * contain the previous setting.
   *
   * Errors use an `errors` array of strings.
   * Requires the `metrics_read` permission.
   * @param param The request object
   */
  public getMetricPercentileAggregations(
    param: MetricsApiGetMetricPercentileAggregationsRequest,
    options?: Configuration
  ): Promise<MetricPercentileAggregationResponse> {
    const requestContextPromise =
      this.requestFactory.getMetricPercentileAggregations(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getMetricPercentileAggregations(
            responseContext
          );
        });
    });
  }

  /**
   * Returns the cardinality details of tags for a specific metric.
   * @param param The request object
   */
  public getMetricTagCardinalityDetails(
    param: MetricsApiGetMetricTagCardinalityDetailsRequest,
    options?: Configuration
  ): Promise<MetricTagCardinalitiesResponse> {
    const requestContextPromise =
      this.requestFactory.getMetricTagCardinalityDetails(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getMetricTagCardinalityDetails(
            responseContext
          );
        });
    });
  }

  /**
   * Get one tag aggregation rule: a page of its metrics, with the rule in meta.
   * @param param The request object
   */
  public getTagAggregationRule(
    param: MetricsApiGetTagAggregationRuleRequest,
    options?: Configuration
  ): Promise<MetricTagAggregationRuleResponse> {
    const requestContextPromise = this.requestFactory.getTagAggregationRule(
      param.id,
      param.pageOffset,
      param.pageLimit,
      param.filterSearch,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getTagAggregationRule(responseContext);
        });
    });
  }

  /**
   * Get a single tag indexing rule by its UUID.
   * @param param The request object
   */
  public getTagIndexingRule(
    param: MetricsApiGetTagIndexingRuleRequest,
    options?: Configuration
  ): Promise<TagIndexingRuleResponse> {
    const requestContextPromise = this.requestFactory.getTagIndexingRule(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getTagIndexingRule(responseContext);
        });
    });
  }

  /**
   * Returns why a metric is excluded from tag indexing rules.
   * Returns 200 with `kind=exemption` when an explicit exemption exists, 200 with
   * `kind=legacy_tag_configuration` when the metric has a legacy tag configuration acting as an
   * implicit exclusion, or 404 when neither applies.
   * @param param The request object
   */
  public getTagIndexingRuleExemption(
    param: MetricsApiGetTagIndexingRuleExemptionRequest,
    options?: Configuration
  ): Promise<TagIndexingRuleExemptionResponse> {
    const requestContextPromise =
      this.requestFactory.getTagIndexingRuleExemption(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getTagIndexingRuleExemption(
            responseContext
          );
        });
    });
  }

  /**
   * List tags and aggregations that are actively queried on dashboards, notebooks, monitors, the Metrics Explorer, and using the API for a given metric name.
   *
   * To find which of many metrics are queried or not queried, use `GET /api/v2/metrics` with `filter[queried]`
   * instead of calling this endpoint for each metric.
   * @param param The request object
   */
  public listActiveMetricConfigurations(
    param: MetricsApiListActiveMetricConfigurationsRequest,
    options?: Configuration
  ): Promise<MetricSuggestedTagsAndAggregationsResponse> {
    const requestContextPromise =
      this.requestFactory.listActiveMetricConfigurations(
        param.metricName,
        param.windowSeconds,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listActiveMetricConfigurations(
            responseContext
          );
        });
    });
  }

  /**
   * Returns dashboards, monitors, notebooks, and SLOs that a metric is stored in, if any.  Updated every 24 hours.
   * @param param The request object
   */
  public listMetricAssets(
    param: MetricsApiListMetricAssetsRequest,
    options?: Configuration
  ): Promise<MetricAssetsResponse> {
    const requestContextPromise = this.requestFactory.listMetricAssets(
      param.metricName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetricAssets(responseContext);
        });
    });
  }

  /**
   * Get metadata for up to 50 metrics in one request: type, description, units, StatsD interval, percentile and
   * historical metrics settings, how the metric is ingested, and the product that reports it.
   * Results are returned in the order the metrics were requested. Metrics that don't exist are left out of `data`,
   * and no not-found entry is returned. To find missing metrics, compare the returned `id` values with the names you
   * requested. If the service can't check which of the requested metrics belong to your organization, the whole
   * request fails with a server error instead of leaving metrics out; retry the request.
   * @param param The request object
   */
  public listMetricMetadata(
    param: MetricsApiListMetricMetadataRequest,
    options?: Configuration
  ): Promise<MetricMetadataListResponse> {
    const requestContextPromise = this.requestFactory.listMetricMetadata(
      param.filterMetricName,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetricMetadata(responseContext);
        });
    });
  }

  /**
   * Estimate the Ingested cardinality of metrics once Agent-side tag aggregation is applied, compared with their current Ingested cardinality.
   * The Agent aggregates a metric down to its configured tags but always keeps `host`, so the estimate groups the metric by its configured tags and `host`.
   * A metric that can't be estimated gets a non-`ok` status instead of failing the request.
   * @param param The request object
   */
  public listMetricTagAggregationEstimates(
    param: MetricsApiListMetricTagAggregationEstimatesRequest,
    options?: Configuration
  ): Promise<MetricTagAggregationEstimateListResponse> {
    const requestContextPromise =
      this.requestFactory.listMetricTagAggregationEstimates(
        param.filterMetricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listMetricTagAggregationEstimates(
            responseContext
          );
        });
    });
  }

  /**
   * List tag aggregation rule summaries, newest updated first, then by rule name.
   * @param param The request object
   */
  public listTagAggregationRules(
    options?: Configuration
  ): Promise<MetricTagAggregationRuleListResponse> {
    const requestContextPromise =
      this.requestFactory.listTagAggregationRules(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagAggregationRules(
            responseContext
          );
        });
    });
  }

  /**
   * Returns the tag configuration for the given metric name.
   *
   * A metric may exist and submit data without having a tag configuration. Both cases return `404 Not Found`,
   * with different messages: `No tag configuration for <metric_name>` when the metric exists without a tag
   * configuration, and `<metric_name> not found` when no metric with this name exists in your organization.
   *
   * To list tag configurations for many metrics, use `GET /api/v2/metrics` with `filter[configured]=true`
   * instead of calling this endpoint for each metric.
   * @param param The request object
   */
  public listTagConfigurationByName(
    param: MetricsApiListTagConfigurationByNameRequest,
    options?: Configuration
  ): Promise<MetricTagConfigurationResponse> {
    const requestContextPromise =
      this.requestFactory.listTagConfigurationByName(param.metricName, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagConfigurationByName(
            responseContext
          );
        });
    });
  }

  /**
   * Get a list of actively reporting metrics for your organization, with optional volumes, query activity,
   * and tag configuration filters. When you need volumes, query activity, or tag configuration status for
   * many metrics, use this endpoint instead of calling per-metric endpoints (such as
   * `GET /api/v2/metrics/{metric_name}/volumes` or `GET /api/v2/metrics/{metric_name}/tags`) in a loop,
   * which is slower and quickly reaches rate limits. This endpoint does not return the tag keys or values
   * that a metric was submitted with.
   *
   * Always paginate: send `page[size]` (up to 10000; a few hundred to a few thousand is typical) and follow
   * `meta.pagination.next_cursor` (or `links.next`) until it is null or missing. Without `page[size]` or `page[cursor]`,
   * the response is not paginated: it returns matching metrics in one response, with no pagination metadata,
   * up to a limit of 250,000 metrics by default (some organizations have a different limit). Metrics beyond
   * the limit are left out without any indication. Unpaginated requests in large organizations can also be
   * slow or time out, and clients with response-size limits may fail or truncate the response.
   * If a request with `page[cursor]` returns `410 Gone`, the cursor has expired: restart from the first page
   * (send `page[size]` without `page[cursor]`).
   *
   * - **Volumes**: `include=metric_volumes` adds the indexed and ingested volume of each metric. The volume is a
   *   fixed one-hour value and is not affected by `window[seconds]`. Volumes are not returned inside `data`:
   *   each metric with volume data has a `relationships.metric_volumes.data` reference, and the volumes
   *   themselves are returned as `metric_volumes` resources in the top-level `included` array. To join them,
   *   match `included[].id` to the `id` of `data[]` items with type `metrics`; both are the metric name.
   *   `manage_tags` items in `data` repeat the same `id`, so skip them when joining. Metrics without volume
   *   data, such as standard (non-custom) metrics, have no `metric_volumes` reference or entry.
   * - **Top metrics by volume**: `sort=-metric_volumes.indexed_volume` together with `include=metric_volumes`
   *   and `page[size]` (for example, `page[size]=20`) returns the metrics with the highest indexed volume
   *   first. Sorting requires a paginated request.
   * - **Volume for a family of metrics**: `filter[metrics.id]=http.request*` with `include=metric_volumes`
   *   and `page[size]` returns volumes for every metric whose name starts with `http.request` (a value whose
   *   only `*` is at the end is case-sensitive). A value without `*` matches names that contain it, ignoring
   *   case.
   * - **Unqueried metrics**: `filter[queried]=false` with `filter[queried][window][seconds]` (for example,
   *   `2592000` for 30 days) and `page[size]` returns metrics that were not queried in that window.
   * - **Metrics without a tag configuration**: `filter[configured]=false` with `page[size]` returns custom
   *   metrics that have no Metrics without Limits&trade; tag configuration.
   * - **Metric types**: if `filter[metric_type]` is omitted, metrics of all types are returned.
   *
   * Examples:
   * - Top 20 metrics by indexed volume:
   *   `GET /api/v2/metrics?include=metric_volumes&sort=-metric_volumes.indexed_volume&page[size]=20`
   * - Metrics not queried in the last 30 days, with their volumes:
   *   `GET /api/v2/metrics?filter[queried]=false&filter[queried][window][seconds]=2592000&include=metric_volumes&page[size]=1000`
   * - Metrics without a tag configuration:
   *   `GET /api/v2/metrics?filter[configured]=false&page[size]=1000`
   * - Volumes for metrics whose name starts with `http.request`:
   *   `GET /api/v2/metrics?filter[metrics.id]=http.request*&include=metric_volumes&page[size]=1000`
   *
   * Query parameters use bracket notation (for example, `filter[tags]`, `filter[queried][window][seconds]`).
   * Pass them as standard URL query strings, URL-encoding the brackets if your client does not handle them.
   * For example: `GET /api/v2/metrics?filter[tags]=env:prod&window[seconds]=86400&page[size]=500`.
   * @param param The request object
   */
  public listTagConfigurations(
    param: MetricsApiListTagConfigurationsRequest = {},
    options?: Configuration
  ): Promise<MetricsAndMetricTagConfigurationsResponse> {
    const requestContextPromise = this.requestFactory.listTagConfigurations(
      param.filterConfigured,
      param.filterIsConfigurable,
      param.filterIsCustom,
      param.filterTagsConfigured,
      param.filterMetricType,
      param.filterIncludePercentiles,
      param.filterQueried,
      param.filterQueriedWindowSeconds,
      param.filterTags,
      param.filterRelatedAssets,
      param.filterMetricsId,
      param.filterHistoricalMetrics,
      param.include,
      param.sort,
      param.windowSeconds,
      param.pageSize,
      param.pageCursor,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagConfigurations(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listTagConfigurations returning a generator with all the items.
   */
  public async *listTagConfigurationsWithPagination(
    param: MetricsApiListTagConfigurationsRequest = {},
    options?: Configuration
  ): AsyncGenerator<MetricsAndMetricTagConfigurations> {
    let pageSize = 10000;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listTagConfigurations(
        param.filterConfigured,
        param.filterIsConfigurable,
        param.filterIsCustom,
        param.filterTagsConfigured,
        param.filterMetricType,
        param.filterIncludePercentiles,
        param.filterQueried,
        param.filterQueriedWindowSeconds,
        param.filterTags,
        param.filterRelatedAssets,
        param.filterMetricsId,
        param.filterHistoricalMetrics,
        param.include,
        param.sort,
        param.windowSeconds,
        param.pageSize,
        param.pageCursor,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listTagConfigurations(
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

  /**
   * Returns explicit exemptions and legacy tag configurations that exclude metrics from tag indexing rules.
   * You can filter results by metric name prefix, whether an exemption is safe to remove, or the UUID of a matching
   * tag indexing rule. You can sort results by metric name or by estimated change in indexed volume.
   * @param param The request object
   */
  public listTagIndexingRuleExemptions(
    param: MetricsApiListTagIndexingRuleExemptionsRequest = {},
    options?: Configuration
  ): Promise<TagIndexingRuleExemptionsResponse> {
    const requestContextPromise =
      this.requestFactory.listTagIndexingRuleExemptions(
        param.filterMetricPrefix,
        param.filterSafe,
        param.filterTagIndexingRuleId,
        param.sort,
        param.pageSize,
        param.pageCursor,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagIndexingRuleExemptions(
            responseContext
          );
        });
    });
  }

  /**
   * Provide a paginated version of listTagIndexingRuleExemptions returning a generator with all the items.
   */
  public async *listTagIndexingRuleExemptionsWithPagination(
    param: MetricsApiListTagIndexingRuleExemptionsRequest = {},
    options?: Configuration
  ): AsyncGenerator<TagIndexingRuleExemptionData> {
    let pageSize = 10000;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext =
        await this.requestFactory.listTagIndexingRuleExemptions(
          param.filterMetricPrefix,
          param.filterSafe,
          param.filterTagIndexingRuleId,
          param.sort,
          param.pageSize,
          param.pageCursor,
          options
        );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response =
        await this.responseProcessor.listTagIndexingRuleExemptions(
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

  /**
   * List tag indexing rules for an org, sorted by `rule_order`, with offset/limit pagination.
   * @param param The request object
   */
  public listTagIndexingRules(
    param: MetricsApiListTagIndexingRulesRequest = {},
    options?: Configuration
  ): Promise<TagIndexingRulesResponse> {
    const requestContextPromise = this.requestFactory.listTagIndexingRules(
      param.pageLimit,
      param.pageOffset,
      param.search,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagIndexingRules(responseContext);
        });
    });
  }

  /**
   * List the tag indexing rules that apply to a given metric, sorted by `rule_order`.
   * Matching is performed server-side using each rule's `metric_name_matches` glob patterns.
   * @param param The request object
   */
  public listTagIndexingRulesForMetric(
    param: MetricsApiListTagIndexingRulesForMetricRequest,
    options?: Configuration
  ): Promise<TagIndexingRulesResponse> {
    const requestContextPromise =
      this.requestFactory.listTagIndexingRulesForMetric(
        param.metricName,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagIndexingRulesForMetric(
            responseContext
          );
        });
    });
  }

  /**
   * View indexed and ingested tags for a given metric name.
   * Results are filtered by the `window[seconds]` parameter, which defaults to 14400 (4 hours).
   * This window only limits which tags are returned; it does not affect whether the metric is found.
   *
   * A `404 Not Found` response means that no metric with this exact name exists in your organization.
   * Metric names must match exactly. Distribution metrics do not have suffixes such as `.avg` or `.count`,
   * so use the base metric name.
   *
   * For high-cardinality metrics, keep responses small with `filter[include_tag_values]=false`,
   * `page[limit]`, and `filter[match]`.
   * @param param The request object
   */
  public listTagsByMetricName(
    param: MetricsApiListTagsByMetricNameRequest,
    options?: Configuration
  ): Promise<MetricAllTagsResponse> {
    const requestContextPromise = this.requestFactory.listTagsByMetricName(
      param.metricName,
      param.windowSeconds,
      param.filterTags,
      param.filterMatch,
      param.filterIncludeTagValues,
      param.filterAllowPartial,
      param.pageLimit,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTagsByMetricName(responseContext);
        });
    });
  }

  /**
   * View hourly average cardinality for the given metric name over the look back period.
   * For Metric Name Pricing customers, view total point volume for the given metric name
   * over the look back period.
   *
   * To get the last hour's indexed and ingested volumes for many metrics, use `GET /api/v2/metrics` with
   * `include=metric_volumes` instead of calling this endpoint for each metric. Use this endpoint when you need
   * a longer look-back for a single metric.
   * @param param The request object
   */
  public listVolumesByMetricName(
    param: MetricsApiListVolumesByMetricNameRequest,
    options?: Configuration
  ): Promise<MetricVolumesResponse> {
    const requestContextPromise = this.requestFactory.listVolumesByMetricName(
      param.metricName,
      param.windowSeconds,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listVolumesByMetricName(
            responseContext
          );
        });
    });
  }

  /**
   * Query scalar values (as seen on Query Value, Table, and Toplist widgets).
   * Multiple data sources are supported with the ability to
   * process the data using formulas and functions.
   * @param param The request object
   */
  public queryScalarData(
    param: MetricsApiQueryScalarDataRequest,
    options?: Configuration
  ): Promise<ScalarFormulaQueryResponse> {
    const requestContextPromise = this.requestFactory.queryScalarData(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.queryScalarData(responseContext);
        });
    });
  }

  /**
   * Query timeseries data across various data sources and
   * process the data by applying formulas and functions. Datadog recommends
   * using this endpoint over the v1 `/api/v1/query` endpoint for querying
   * timeseries data.
   * @param param The request object
   */
  public queryTimeseriesData(
    param: MetricsApiQueryTimeseriesDataRequest,
    options?: Configuration
  ): Promise<TimeseriesFormulaQueryResponse> {
    const requestContextPromise = this.requestFactory.queryTimeseriesData(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.queryTimeseriesData(responseContext);
        });
    });
  }

  /**
   * Atomically re-sequence the tag indexing rules for an org to match the supplied list of rule UUIDs.
   * The server assigns `rule_order` 1, 2, … matching each rule UUID by position in the list.
   * The UUIDs of all active rules (at most 1,000) must be provided; omitting any active rule UUID
   * returns a 400 error.
   * Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public reorderTagIndexingRules(
    param: MetricsApiReorderTagIndexingRulesRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.reorderTagIndexingRules(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.reorderTagIndexingRules(
            responseContext
          );
        });
    });
  }

  /**
   * The metrics end-point allows you to post time-series data that can be graphed on Datadog’s dashboards.
   * The maximum payload size is 500 kilobytes (512000 bytes). Compressed payloads must have a decompressed size of less than 5 megabytes (5242880 bytes).
   *
   * If you’re submitting metrics directly to the Datadog API without using DogStatsD, expect:
   *
   * - 64 bits for the timestamp
   * - 64 bits for the value
   * - 20 bytes for the metric names
   * - 50 bytes for the timeseries
   * - The full payload is approximately 100 bytes.
   *
   * Host name is one of the resources in the Resources field.
   * @param param The request object
   */
  public submitMetrics(
    param: MetricsApiSubmitMetricsRequest,
    options?: Configuration
  ): Promise<IntakePayloadAccepted> {
    const requestContextPromise = this.requestFactory.submitMetrics(
      param.body,
      param.contentEncoding,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.submitMetrics(responseContext);
        });
    });
  }

  /**
   * Update the definition of an existing derived metric. The `id` in the request body
   * must match the `metric_name` path parameter. Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public updateDerivedMetric(
    param: MetricsApiUpdateDerivedMetricRequest,
    options?: Configuration
  ): Promise<DerivedMetricResponse> {
    const requestContextPromise = this.requestFactory.updateDerivedMetric(
      param.metricName,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateDerivedMetric(responseContext);
        });
    });
  }

  /**
   * Enable or disable percentile aggregations for one existing distribution metric.
   * Set the required `enabled` attribute to `true` to enable them or `false` to disable them.
   * A tag configuration is not required or created. Existing tag keys, allow-list or deny-list
   * mode, and tag indexing rule ownership are preserved.
   *
   * Standard and integration distribution metrics are supported. Non-distribution metrics,
   * derived metrics, and other metrics ineligible for percentile configuration are rejected
   * with `400 Bad Request`.
   * A missing metric or distribution aggregation configuration returns `404 Not Found`.
   * These checks also apply when `enabled` is `false`; use DELETE for idempotent cleanup.
   *
   * A successful response contains the committed setting. Subsequent GET requests are
   * eventually consistent and can temporarily contain the previous setting.
   * Errors use an `errors` array of strings.
   * Requires either the `metric_percentiles_write` or `metric_tags_write` permission.
   * Grant `metric_percentiles_write` alone for least-privilege percentile management
   * without metric tag write access.
   * @param param The request object
   */
  public updateMetricPercentileAggregations(
    param: MetricsApiUpdateMetricPercentileAggregationsRequest,
    options?: Configuration
  ): Promise<MetricPercentileAggregationResponse> {
    const requestContextPromise =
      this.requestFactory.updateMetricPercentileAggregations(
        param.metricName,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateMetricPercentileAggregations(
            responseContext
          );
        });
    });
  }

  /**
   * Rename a tag aggregation rule, or add or remove its metrics.
   * Each added metric's tags are copied from its tag configuration. Metrics that can't be added are skipped
   * and counted in the response, as on create.
   * @param param The request object
   */
  public updateTagAggregationRule(
    param: MetricsApiUpdateTagAggregationRuleRequest,
    options?: Configuration
  ): Promise<MetricTagAggregationRuleMutationResponse> {
    const requestContextPromise = this.requestFactory.updateTagAggregationRule(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateTagAggregationRule(
            responseContext
          );
        });
    });
  }

  /**
   * Update the tag configuration of a metric, percentile aggregations of a distribution or native histogram metric,
   * or custom aggregations of a count, rate, or gauge metric. By setting `exclude_tags_mode` to true, the behavior changes
   * from an allow-list to a deny-list, and tags in the defined list will not be queryable.
   * Can only be used with application keys from users with the `Manage Tags for Metrics` permission. This endpoint requires
   * a tag configuration to be created first.
   * @param param The request object
   */
  public updateTagConfiguration(
    param: MetricsApiUpdateTagConfigurationRequest,
    options?: Configuration
  ): Promise<MetricTagConfigurationResponse> {
    const requestContextPromise = this.requestFactory.updateTagConfiguration(
      param.metricName,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateTagConfiguration(responseContext);
        });
    });
  }

  /**
   * Partially update a tag indexing rule. Fields omitted from the request body are left unchanged.
   * Setting `rule_order` to a value already used by another rule returns 409; use the
   * reorder endpoint for atomic re-sequencing. `name` can be at most 200 characters, and
   * `metric_name_matches` can contain at most 50 patterns of at most 200 characters each;
   * requests that exceed these limits return a 400 error.
   * Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public updateTagIndexingRule(
    param: MetricsApiUpdateTagIndexingRuleRequest,
    options?: Configuration
  ): Promise<TagIndexingRuleResponse> {
    const requestContextPromise = this.requestFactory.updateTagIndexingRule(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateTagIndexingRule(responseContext);
        });
    });
  }

  /**
   * Update the reason for an explicit tag indexing rule exemption. The exemption's `created_at` and
   * `created_by_handle` values remain unchanged. Returns 404 when the metric has no explicit exemption or has
   * only a legacy tag configuration. Requires the `Manage Tags for Metrics` permission.
   * @param param The request object
   */
  public updateTagIndexingRuleExemption(
    param: MetricsApiUpdateTagIndexingRuleExemptionRequest,
    options?: Configuration
  ): Promise<TagIndexingRuleExemptionResponse> {
    const requestContextPromise =
      this.requestFactory.updateTagIndexingRuleExemption(
        param.metricName,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateTagIndexingRuleExemption(
            responseContext
          );
        });
    });
  }
}

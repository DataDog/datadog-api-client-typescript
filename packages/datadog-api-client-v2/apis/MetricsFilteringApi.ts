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
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { MetricAgentFilteringEntryListResponse } from "../models/MetricAgentFilteringEntryListResponse";
import { MetricAgentFilteringEntryType } from "../models/MetricAgentFilteringEntryType";
import { MetricAgentFilteringRuleCreateRequest } from "../models/MetricAgentFilteringRuleCreateRequest";
import { MetricAgentFilteringRuleListResponse } from "../models/MetricAgentFilteringRuleListResponse";
import { MetricAgentFilteringRuleMutationResponse } from "../models/MetricAgentFilteringRuleMutationResponse";
import { MetricAgentFilteringRuleReplaceRequest } from "../models/MetricAgentFilteringRuleReplaceRequest";
import { MetricAgentFilteringRuleResponse } from "../models/MetricAgentFilteringRuleResponse";
import { MetricAgentFilteringRuleUpdateRequest } from "../models/MetricAgentFilteringRuleUpdateRequest";
import { MetricFilteringEntrySort } from "../models/MetricFilteringEntrySort";
import { MetricFilteringRuleListResponse } from "../models/MetricFilteringRuleListResponse";
import { MetricFilteringRuleSort } from "../models/MetricFilteringRuleSort";
import { MetricServerFilteringEntryListResponse } from "../models/MetricServerFilteringEntryListResponse";
import { MetricServerFilteringEntryType } from "../models/MetricServerFilteringEntryType";
import { MetricServerFilteringRuleCreateRequest } from "../models/MetricServerFilteringRuleCreateRequest";
import { MetricServerFilteringRuleListResponse } from "../models/MetricServerFilteringRuleListResponse";
import { MetricServerFilteringRuleMutationResponse } from "../models/MetricServerFilteringRuleMutationResponse";
import { MetricServerFilteringRuleReplaceRequest } from "../models/MetricServerFilteringRuleReplaceRequest";
import { MetricServerFilteringRuleResponse } from "../models/MetricServerFilteringRuleResponse";
import { MetricServerFilteringRuleUpdateRequest } from "../models/MetricServerFilteringRuleUpdateRequest";

export class MetricsFilteringApiRequestFactory extends BaseAPIRequestFactory {
  public async createAgentFilteringRule(
    body: MetricAgentFilteringRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createAgentFilteringRule'");
    if (!_config.unstableOperations["v2.createAgentFilteringRule"]) {
      throw new Error(
        "Unstable operation 'createAgentFilteringRule' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createAgentFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.createAgentFilteringRule")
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
        "MetricAgentFilteringRuleCreateRequest",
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

  public async createServerFilteringRule(
    body: MetricServerFilteringRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createServerFilteringRule'");
    if (!_config.unstableOperations["v2.createServerFilteringRule"]) {
      throw new Error(
        "Unstable operation 'createServerFilteringRule' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createServerFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.createServerFilteringRule")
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
        "MetricServerFilteringRuleCreateRequest",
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

  public async deleteAgentFilteringRule(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteAgentFilteringRule'");
    if (!_config.unstableOperations["v2.deleteAgentFilteringRule"]) {
      throw new Error(
        "Unstable operation 'deleteAgentFilteringRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "deleteAgentFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.deleteAgentFilteringRule")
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

  public async deleteServerFilteringRule(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteServerFilteringRule'");
    if (!_config.unstableOperations["v2.deleteServerFilteringRule"]) {
      throw new Error(
        "Unstable operation 'deleteServerFilteringRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "deleteServerFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.deleteServerFilteringRule")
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

  public async getAgentFilteringRule(
    id: string,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterSearch?: string,
    filterType?: MetricAgentFilteringEntryType,
    sort?: MetricFilteringEntrySort,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getAgentFilteringRule'");
    if (!_config.unstableOperations["v2.getAgentFilteringRule"]) {
      throw new Error("Unstable operation 'getAgentFilteringRule' is disabled");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getAgentFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.getAgentFilteringRule")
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
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        ObjectSerializer.serialize(
          filterType,
          "MetricAgentFilteringEntryType",
          ""
        ),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringEntrySort", ""),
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

  public async getServerFilteringRule(
    id: string,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterSearch?: string,
    filterType?: MetricServerFilteringEntryType,
    sort?: MetricFilteringEntrySort,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getServerFilteringRule'");
    if (!_config.unstableOperations["v2.getServerFilteringRule"]) {
      throw new Error(
        "Unstable operation 'getServerFilteringRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getServerFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.getServerFilteringRule")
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
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        ObjectSerializer.serialize(
          filterType,
          "MetricServerFilteringEntryType",
          ""
        ),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringEntrySort", ""),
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

  public async listAgentFilteringEntries(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterSearch?: string,
    filterType?: MetricAgentFilteringEntryType,
    sort?: MetricFilteringEntrySort,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listAgentFilteringEntries'");
    if (!_config.unstableOperations["v2.listAgentFilteringEntries"]) {
      throw new Error(
        "Unstable operation 'listAgentFilteringEntries' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-entries";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.listAgentFilteringEntries")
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
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        ObjectSerializer.serialize(
          filterType,
          "MetricAgentFilteringEntryType",
          ""
        ),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringEntrySort", ""),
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

  public async listAgentFilteringRules(
    sort?: MetricFilteringRuleSort,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listAgentFilteringRules'");
    if (!_config.unstableOperations["v2.listAgentFilteringRules"]) {
      throw new Error(
        "Unstable operation 'listAgentFilteringRules' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.listAgentFilteringRules")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringRuleSort", ""),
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
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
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

  public async listFilteringRules(
    sort?: MetricFilteringRuleSort,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listFilteringRules'");
    if (!_config.unstableOperations["v2.listFilteringRules"]) {
      throw new Error("Unstable operation 'listFilteringRules' is disabled");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/filtering-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.listFilteringRules")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringRuleSort", ""),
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
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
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

  public async listServerFilteringEntries(
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    filterSearch?: string,
    filterType?: MetricServerFilteringEntryType,
    sort?: MetricFilteringEntrySort,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listServerFilteringEntries'");
    if (!_config.unstableOperations["v2.listServerFilteringEntries"]) {
      throw new Error(
        "Unstable operation 'listServerFilteringEntries' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-entries";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.listServerFilteringEntries")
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
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        ObjectSerializer.serialize(
          filterType,
          "MetricServerFilteringEntryType",
          ""
        ),
        ""
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringEntrySort", ""),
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

  public async listServerFilteringRules(
    sort?: MetricFilteringRuleSort,
    pageOffset?: Int64Input,
    pageLimit?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listServerFilteringRules'");
    if (!_config.unstableOperations["v2.listServerFilteringRules"]) {
      throw new Error(
        "Unstable operation 'listServerFilteringRules' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.listServerFilteringRules")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        ObjectSerializer.serialize(sort, "MetricFilteringRuleSort", ""),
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
    if (pageLimit !== undefined) {
      requestContext.setQueryParam(
        "page[limit]",
        ObjectSerializer.serialize(pageLimit, "number", "int64"),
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

  public async updateAgentFilteringRule(
    id: string,
    body: MetricAgentFilteringRuleUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateAgentFilteringRule'");
    if (!_config.unstableOperations["v2.updateAgentFilteringRule"]) {
      throw new Error(
        "Unstable operation 'updateAgentFilteringRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateAgentFilteringRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateAgentFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.updateAgentFilteringRule")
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
        "MetricAgentFilteringRuleUpdateRequest",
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

  public async updateAgentFilteringRuleEntries(
    id: string,
    body: MetricAgentFilteringRuleReplaceRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateAgentFilteringRuleEntries'");
    if (!_config.unstableOperations["v2.updateAgentFilteringRuleEntries"]) {
      throw new Error(
        "Unstable operation 'updateAgentFilteringRuleEntries' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateAgentFilteringRuleEntries");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateAgentFilteringRuleEntries");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/agent-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.updateAgentFilteringRuleEntries")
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
        "MetricAgentFilteringRuleReplaceRequest",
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

  public async updateServerFilteringRule(
    id: string,
    body: MetricServerFilteringRuleUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateServerFilteringRule'");
    if (!_config.unstableOperations["v2.updateServerFilteringRule"]) {
      throw new Error(
        "Unstable operation 'updateServerFilteringRule' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateServerFilteringRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateServerFilteringRule");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.updateServerFilteringRule")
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
        "MetricServerFilteringRuleUpdateRequest",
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

  public async updateServerFilteringRuleEntries(
    id: string,
    body: MetricServerFilteringRuleReplaceRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateServerFilteringRuleEntries'");
    if (!_config.unstableOperations["v2.updateServerFilteringRuleEntries"]) {
      throw new Error(
        "Unstable operation 'updateServerFilteringRuleEntries' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateServerFilteringRuleEntries");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateServerFilteringRuleEntries");
    }

    // Path Params
    const localVarPath = "/api/v2/metrics/server-filtering-rules/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.MetricsFilteringApi.updateServerFilteringRuleEntries")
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
        "MetricServerFilteringRuleReplaceRequest",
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

export class MetricsFilteringApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createAgentFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createAgentFilteringRule(
    response: ResponseContext
  ): Promise<MetricAgentFilteringRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: MetricAgentFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleMutationResponse;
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
      const body: MetricAgentFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleMutationResponse;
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
   * @params response Response returned by the server for a request to createServerFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createServerFilteringRule(
    response: ResponseContext
  ): Promise<MetricServerFilteringRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: MetricServerFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleMutationResponse;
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
      const body: MetricServerFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleMutationResponse;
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
   * @params response Response returned by the server for a request to deleteAgentFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteAgentFilteringRule(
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
   * @params response Response returned by the server for a request to deleteServerFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteServerFilteringRule(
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
   * @params response Response returned by the server for a request to getAgentFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getAgentFilteringRule(
    response: ResponseContext
  ): Promise<MetricAgentFilteringRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAgentFilteringRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleResponse;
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: MetricAgentFilteringRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleResponse;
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
   * @params response Response returned by the server for a request to getServerFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getServerFilteringRule(
    response: ResponseContext
  ): Promise<MetricServerFilteringRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricServerFilteringRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleResponse;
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

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: MetricServerFilteringRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleResponse;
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
   * @params response Response returned by the server for a request to listAgentFilteringEntries
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listAgentFilteringEntries(
    response: ResponseContext
  ): Promise<MetricAgentFilteringEntryListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAgentFilteringEntryListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringEntryListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringEntryListResponse;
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
      const body: MetricAgentFilteringEntryListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringEntryListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringEntryListResponse;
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
   * @params response Response returned by the server for a request to listAgentFilteringRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listAgentFilteringRules(
    response: ResponseContext
  ): Promise<MetricAgentFilteringRuleListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAgentFilteringRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleListResponse;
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
      const body: MetricAgentFilteringRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleListResponse;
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
   * @params response Response returned by the server for a request to listFilteringRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listFilteringRules(
    response: ResponseContext
  ): Promise<MetricFilteringRuleListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricFilteringRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricFilteringRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricFilteringRuleListResponse;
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
      const body: MetricFilteringRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricFilteringRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricFilteringRuleListResponse;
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
   * @params response Response returned by the server for a request to listServerFilteringEntries
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listServerFilteringEntries(
    response: ResponseContext
  ): Promise<MetricServerFilteringEntryListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricServerFilteringEntryListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringEntryListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringEntryListResponse;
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
      const body: MetricServerFilteringEntryListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringEntryListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringEntryListResponse;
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
   * @params response Response returned by the server for a request to listServerFilteringRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listServerFilteringRules(
    response: ResponseContext
  ): Promise<MetricServerFilteringRuleListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricServerFilteringRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleListResponse;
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
      const body: MetricServerFilteringRuleListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleListResponse;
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
   * @params response Response returned by the server for a request to updateAgentFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateAgentFilteringRule(
    response: ResponseContext
  ): Promise<MetricAgentFilteringRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAgentFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleMutationResponse;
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
      const body: MetricAgentFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleMutationResponse;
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
   * @params response Response returned by the server for a request to updateAgentFilteringRuleEntries
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateAgentFilteringRuleEntries(
    response: ResponseContext
  ): Promise<MetricAgentFilteringRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricAgentFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleMutationResponse;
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
      const body: MetricAgentFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricAgentFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricAgentFilteringRuleMutationResponse;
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
   * @params response Response returned by the server for a request to updateServerFilteringRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateServerFilteringRule(
    response: ResponseContext
  ): Promise<MetricServerFilteringRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricServerFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleMutationResponse;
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
      const body: MetricServerFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleMutationResponse;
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
   * @params response Response returned by the server for a request to updateServerFilteringRuleEntries
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateServerFilteringRuleEntries(
    response: ResponseContext
  ): Promise<MetricServerFilteringRuleMutationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: MetricServerFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleMutationResponse;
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
      const body: MetricServerFilteringRuleMutationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "MetricServerFilteringRuleMutationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as MetricServerFilteringRuleMutationResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface MetricsFilteringApiCreateAgentFilteringRuleRequest {
  /**
   * @type MetricAgentFilteringRuleCreateRequest
   */
  body: MetricAgentFilteringRuleCreateRequest;
}

export interface MetricsFilteringApiCreateServerFilteringRuleRequest {
  /**
   * @type MetricServerFilteringRuleCreateRequest
   */
  body: MetricServerFilteringRuleCreateRequest;
}

export interface MetricsFilteringApiDeleteAgentFilteringRuleRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
}

export interface MetricsFilteringApiDeleteServerFilteringRuleRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
}

export interface MetricsFilteringApiGetAgentFilteringRuleRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
  /**
   * Offset of the first entry to return.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of entries to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Search on the entry value. A trailing `*` matches values starting with the rest; a leading `*` matches values ending with the rest; any other value matches values containing it.
   * @type string
   */
  filterSearch?: string;
  /**
   * Only return entries of this type.
   * @type MetricAgentFilteringEntryType
   */
  filterType?: MetricAgentFilteringEntryType;
  /**
   * Order of the entries, applied after the filters and before pagination: by `value` or `updated_timestamp`, ascending, or descending with a leading `-`. An entry without `updated_timestamp` sorts as 0. Ties are broken by value ascending (when sorting by `updated_timestamp`), then by entry type. Without `sort`, entries keep their stored order: grouped by entry type (metric names, prefixes, except prefixes, except metric names), each in the order the rules store them.
   * @type MetricFilteringEntrySort
   */
  sort?: MetricFilteringEntrySort;
}

export interface MetricsFilteringApiGetServerFilteringRuleRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
  /**
   * Offset of the first entry to return.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of entries to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Search on the entry value. A trailing `*` matches values starting with the rest; a leading `*` matches values ending with the rest; any other value matches values containing it.
   * @type string
   */
  filterSearch?: string;
  /**
   * Only return entries of this type.
   * @type MetricServerFilteringEntryType
   */
  filterType?: MetricServerFilteringEntryType;
  /**
   * Order of the entries, applied after the filters and before pagination: by `value` or `updated_timestamp`, ascending, or descending with a leading `-`. An entry without `updated_timestamp` sorts as 0. Ties are broken by value ascending (when sorting by `updated_timestamp`), then by entry type. Without `sort`, entries keep their stored order: grouped by entry type (metric names, prefixes, except prefixes, except metric names), each in the order the rules store them.
   * @type MetricFilteringEntrySort
   */
  sort?: MetricFilteringEntrySort;
}

export interface MetricsFilteringApiListAgentFilteringEntriesRequest {
  /**
   * Offset of the first entry to return.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of entries to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Search on the entry value. A trailing `*` matches values starting with the rest; a leading `*` matches values ending with the rest; any other value matches values containing it.
   * @type string
   */
  filterSearch?: string;
  /**
   * Only return entries of this type.
   * @type MetricAgentFilteringEntryType
   */
  filterType?: MetricAgentFilteringEntryType;
  /**
   * Order of the entries, applied after the filters and before pagination: by `value` or `updated_timestamp`, ascending, or descending with a leading `-`. An entry without `updated_timestamp` sorts as 0. Ties are broken by value ascending (when sorting by `updated_timestamp`), then by entry type. Without `sort`, entries keep their stored order: grouped by entry type (metric names, prefixes, except prefixes, except metric names), each in the order the rules store them.
   * @type MetricFilteringEntrySort
   */
  sort?: MetricFilteringEntrySort;
}

export interface MetricsFilteringApiListAgentFilteringRulesRequest {
  /**
   * Sort by `modified_at` or `name`. Prefix with `-` for descending order. Defaults to `-modified_at`, with the most recently modified rules first. Ties are ordered by name (by most recent `modified_at` when sorting by name), then by rule ID and type.
   * @type MetricFilteringRuleSort
   */
  sort?: MetricFilteringRuleSort;
  /**
   * Offset of the first rule to return, in sort order.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of rules to return. The default holds every rule of an organization.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
}

export interface MetricsFilteringApiListFilteringRulesRequest {
  /**
   * Sort by `modified_at` or `name`. Prefix with `-` for descending order. Defaults to `-modified_at`, with the most recently modified rules first. Ties are ordered by name (by most recent `modified_at` when sorting by name), then by rule ID and type.
   * @type MetricFilteringRuleSort
   */
  sort?: MetricFilteringRuleSort;
  /**
   * Offset of the first rule to return, in sort order.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of rules to return. The default holds every rule of an organization.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
}

export interface MetricsFilteringApiListServerFilteringEntriesRequest {
  /**
   * Offset of the first entry to return.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of entries to return.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Search on the entry value. A trailing `*` matches values starting with the rest; a leading `*` matches values ending with the rest; any other value matches values containing it.
   * @type string
   */
  filterSearch?: string;
  /**
   * Only return entries of this type.
   * @type MetricServerFilteringEntryType
   */
  filterType?: MetricServerFilteringEntryType;
  /**
   * Order of the entries, applied after the filters and before pagination: by `value` or `updated_timestamp`, ascending, or descending with a leading `-`. An entry without `updated_timestamp` sorts as 0. Ties are broken by value ascending (when sorting by `updated_timestamp`), then by entry type. Without `sort`, entries keep their stored order: grouped by entry type (metric names, prefixes, except prefixes, except metric names), each in the order the rules store them.
   * @type MetricFilteringEntrySort
   */
  sort?: MetricFilteringEntrySort;
}

export interface MetricsFilteringApiListServerFilteringRulesRequest {
  /**
   * Sort by `modified_at` or `name`. Prefix with `-` for descending order. Defaults to `-modified_at`, with the most recently modified rules first. Ties are ordered by name (by most recent `modified_at` when sorting by name), then by rule ID and type.
   * @type MetricFilteringRuleSort
   */
  sort?: MetricFilteringRuleSort;
  /**
   * Offset of the first rule to return, in sort order.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of rules to return. The default holds every rule of an organization.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
}

export interface MetricsFilteringApiUpdateAgentFilteringRuleRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
  /**
   * @type MetricAgentFilteringRuleUpdateRequest
   */
  body: MetricAgentFilteringRuleUpdateRequest;
}

export interface MetricsFilteringApiUpdateAgentFilteringRuleEntriesRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
  /**
   * @type MetricAgentFilteringRuleReplaceRequest
   */
  body: MetricAgentFilteringRuleReplaceRequest;
}

export interface MetricsFilteringApiUpdateServerFilteringRuleRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
  /**
   * @type MetricServerFilteringRuleUpdateRequest
   */
  body: MetricServerFilteringRuleUpdateRequest;
}

export interface MetricsFilteringApiUpdateServerFilteringRuleEntriesRequest {
  /**
   * Filtering rule ID.
   * @type string
   */
  id: string;
  /**
   * @type MetricServerFilteringRuleReplaceRequest
   */
  body: MetricServerFilteringRuleReplaceRequest;
}

export class MetricsFilteringApi {
  private requestFactory: MetricsFilteringApiRequestFactory;
  private responseProcessor: MetricsFilteringApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: MetricsFilteringApiRequestFactory,
    responseProcessor?: MetricsFilteringApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new MetricsFilteringApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new MetricsFilteringApiResponseProcessor(configuration);
  }

  /**
   * Create one Agent filtering rule. Prefix (`metric_agent_filtering_prefixes`) and except-prefix (`metric_agent_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores; wildcard `*` (including match-all `*` and `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed. Exact metric name entries (`metric_agent_filtering_metric_names`, `metric_agent_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   * @param param The request object
   */
  public createAgentFilteringRule(
    param: MetricsFilteringApiCreateAgentFilteringRuleRequest,
    options?: Configuration
  ): Promise<MetricAgentFilteringRuleMutationResponse> {
    const requestContextPromise = this.requestFactory.createAgentFilteringRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createAgentFilteringRule(
            responseContext
          );
        });
    });
  }

  /**
   * Create one Server filtering rule. Prefix (`metric_server_filtering_prefixes`) and except-prefix (`metric_server_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores; wildcard `*` (including match-all `*` and `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed. Exact metric name entries (`metric_server_filtering_metric_names`, `metric_server_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   * @param param The request object
   */
  public createServerFilteringRule(
    param: MetricsFilteringApiCreateServerFilteringRuleRequest,
    options?: Configuration
  ): Promise<MetricServerFilteringRuleMutationResponse> {
    const requestContextPromise = this.requestFactory.createServerFilteringRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createServerFilteringRule(
            responseContext
          );
        });
    });
  }

  /**
   * Delete one Agent filtering rule.
   * @param param The request object
   */
  public deleteAgentFilteringRule(
    param: MetricsFilteringApiDeleteAgentFilteringRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteAgentFilteringRule(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteAgentFilteringRule(
            responseContext
          );
        });
    });
  }

  /**
   * Delete one Server filtering rule.
   * @param param The request object
   */
  public deleteServerFilteringRule(
    param: MetricsFilteringApiDeleteServerFilteringRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteServerFilteringRule(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteServerFilteringRule(
            responseContext
          );
        });
    });
  }

  /**
   * Get one Agent filtering rule: a page of its entries, with the rule in meta.
   * @param param The request object
   */
  public getAgentFilteringRule(
    param: MetricsFilteringApiGetAgentFilteringRuleRequest,
    options?: Configuration
  ): Promise<MetricAgentFilteringRuleResponse> {
    const requestContextPromise = this.requestFactory.getAgentFilteringRule(
      param.id,
      param.pageOffset,
      param.pageLimit,
      param.filterSearch,
      param.filterType,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getAgentFilteringRule(responseContext);
        });
    });
  }

  /**
   * Get one Server filtering rule: a page of its entries, with the rule in meta.
   * @param param The request object
   */
  public getServerFilteringRule(
    param: MetricsFilteringApiGetServerFilteringRuleRequest,
    options?: Configuration
  ): Promise<MetricServerFilteringRuleResponse> {
    const requestContextPromise = this.requestFactory.getServerFilteringRule(
      param.id,
      param.pageOffset,
      param.pageLimit,
      param.filterSearch,
      param.filterType,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getServerFilteringRule(responseContext);
        });
    });
  }

  /**
   * List the entries of every Agent rule, with the rules attached to each.
   * @param param The request object
   */
  public listAgentFilteringEntries(
    param: MetricsFilteringApiListAgentFilteringEntriesRequest = {},
    options?: Configuration
  ): Promise<MetricAgentFilteringEntryListResponse> {
    const requestContextPromise = this.requestFactory.listAgentFilteringEntries(
      param.pageOffset,
      param.pageLimit,
      param.filterSearch,
      param.filterType,
      param.sort,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listAgentFilteringEntries(
            responseContext
          );
        });
    });
  }

  /**
   * List Agent filtering rule summaries, sorted then paginated.
   * @param param The request object
   */
  public listAgentFilteringRules(
    param: MetricsFilteringApiListAgentFilteringRulesRequest = {},
    options?: Configuration
  ): Promise<MetricAgentFilteringRuleListResponse> {
    const requestContextPromise = this.requestFactory.listAgentFilteringRules(
      param.sort,
      param.pageOffset,
      param.pageLimit,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listAgentFilteringRules(
            responseContext
          );
        });
    });
  }

  /**
   * List Agent and Server filtering rule summaries together, as one list sorted then paginated as a whole. Agent and Server rules are not grouped by kind.
   * @param param The request object
   */
  public listFilteringRules(
    param: MetricsFilteringApiListFilteringRulesRequest = {},
    options?: Configuration
  ): Promise<MetricFilteringRuleListResponse> {
    const requestContextPromise = this.requestFactory.listFilteringRules(
      param.sort,
      param.pageOffset,
      param.pageLimit,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listFilteringRules(responseContext);
        });
    });
  }

  /**
   * List the entries of every Server rule, with the rules attached to each.
   * @param param The request object
   */
  public listServerFilteringEntries(
    param: MetricsFilteringApiListServerFilteringEntriesRequest = {},
    options?: Configuration
  ): Promise<MetricServerFilteringEntryListResponse> {
    const requestContextPromise =
      this.requestFactory.listServerFilteringEntries(
        param.pageOffset,
        param.pageLimit,
        param.filterSearch,
        param.filterType,
        param.sort,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listServerFilteringEntries(
            responseContext
          );
        });
    });
  }

  /**
   * List Server filtering rule summaries, sorted then paginated.
   * @param param The request object
   */
  public listServerFilteringRules(
    param: MetricsFilteringApiListServerFilteringRulesRequest = {},
    options?: Configuration
  ): Promise<MetricServerFilteringRuleListResponse> {
    const requestContextPromise = this.requestFactory.listServerFilteringRules(
      param.sort,
      param.pageOffset,
      param.pageLimit,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listServerFilteringRules(
            responseContext
          );
        });
    });
  }

  /**
   * Rename one Agent filtering rule, add or remove entries. Prefix (`metric_agent_filtering_prefixes`) and except-prefix (`metric_agent_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores; wildcard `*` (including match-all `*` and `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed on writes. Exact metric name entries (`metric_agent_filtering_metric_names`, `metric_agent_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   * @param param The request object
   */
  public updateAgentFilteringRule(
    param: MetricsFilteringApiUpdateAgentFilteringRuleRequest,
    options?: Configuration
  ): Promise<MetricAgentFilteringRuleMutationResponse> {
    const requestContextPromise = this.requestFactory.updateAgentFilteringRule(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateAgentFilteringRule(
            responseContext
          );
        });
    });
  }

  /**
   * Replace the whole entry set of one Agent filtering rule. The name is kept when omitted. Prefix (`metric_agent_filtering_prefixes`) and except-prefix (`metric_agent_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores; wildcard `*` (including match-all `*` and `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed. Exact metric name entries (`metric_agent_filtering_metric_names`, `metric_agent_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   * @param param The request object
   */
  public updateAgentFilteringRuleEntries(
    param: MetricsFilteringApiUpdateAgentFilteringRuleEntriesRequest,
    options?: Configuration
  ): Promise<MetricAgentFilteringRuleMutationResponse> {
    const requestContextPromise =
      this.requestFactory.updateAgentFilteringRuleEntries(
        param.id,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateAgentFilteringRuleEntries(
            responseContext
          );
        });
    });
  }

  /**
   * Rename one Server filtering rule, add or remove entries. Prefix (`metric_server_filtering_prefixes`) and except-prefix (`metric_server_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores; wildcard `*` (including match-all `*` and `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed on writes. Exact metric name entries (`metric_server_filtering_metric_names`, `metric_server_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   * @param param The request object
   */
  public updateServerFilteringRule(
    param: MetricsFilteringApiUpdateServerFilteringRuleRequest,
    options?: Configuration
  ): Promise<MetricServerFilteringRuleMutationResponse> {
    const requestContextPromise = this.requestFactory.updateServerFilteringRule(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateServerFilteringRule(
            responseContext
          );
        });
    });
  }

  /**
   * Replace the whole entry set of one Server filtering rule. The name is kept when omitted. Prefix (`metric_server_filtering_prefixes`) and except-prefix (`metric_server_filtering_except_prefixes`) entries must be literal metric-name prefixes ending in `.` (for example, `myapp.` or `a.b.`), starting with a letter and containing only letters, digits, periods, and underscores; wildcard `*` (including match-all `*` and `myapp.*`) and partial prefixes without a trailing dot (such as `s` or `myapp`) are not allowed. Exact metric name entries (`metric_server_filtering_metric_names`, `metric_server_filtering_except_metric_names`) remain exact metric names with no trailing dot required.
   * @param param The request object
   */
  public updateServerFilteringRuleEntries(
    param: MetricsFilteringApiUpdateServerFilteringRuleEntriesRequest,
    options?: Configuration
  ): Promise<MetricServerFilteringRuleMutationResponse> {
    const requestContextPromise =
      this.requestFactory.updateServerFilteringRuleEntries(
        param.id,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateServerFilteringRuleEntries(
            responseContext
          );
        });
    });
  }
}

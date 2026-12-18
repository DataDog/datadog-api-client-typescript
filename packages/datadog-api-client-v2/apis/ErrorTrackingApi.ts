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
import { ErrorTrackingIngestionSource } from "../models/ErrorTrackingIngestionSource";
import { ErrorTrackingIngestionSummaryResponse } from "../models/ErrorTrackingIngestionSummaryResponse";
import { ErrorTrackingSkipReasonsResponse } from "../models/ErrorTrackingSkipReasonsResponse";
import { GetIssueIncludeQueryParameterItem } from "../models/GetIssueIncludeQueryParameterItem";
import { IssueAddTeamOwnerRequest } from "../models/IssueAddTeamOwnerRequest";
import { IssueImpactedAccountsResponse } from "../models/IssueImpactedAccountsResponse";
import { IssueImpactedUsersResponse } from "../models/IssueImpactedUsersResponse";
import { IssueImpactResponse } from "../models/IssueImpactResponse";
import { IssueResponse } from "../models/IssueResponse";
import { IssueSampleBias } from "../models/IssueSampleBias";
import { IssueSnoozeRequest } from "../models/IssueSnoozeRequest";
import { IssuesSearchRequest } from "../models/IssuesSearchRequest";
import { IssuesSearchResponse } from "../models/IssuesSearchResponse";
import { IssueUpdateAssigneeRequest } from "../models/IssueUpdateAssigneeRequest";
import { IssueUpdateStateRequest } from "../models/IssueUpdateStateRequest";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { SearchIssuesIncludeQueryParameterItem } from "../models/SearchIssuesIncludeQueryParameterItem";

export class ErrorTrackingApiRequestFactory extends BaseAPIRequestFactory {
  public async addErrorTrackingIssueTeamOwner(
    issueId: string,
    body: IssueAddTeamOwnerRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'addErrorTrackingIssueTeamOwner'");
    if (!_config.unstableOperations["v2.addErrorTrackingIssueTeamOwner"]) {
      throw new Error(
        "Unstable operation 'addErrorTrackingIssueTeamOwner' is disabled"
      );
    }

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "addErrorTrackingIssueTeamOwner");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "addErrorTrackingIssueTeamOwner");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/team_owners".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.addErrorTrackingIssueTeamOwner")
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
      ObjectSerializer.serialize(body, "IssueAddTeamOwnerRequest", ""),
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

  public async deleteIssueAssignee(
    issueId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "deleteIssueAssignee");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/assignee".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.deleteIssueAssignee")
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

  public async getErrorTrackingIngestionSummary(
    filterFrom: Int64Input,
    filterTo: Int64Input,
    filterQuery?: string,
    filterSource?: Array<ErrorTrackingIngestionSource>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getErrorTrackingIngestionSummary'");
    if (!_config.unstableOperations["v2.getErrorTrackingIngestionSummary"]) {
      throw new Error(
        "Unstable operation 'getErrorTrackingIngestionSummary' is disabled"
      );
    }

    // verify required parameter 'filterFrom' is not null or undefined
    if (filterFrom === null || filterFrom === undefined) {
      throw new RequiredError("filterFrom", "getErrorTrackingIngestionSummary");
    }

    // verify required parameter 'filterTo' is not null or undefined
    if (filterTo === null || filterTo === undefined) {
      throw new RequiredError("filterTo", "getErrorTrackingIngestionSummary");
    }

    // Path Params
    const localVarPath = "/api/v2/error-tracking/ingestion/summary";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.getErrorTrackingIngestionSummary")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "number", "int64"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "number", "int64"),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterSource !== undefined) {
      requestContext.setQueryParam(
        "filter[source]",
        ObjectSerializer.serialize(
          filterSource,
          "Array<ErrorTrackingIngestionSource>",
          ""
        ),
        "csv"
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

  public async getErrorTrackingIssueImpactedAccounts(
    issueId: string,
    filterFrom: Int64Input,
    filterTo: Int64Input,
    filterQuery?: string,
    filterSegmentIds?: Array<string>,
    filterSegmentNames?: Array<string>,
    filterSegmentOnly?: boolean,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'getErrorTrackingIssueImpactedAccounts'"
    );
    if (
      !_config.unstableOperations["v2.getErrorTrackingIssueImpactedAccounts"]
    ) {
      throw new Error(
        "Unstable operation 'getErrorTrackingIssueImpactedAccounts' is disabled"
      );
    }

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError(
        "issueId",
        "getErrorTrackingIssueImpactedAccounts"
      );
    }

    // verify required parameter 'filterFrom' is not null or undefined
    if (filterFrom === null || filterFrom === undefined) {
      throw new RequiredError(
        "filterFrom",
        "getErrorTrackingIssueImpactedAccounts"
      );
    }

    // verify required parameter 'filterTo' is not null or undefined
    if (filterTo === null || filterTo === undefined) {
      throw new RequiredError(
        "filterTo",
        "getErrorTrackingIssueImpactedAccounts"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/impact/accounts".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.getErrorTrackingIssueImpactedAccounts")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "number", "int64"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "number", "int64"),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterSegmentIds !== undefined) {
      requestContext.setQueryParam(
        "filter[segment_ids]",
        ObjectSerializer.serialize(filterSegmentIds, "Array<string>", ""),
        "csv"
      );
    }
    if (filterSegmentNames !== undefined) {
      requestContext.setQueryParam(
        "filter[segment_names]",
        ObjectSerializer.serialize(filterSegmentNames, "Array<string>", ""),
        "csv"
      );
    }
    if (filterSegmentOnly !== undefined) {
      requestContext.setQueryParam(
        "filter[segment_only]",
        ObjectSerializer.serialize(filterSegmentOnly, "boolean", ""),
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getErrorTrackingIssueImpactedUsers(
    issueId: string,
    filterFrom: Int64Input,
    filterTo: Int64Input,
    filterQuery?: string,
    filterSegmentIds?: Array<string>,
    filterSegmentNames?: Array<string>,
    filterSegmentOnly?: boolean,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'getErrorTrackingIssueImpactedUsers'"
    );
    if (!_config.unstableOperations["v2.getErrorTrackingIssueImpactedUsers"]) {
      throw new Error(
        "Unstable operation 'getErrorTrackingIssueImpactedUsers' is disabled"
      );
    }

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "getErrorTrackingIssueImpactedUsers");
    }

    // verify required parameter 'filterFrom' is not null or undefined
    if (filterFrom === null || filterFrom === undefined) {
      throw new RequiredError(
        "filterFrom",
        "getErrorTrackingIssueImpactedUsers"
      );
    }

    // verify required parameter 'filterTo' is not null or undefined
    if (filterTo === null || filterTo === undefined) {
      throw new RequiredError("filterTo", "getErrorTrackingIssueImpactedUsers");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/impact/users".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.getErrorTrackingIssueImpactedUsers")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "number", "int64"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "number", "int64"),
        ""
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        ObjectSerializer.serialize(filterQuery, "string", ""),
        ""
      );
    }
    if (filterSegmentIds !== undefined) {
      requestContext.setQueryParam(
        "filter[segment_ids]",
        ObjectSerializer.serialize(filterSegmentIds, "Array<string>", ""),
        "csv"
      );
    }
    if (filterSegmentNames !== undefined) {
      requestContext.setQueryParam(
        "filter[segment_names]",
        ObjectSerializer.serialize(filterSegmentNames, "Array<string>", ""),
        "csv"
      );
    }
    if (filterSegmentOnly !== undefined) {
      requestContext.setQueryParam(
        "filter[segment_only]",
        ObjectSerializer.serialize(filterSegmentOnly, "boolean", ""),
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

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getIssue(
    issueId: string,
    include?: Array<GetIssueIncludeQueryParameterItem>,
    filterSamplesBiases?: Array<IssueSampleBias>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "getIssue");
    }

    // Path Params
    const localVarPath = "/api/v2/error-tracking/issues/{issue_id}".replace(
      "{issue_id}",
      encodeURIComponent(String(issueId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.getIssue")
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
        ObjectSerializer.serialize(
          include,
          "Array<GetIssueIncludeQueryParameterItem>",
          ""
        ),
        "csv"
      );
    }
    if (filterSamplesBiases !== undefined) {
      requestContext.setQueryParam(
        "filter[samples.biases]",
        ObjectSerializer.serialize(
          filterSamplesBiases,
          "Array<IssueSampleBias>",
          ""
        ),
        "csv"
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

  public async getIssueImpact(
    issueId: string,
    filterFrom: Int64Input,
    filterTo: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getIssueImpact'");
    if (!_config.unstableOperations["v2.getIssueImpact"]) {
      throw new Error("Unstable operation 'getIssueImpact' is disabled");
    }

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "getIssueImpact");
    }

    // verify required parameter 'filterFrom' is not null or undefined
    if (filterFrom === null || filterFrom === undefined) {
      throw new RequiredError("filterFrom", "getIssueImpact");
    }

    // verify required parameter 'filterTo' is not null or undefined
    if (filterTo === null || filterTo === undefined) {
      throw new RequiredError("filterTo", "getIssueImpact");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/impact".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.getIssueImpact")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterFrom !== undefined) {
      requestContext.setQueryParam(
        "filter[from]",
        ObjectSerializer.serialize(filterFrom, "number", "int64"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "number", "int64"),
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

  public async listErrorTrackingSkipReasons(
    filterId?: Array<string>,
    filterSource?: Array<ErrorTrackingIngestionSource>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listErrorTrackingSkipReasons'");
    if (!_config.unstableOperations["v2.listErrorTrackingSkipReasons"]) {
      throw new Error(
        "Unstable operation 'listErrorTrackingSkipReasons' is disabled"
      );
    }

    // Path Params
    const localVarPath = "/api/v2/error-tracking/ingestion/skip_reasons";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.listErrorTrackingSkipReasons")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterId !== undefined) {
      requestContext.setQueryParam(
        "filter[id]",
        ObjectSerializer.serialize(filterId, "Array<string>", ""),
        "csv"
      );
    }
    if (filterSource !== undefined) {
      requestContext.setQueryParam(
        "filter[source]",
        ObjectSerializer.serialize(
          filterSource,
          "Array<ErrorTrackingIngestionSource>",
          ""
        ),
        "csv"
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

  public async removeErrorTrackingIssueTeamOwner(
    issueId: string,
    teamId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'removeErrorTrackingIssueTeamOwner'");
    if (!_config.unstableOperations["v2.removeErrorTrackingIssueTeamOwner"]) {
      throw new Error(
        "Unstable operation 'removeErrorTrackingIssueTeamOwner' is disabled"
      );
    }

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "removeErrorTrackingIssueTeamOwner");
    }

    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new RequiredError("teamId", "removeErrorTrackingIssueTeamOwner");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/team_owners/{team_id}"
        .replace("{issue_id}", encodeURIComponent(String(issueId)))
        .replace("{team_id}", encodeURIComponent(String(teamId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.removeErrorTrackingIssueTeamOwner")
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

  public async searchIssues(
    body: IssuesSearchRequest,
    include?: Array<SearchIssuesIncludeQueryParameterItem>,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "searchIssues");
    }

    // Path Params
    const localVarPath = "/api/v2/error-tracking/issues/search";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.searchIssues")
      .makeRequestContext(localVarPath, HttpMethod.POST);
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
        ObjectSerializer.serialize(
          include,
          "Array<SearchIssuesIncludeQueryParameterItem>",
          ""
        ),
        "csv"
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "IssuesSearchRequest", ""),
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

  public async snoozeIssue(
    issueId: string,
    body: IssueSnoozeRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'snoozeIssue'");
    if (!_config.unstableOperations["v2.snoozeIssue"]) {
      throw new Error("Unstable operation 'snoozeIssue' is disabled");
    }

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "snoozeIssue");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "snoozeIssue");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/snooze".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.snoozeIssue")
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
      ObjectSerializer.serialize(body, "IssueSnoozeRequest", ""),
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

  public async updateIssueAssignee(
    issueId: string,
    body: IssueUpdateAssigneeRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "updateIssueAssignee");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateIssueAssignee");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/assignee".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.updateIssueAssignee")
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
      ObjectSerializer.serialize(body, "IssueUpdateAssigneeRequest", ""),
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

  public async updateIssueState(
    issueId: string,
    body: IssueUpdateStateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'issueId' is not null or undefined
    if (issueId === null || issueId === undefined) {
      throw new RequiredError("issueId", "updateIssueState");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateIssueState");
    }

    // Path Params
    const localVarPath =
      "/api/v2/error-tracking/issues/{issue_id}/state".replace(
        "{issue_id}",
        encodeURIComponent(String(issueId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ErrorTrackingApi.updateIssueState")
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
      ObjectSerializer.serialize(body, "IssueUpdateStateRequest", ""),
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

export class ErrorTrackingApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to addErrorTrackingIssueTeamOwner
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async addErrorTrackingIssueTeamOwner(
    response: ResponseContext
  ): Promise<IssueResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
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
    if (response.httpStatusCode === 401) {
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
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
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
   * @params response Response returned by the server for a request to deleteIssueAssignee
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteIssueAssignee(response: ResponseContext): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 204) {
      return;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
   * @params response Response returned by the server for a request to getErrorTrackingIngestionSummary
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getErrorTrackingIngestionSummary(
    response: ResponseContext
  ): Promise<ErrorTrackingIngestionSummaryResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ErrorTrackingIngestionSummaryResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ErrorTrackingIngestionSummaryResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ErrorTrackingIngestionSummaryResponse;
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
      const body: ErrorTrackingIngestionSummaryResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ErrorTrackingIngestionSummaryResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ErrorTrackingIngestionSummaryResponse;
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
   * @params response Response returned by the server for a request to getErrorTrackingIssueImpactedAccounts
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getErrorTrackingIssueImpactedAccounts(
    response: ResponseContext
  ): Promise<IssueImpactedAccountsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueImpactedAccountsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueImpactedAccountsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueImpactedAccountsResponse;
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
    if (response.httpStatusCode === 401) {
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
      const body: IssueImpactedAccountsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueImpactedAccountsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueImpactedAccountsResponse;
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
   * @params response Response returned by the server for a request to getErrorTrackingIssueImpactedUsers
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getErrorTrackingIssueImpactedUsers(
    response: ResponseContext
  ): Promise<IssueImpactedUsersResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueImpactedUsersResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueImpactedUsersResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueImpactedUsersResponse;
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
    if (response.httpStatusCode === 401) {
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
      const body: IssueImpactedUsersResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueImpactedUsersResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueImpactedUsersResponse;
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
   * @params response Response returned by the server for a request to getIssue
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getIssue(response: ResponseContext): Promise<IssueResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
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
   * @params response Response returned by the server for a request to getIssueImpact
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getIssueImpact(
    response: ResponseContext
  ): Promise<IssueImpactResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueImpactResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueImpactResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueImpactResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
      const body: IssueImpactResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueImpactResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueImpactResponse;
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
   * @params response Response returned by the server for a request to listErrorTrackingSkipReasons
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listErrorTrackingSkipReasons(
    response: ResponseContext
  ): Promise<ErrorTrackingSkipReasonsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ErrorTrackingSkipReasonsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ErrorTrackingSkipReasonsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ErrorTrackingSkipReasonsResponse;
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
      const body: ErrorTrackingSkipReasonsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ErrorTrackingSkipReasonsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ErrorTrackingSkipReasonsResponse;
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
   * @params response Response returned by the server for a request to removeErrorTrackingIssueTeamOwner
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async removeErrorTrackingIssueTeamOwner(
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
    if (response.httpStatusCode === 401) {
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
   * @params response Response returned by the server for a request to searchIssues
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async searchIssues(
    response: ResponseContext
  ): Promise<IssuesSearchResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssuesSearchResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssuesSearchResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssuesSearchResponse;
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
      const body: IssuesSearchResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssuesSearchResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssuesSearchResponse;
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
   * @params response Response returned by the server for a request to snoozeIssue
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async snoozeIssue(response: ResponseContext): Promise<IssueResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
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
    if (response.httpStatusCode === 401) {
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
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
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
   * @params response Response returned by the server for a request to updateIssueAssignee
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateIssueAssignee(
    response: ResponseContext
  ): Promise<IssueResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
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
   * @params response Response returned by the server for a request to updateIssueState
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateIssueState(
    response: ResponseContext
  ): Promise<IssueResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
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
      const body: IssueResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "IssueResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as IssueResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface ErrorTrackingApiAddErrorTrackingIssueTeamOwnerRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Team to add as an owner of the issue.
   * @type IssueAddTeamOwnerRequest
   */
  body: IssueAddTeamOwnerRequest;
}

export interface ErrorTrackingApiDeleteIssueAssigneeRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
}

export interface ErrorTrackingApiGetErrorTrackingIngestionSummaryRequest {
  /**
   * Start of the time window, in milliseconds since the Unix epoch. Must be before `filter[to]`.
   * @type Int64Input
   */
  filterFrom: Int64Input;
  /**
   * End of the time window, in milliseconds since the Unix epoch.
   * @type Int64Input
   */
  filterTo: Int64Input;
  /**
   * Event search query to scope the ingestion summary.
   * @type string
   */
  filterQuery?: string;
  /**
   * Comma-separated list of sources to include. Allowed values are `apm`, `logs`, `rum`, and `llmobs`.
   * @type Array<ErrorTrackingIngestionSource>
   */
  filterSource?: Array<ErrorTrackingIngestionSource>;
}

export interface ErrorTrackingApiGetErrorTrackingIssueImpactedAccountsRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Start of the time window, inclusive, in milliseconds since the Unix epoch. The window is evaluated in whole
   * seconds: `filter[from]` is rounded down to the second. Must be in an earlier second than `filter[to]`,
   * otherwise the request returns 400.
   * @type Int64Input
   */
  filterFrom: Int64Input;
  /**
   * End of the time window, exclusive, in milliseconds since the Unix epoch. The window is evaluated in whole
   * seconds: `filter[to]` is rounded down to the second. To include the issue's latest error, use its `last_seen`
   * plus 1000.
   * @type Int64Input
   */
  filterTo: Int64Input;
  /**
   * Error search query that narrows the issue's errors. Only matching errors are counted. Parentheses must be
   * balanced.
   * @type string
   */
  filterQuery?: string;
  /**
   * Comma-separated list of Product Analytics segment IDs to count the impact on. Up to 10 segments in total with
   * `filter[segment_names]`. Segments that aren't enabled in the organization for the requested entity are
   * ignored.
   * @type Array<string>
   */
  filterSegmentIds?: Array<string>;
  /**
   * Comma-separated list of Product Analytics segment names to count the impact on, case-insensitive. Up to 10
   * segments in total with `filter[segment_ids]`.
   * @type Array<string>
   */
  filterSegmentNames?: Array<string>;
  /**
   * Whether to list only the entries that belong to at least one requested segment. Without requested segments,
   * no entries are listed.
   * @type boolean
   */
  filterSegmentOnly?: boolean;
  /**
   * Maximum number of most affected entries to list. Entries of the requested segments can be listed in addition:
   * see `accounts` and `users` in the response.
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface ErrorTrackingApiGetErrorTrackingIssueImpactedUsersRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Start of the time window, inclusive, in milliseconds since the Unix epoch. The window is evaluated in whole
   * seconds: `filter[from]` is rounded down to the second. Must be in an earlier second than `filter[to]`,
   * otherwise the request returns 400.
   * @type Int64Input
   */
  filterFrom: Int64Input;
  /**
   * End of the time window, exclusive, in milliseconds since the Unix epoch. The window is evaluated in whole
   * seconds: `filter[to]` is rounded down to the second. To include the issue's latest error, use its `last_seen`
   * plus 1000.
   * @type Int64Input
   */
  filterTo: Int64Input;
  /**
   * Error search query that narrows the issue's errors. Only matching errors are counted. Parentheses must be
   * balanced.
   * @type string
   */
  filterQuery?: string;
  /**
   * Comma-separated list of Product Analytics segment IDs to count the impact on. Up to 10 segments in total with
   * `filter[segment_names]`. Segments that aren't enabled in the organization for the requested entity are
   * ignored.
   * @type Array<string>
   */
  filterSegmentIds?: Array<string>;
  /**
   * Comma-separated list of Product Analytics segment names to count the impact on, case-insensitive. Up to 10
   * segments in total with `filter[segment_ids]`.
   * @type Array<string>
   */
  filterSegmentNames?: Array<string>;
  /**
   * Whether to list only the entries that belong to at least one requested segment. Without requested segments,
   * no entries are listed.
   * @type boolean
   */
  filterSegmentOnly?: boolean;
  /**
   * Maximum number of most affected entries to list. Entries of the requested segments can be listed in addition:
   * see `accounts` and `users` in the response.
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface ErrorTrackingApiGetIssueRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Comma-separated list of relationship objects that should be included in the response.
   * Possible values are `assignee`, `bits_investigation`, `case`, `lifecycle`, `pull_requests`, `samples`,
   * `team_owners`, and `watches`.
   * Values must not contain spaces. `case` and `assignee` return nothing, without an error, if the caller lacks the `cases_read` permission.
   * `case` doesn't include the case's comments: read them with the Case Management `ListCaseTimeline` endpoint, using the case ID.
   * @type Array<GetIssueIncludeQueryParameterItem>
   */
  include?: Array<GetIssueIncludeQueryParameterItem>;
  /**
   * Comma-separated list of biases used to pick the samples returned with `include=samples`.
   * Requires `include=samples`. Defaults to all biases.
   * @type Array<IssueSampleBias>
   */
  filterSamplesBiases?: Array<IssueSampleBias>;
}

export interface ErrorTrackingApiGetIssueImpactRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Start of the time window, inclusive, in milliseconds since the Unix epoch. The window is evaluated in whole
   * seconds: `filter[from]` is rounded down to the second. Must be in an earlier second than `filter[to]`,
   * otherwise the request returns 400.
   * @type Int64Input
   */
  filterFrom: Int64Input;
  /**
   * End of the time window, exclusive, in milliseconds since the Unix epoch. The window is evaluated in whole
   * seconds: `filter[to]` is rounded down to the second. To include the issue's latest error, use its `last_seen`
   * plus 1000.
   * @type Int64Input
   */
  filterTo: Int64Input;
}

export interface ErrorTrackingApiListErrorTrackingSkipReasonsRequest {
  /**
   * Comma-separated list of skip reason IDs to return.
   * @type Array<string>
   */
  filterId?: Array<string>;
  /**
   * Comma-separated list of sources to include. Allowed values are `apm`, `logs`, `rum`, and `llmobs`.
   * @type Array<ErrorTrackingIngestionSource>
   */
  filterSource?: Array<ErrorTrackingIngestionSource>;
}

export interface ErrorTrackingApiRemoveErrorTrackingIssueTeamOwnerRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * ID of the team to remove from the issue's owners.
   * @type string
   */
  teamId: string;
}

export interface ErrorTrackingApiSearchIssuesRequest {
  /**
   * Search issues request payload.
   * @type IssuesSearchRequest
   */
  body: IssuesSearchRequest;
  /**
   * Comma-separated list of relationship objects that should be included in the response. Possible values are
   * `issue`, `issue.assignee`, `issue.bits_investigation`, `issue.case`, `issue.impacted_sessions`,
   * `issue.impacted_users`, `issue.pull_requests`, `issue.team_owners`, and `issue.watches`.
   * Search results don't include curated samples.
   * @type Array<SearchIssuesIncludeQueryParameterItem>
   */
  include?: Array<SearchIssuesIncludeQueryParameterItem>;
}

export interface ErrorTrackingApiSnoozeIssueRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Snooze issue request payload.
   * @type IssueSnoozeRequest
   */
  body: IssueSnoozeRequest;
}

export interface ErrorTrackingApiUpdateIssueAssigneeRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Update issue assignee request payload.
   * @type IssueUpdateAssigneeRequest
   */
  body: IssueUpdateAssigneeRequest;
}

export interface ErrorTrackingApiUpdateIssueStateRequest {
  /**
   * The identifier of the issue.
   * @type string
   */
  issueId: string;
  /**
   * Update issue state request payload.
   * @type IssueUpdateStateRequest
   */
  body: IssueUpdateStateRequest;
}

export class ErrorTrackingApi {
  private requestFactory: ErrorTrackingApiRequestFactory;
  private responseProcessor: ErrorTrackingApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: ErrorTrackingApiRequestFactory,
    responseProcessor?: ErrorTrackingApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new ErrorTrackingApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new ErrorTrackingApiResponseProcessor(configuration);
  }

  /**
   * Add a team as an owner of an issue by `issue_id`, with the `manual` reason. Adding a team that already owns the
   * issue keeps its current reason. The response includes the issue's team owners.
   * @param param The request object
   */
  public addErrorTrackingIssueTeamOwner(
    param: ErrorTrackingApiAddErrorTrackingIssueTeamOwnerRequest,
    options?: Configuration
  ): Promise<IssueResponse> {
    const requestContextPromise =
      this.requestFactory.addErrorTrackingIssueTeamOwner(
        param.issueId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.addErrorTrackingIssueTeamOwner(
            responseContext
          );
        });
    });
  }

  /**
   * Remove the assignee of an issue by `issue_id`.
   * @param param The request object
   */
  public deleteIssueAssignee(
    param: ErrorTrackingApiDeleteIssueAssigneeRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteIssueAssignee(
      param.issueId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteIssueAssignee(responseContext);
        });
    });
  }

  /**
   * Get counts of tracked and skipped errors per source over a time window, along with top breakdowns and event
   * search queries for each entry.
   * The response omits sources that you don't have read access to.
   * @param param The request object
   */
  public getErrorTrackingIngestionSummary(
    param: ErrorTrackingApiGetErrorTrackingIngestionSummaryRequest,
    options?: Configuration
  ): Promise<ErrorTrackingIngestionSummaryResponse> {
    const requestContextPromise =
      this.requestFactory.getErrorTrackingIngestionSummary(
        param.filterFrom,
        param.filterTo,
        param.filterQuery,
        param.filterSource,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getErrorTrackingIngestionSummary(
            responseContext
          );
        });
    });
  }

  /**
   * Get the accounts affected by an issue over a time window, most errors first, and the impact on the requested
   * Product Analytics account segments.
   * Returns 400 for a missing or invalid time window, or an invalid filter or `page[size]`. Returns 403 if the
   * caller lacks the `error_tracking_read` or `rum_apps_read` permission, or does not have access to the issue's
   * data. Returns 404 if the issue doesn't exist.
   * @param param The request object
   */
  public getErrorTrackingIssueImpactedAccounts(
    param: ErrorTrackingApiGetErrorTrackingIssueImpactedAccountsRequest,
    options?: Configuration
  ): Promise<IssueImpactedAccountsResponse> {
    const requestContextPromise =
      this.requestFactory.getErrorTrackingIssueImpactedAccounts(
        param.issueId,
        param.filterFrom,
        param.filterTo,
        param.filterQuery,
        param.filterSegmentIds,
        param.filterSegmentNames,
        param.filterSegmentOnly,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getErrorTrackingIssueImpactedAccounts(
            responseContext
          );
        });
    });
  }

  /**
   * Get the users affected by an issue over a time window, most errors first, and the impact on the requested
   * Product Analytics user segments.
   * Returns 400 for a missing or invalid time window, or an invalid filter or `page[size]`. Returns 403 if the
   * caller lacks the `error_tracking_read` or `rum_apps_read` permission, or does not have access to the issue's
   * data. Returns 404 if the issue doesn't exist.
   * @param param The request object
   */
  public getErrorTrackingIssueImpactedUsers(
    param: ErrorTrackingApiGetErrorTrackingIssueImpactedUsersRequest,
    options?: Configuration
  ): Promise<IssueImpactedUsersResponse> {
    const requestContextPromise =
      this.requestFactory.getErrorTrackingIssueImpactedUsers(
        param.issueId,
        param.filterFrom,
        param.filterTo,
        param.filterQuery,
        param.filterSegmentIds,
        param.filterSegmentNames,
        param.filterSegmentOnly,
        param.pageSize,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getErrorTrackingIssueImpactedUsers(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieve the full details for a specific error tracking issue, including attributes and relationships.
   * Returns 403 if the caller lacks the `error_tracking_read` permission or does not have access to the issue's data.
   * @param param The request object
   */
  public getIssue(
    param: ErrorTrackingApiGetIssueRequest,
    options?: Configuration
  ): Promise<IssueResponse> {
    const requestContextPromise = this.requestFactory.getIssue(
      param.issueId,
      param.include,
      param.filterSamplesBiases,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getIssue(responseContext);
        });
    });
  }

  /**
   * Get an issue's impact over a time window: its error counts by source, and the users, sessions, accounts,
   * RUM views, and endpoints it affects most.
   * Returns 403 if the caller lacks the `error_tracking_read` permission or does not have access to the issue's
   * data.
   * @param param The request object
   */
  public getIssueImpact(
    param: ErrorTrackingApiGetIssueImpactRequest,
    options?: Configuration
  ): Promise<IssueImpactResponse> {
    const requestContextPromise = this.requestFactory.getIssueImpact(
      param.issueId,
      param.filterFrom,
      param.filterTo,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getIssueImpact(responseContext);
        });
    });
  }

  /**
   * List the reasons Error Tracking can skip errors. Each skip reason includes its category, severity, the settings page
   * where it's managed, and per-source explanations, resolutions, and links.
   * @param param The request object
   */
  public listErrorTrackingSkipReasons(
    param: ErrorTrackingApiListErrorTrackingSkipReasonsRequest = {},
    options?: Configuration
  ): Promise<ErrorTrackingSkipReasonsResponse> {
    const requestContextPromise =
      this.requestFactory.listErrorTrackingSkipReasons(
        param.filterId,
        param.filterSource,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listErrorTrackingSkipReasons(
            responseContext
          );
        });
    });
  }

  /**
   * Remove a team from the owners of an issue by `issue_id` and `team_id`, whatever its ownership reason. Automatic
   * ownership does not add the team back. Removing a team that does not own the issue succeeds.
   * @param param The request object
   */
  public removeErrorTrackingIssueTeamOwner(
    param: ErrorTrackingApiRemoveErrorTrackingIssueTeamOwnerRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.removeErrorTrackingIssueTeamOwner(
        param.issueId,
        param.teamId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.removeErrorTrackingIssueTeamOwner(
            responseContext
          );
        });
    });
  }

  /**
   * Search issues endpoint allows you to programmatically search for issues within your organization. This endpoint returns a list of issues that match a given search query, following the event search syntax. The search results are limited to a maximum of 100 issues per issue state.
   * Returns 400 if neither `track` nor `persona` is specified, or if a `team_ids` value does not match an existing team.
   * @param param The request object
   */
  public searchIssues(
    param: ErrorTrackingApiSearchIssuesRequest,
    options?: Configuration
  ): Promise<IssuesSearchResponse> {
    const requestContextPromise = this.requestFactory.searchIssues(
      param.body,
      param.include,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.searchIssues(responseContext);
        });
    });
  }

  /**
   * Snooze an issue by `issue_id`: move it to `IGNORED` until a condition is met, then back to `OPEN`.
   * The condition can be a number of occurrences, a number of distinct values of an attribute such as `@usr.id`,
   * an elapsed time, or any or all of several conditions.
   * Snoozing an issue that is already snoozed replaces its snooze. Updating the state of the issue with
   * `UpdateIssueState` cancels the snooze.
   * The response includes the watch that reopens the issue.
   * @param param The request object
   */
  public snoozeIssue(
    param: ErrorTrackingApiSnoozeIssueRequest,
    options?: Configuration
  ): Promise<IssueResponse> {
    const requestContextPromise = this.requestFactory.snoozeIssue(
      param.issueId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.snoozeIssue(responseContext);
        });
    });
  }

  /**
   * Update the assignee of an issue by `issue_id`.
   * @param param The request object
   */
  public updateIssueAssignee(
    param: ErrorTrackingApiUpdateIssueAssigneeRequest,
    options?: Configuration
  ): Promise<IssueResponse> {
    const requestContextPromise = this.requestFactory.updateIssueAssignee(
      param.issueId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateIssueAssignee(responseContext);
        });
    });
  }

  /**
   * Update the state of an issue by `issue_id`. Use this endpoint to move an issue between states such as `OPEN`, `RESOLVED`, or `IGNORED`.
   * @param param The request object
   */
  public updateIssueState(
    param: ErrorTrackingApiUpdateIssueStateRequest,
    options?: Configuration
  ): Promise<IssueResponse> {
    const requestContextPromise = this.requestFactory.updateIssueState(
      param.issueId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateIssueState(responseContext);
        });
    });
  }
}

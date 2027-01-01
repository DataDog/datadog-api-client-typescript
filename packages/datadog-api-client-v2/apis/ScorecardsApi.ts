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
import { CampaignResponse } from "../models/CampaignResponse";
import { CreateCampaignRequest } from "../models/CreateCampaignRequest";
import { CreateRuleRequest } from "../models/CreateRuleRequest";
import { CreateRuleResponse } from "../models/CreateRuleResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { ListCampaignsResponse } from "../models/ListCampaignsResponse";
import { ListRulesResponse } from "../models/ListRulesResponse";
import { ListRulesResponseDataItem } from "../models/ListRulesResponseDataItem";
import { ListScorecardScoresResponse } from "../models/ListScorecardScoresResponse";
import { ListScorecardsResponse } from "../models/ListScorecardsResponse";
import { OutcomesBatchRequest } from "../models/OutcomesBatchRequest";
import { OutcomesBatchResponse } from "../models/OutcomesBatchResponse";
import { OutcomesResponse } from "../models/OutcomesResponse";
import { OutcomesResponseDataItem } from "../models/OutcomesResponseDataItem";
import { ScorecardScoresAggregation } from "../models/ScorecardScoresAggregation";
import { UpdateCampaignRequest } from "../models/UpdateCampaignRequest";
import { UpdateOutcomesAsyncRequest } from "../models/UpdateOutcomesAsyncRequest";
import { UpdateRuleRequest } from "../models/UpdateRuleRequest";
import { UpdateRuleResponse } from "../models/UpdateRuleResponse";

export class ScorecardsApiRequestFactory extends BaseAPIRequestFactory {
  public async createScorecardCampaign(
    body: CreateCampaignRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createScorecardCampaign");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/campaigns";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.createScorecardCampaign")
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
      ObjectSerializer.serialize(body, "CreateCampaignRequest", ""),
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

  public async createScorecardOutcomesBatch(
    body: OutcomesBatchRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createScorecardOutcomesBatch'");
    if (!_config.unstableOperations["v2.createScorecardOutcomesBatch"]) {
      throw new Error(
        "Unstable operation 'createScorecardOutcomesBatch' is disabled"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createScorecardOutcomesBatch");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/outcomes/batch";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.createScorecardOutcomesBatch")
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
      ObjectSerializer.serialize(body, "OutcomesBatchRequest", ""),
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

  public async createScorecardRule(
    body: CreateRuleRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createScorecardRule");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.createScorecardRule")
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
      ObjectSerializer.serialize(body, "CreateRuleRequest", ""),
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

  public async deleteScorecardCampaign(
    campaignId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'campaignId' is not null or undefined
    if (campaignId === null || campaignId === undefined) {
      throw new RequiredError("campaignId", "deleteScorecardCampaign");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/campaigns/{campaign_id}".replace(
      "{campaign_id}",
      encodeURIComponent(String(campaignId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.deleteScorecardCampaign")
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

  public async deleteScorecardRule(
    ruleId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "deleteScorecardRule");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/rules/{rule_id}".replace(
      "{rule_id}",
      encodeURIComponent(String(ruleId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.deleteScorecardRule")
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

  public async getScorecardCampaign(
    campaignId: string,
    include?: string,
    includeMeta?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'campaignId' is not null or undefined
    if (campaignId === null || campaignId === undefined) {
      throw new RequiredError("campaignId", "getScorecardCampaign");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/campaigns/{campaign_id}".replace(
      "{campaign_id}",
      encodeURIComponent(String(campaignId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.getScorecardCampaign")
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
        ObjectSerializer.serialize(include, "string", ""),
        ""
      );
    }
    if (includeMeta !== undefined) {
      requestContext.setQueryParam(
        "include_meta",
        ObjectSerializer.serialize(includeMeta, "boolean", ""),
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

  public async linkWorkflowToScorecardRule(
    ruleId: string,
    workflowId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'linkWorkflowToScorecardRule'");
    if (!_config.unstableOperations["v2.linkWorkflowToScorecardRule"]) {
      throw new Error(
        "Unstable operation 'linkWorkflowToScorecardRule' is disabled"
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "linkWorkflowToScorecardRule");
    }

    // verify required parameter 'workflowId' is not null or undefined
    if (workflowId === null || workflowId === undefined) {
      throw new RequiredError("workflowId", "linkWorkflowToScorecardRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/scorecard/rules/{rule_id}/workflow/{workflow_id}"
        .replace("{rule_id}", encodeURIComponent(String(ruleId)))
        .replace("{workflow_id}", encodeURIComponent(String(workflowId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.linkWorkflowToScorecardRule")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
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

  public async listScorecardCampaigns(
    pageSize?: Int64Input,
    pageLimit?: Int64Input,
    pageOffset?: Int64Input,
    filterCampaignName?: string,
    filterCampaignStatus?: string,
    filterCampaignOwner?: string,
    filterCampaignId?: string,
    filterRuleId?: string,
    filterRuleLevel?: string,
    filterRuleName?: string,
    filterRuleOwner?: string,
    filterRuleScorecardId?: string,
    filterRuleEnabled?: boolean,
    filterRuleCustom?: boolean,
    sort?: string,
    include?: string,
    includeMeta?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/scorecard/campaigns";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.listScorecardCampaigns")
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
    if (filterCampaignName !== undefined) {
      requestContext.setQueryParam(
        "filter[campaign][name]",
        ObjectSerializer.serialize(filterCampaignName, "string", ""),
        ""
      );
    }
    if (filterCampaignStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[campaign][status]",
        ObjectSerializer.serialize(filterCampaignStatus, "string", ""),
        ""
      );
    }
    if (filterCampaignOwner !== undefined) {
      requestContext.setQueryParam(
        "filter[campaign][owner]",
        ObjectSerializer.serialize(filterCampaignOwner, "string", ""),
        ""
      );
    }
    if (filterCampaignId !== undefined) {
      requestContext.setQueryParam(
        "filter[campaign][id]",
        ObjectSerializer.serialize(filterCampaignId, "string", ""),
        ""
      );
    }
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][id]",
        ObjectSerializer.serialize(filterRuleId, "string", ""),
        ""
      );
    }
    if (filterRuleLevel !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][level]",
        ObjectSerializer.serialize(filterRuleLevel, "string", ""),
        ""
      );
    }
    if (filterRuleName !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][name]",
        ObjectSerializer.serialize(filterRuleName, "string", ""),
        ""
      );
    }
    if (filterRuleOwner !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][owner]",
        ObjectSerializer.serialize(filterRuleOwner, "string", ""),
        ""
      );
    }
    if (filterRuleScorecardId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][scorecard_id]",
        ObjectSerializer.serialize(filterRuleScorecardId, "string", ""),
        ""
      );
    }
    if (filterRuleEnabled !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][enabled]",
        ObjectSerializer.serialize(filterRuleEnabled, "boolean", ""),
        ""
      );
    }
    if (filterRuleCustom !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][custom]",
        ObjectSerializer.serialize(filterRuleCustom, "boolean", ""),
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
    if (include !== undefined) {
      requestContext.setQueryParam(
        "include",
        ObjectSerializer.serialize(include, "string", ""),
        ""
      );
    }
    if (includeMeta !== undefined) {
      requestContext.setQueryParam(
        "include_meta",
        ObjectSerializer.serialize(includeMeta, "boolean", ""),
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

  public async listScorecardOutcomes(
    pageSize?: Int64Input,
    pageOffset?: Int64Input,
    include?: string,
    sort?: string,
    fieldsOutcome?: string,
    fieldsRule?: string,
    filterOutcomeServiceName?: string,
    filterOutcomeState?: string,
    filterRuleEnabled?: boolean,
    filterRuleIsEnabled?: boolean,
    filterRuleIsCustom?: boolean,
    filterRuleId?: string,
    filterRuleName?: string,
    filterRuleLevel?: string,
    filterRuleOwner?: string,
    filterRuleScorecardId?: string,
    filterCampaignId?: string,
    filterEntityReference?: string,
    filterEntityQuery?: string,
    filterEntityTags?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/scorecard/outcomes";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.listScorecardOutcomes")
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
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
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
    if (fieldsOutcome !== undefined) {
      requestContext.setQueryParam(
        "fields[outcome]",
        ObjectSerializer.serialize(fieldsOutcome, "string", ""),
        ""
      );
    }
    if (fieldsRule !== undefined) {
      requestContext.setQueryParam(
        "fields[rule]",
        ObjectSerializer.serialize(fieldsRule, "string", ""),
        ""
      );
    }
    if (filterOutcomeServiceName !== undefined) {
      requestContext.setQueryParam(
        "filter[outcome][service_name]",
        ObjectSerializer.serialize(filterOutcomeServiceName, "string", ""),
        ""
      );
    }
    if (filterOutcomeState !== undefined) {
      requestContext.setQueryParam(
        "filter[outcome][state]",
        ObjectSerializer.serialize(filterOutcomeState, "string", ""),
        ""
      );
    }
    if (filterRuleEnabled !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][enabled]",
        ObjectSerializer.serialize(filterRuleEnabled, "boolean", ""),
        ""
      );
    }
    if (filterRuleIsEnabled !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][is_enabled]",
        ObjectSerializer.serialize(filterRuleIsEnabled, "boolean", ""),
        ""
      );
    }
    if (filterRuleIsCustom !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][is_custom]",
        ObjectSerializer.serialize(filterRuleIsCustom, "boolean", ""),
        ""
      );
    }
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][id]",
        ObjectSerializer.serialize(filterRuleId, "string", ""),
        ""
      );
    }
    if (filterRuleName !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][name]",
        ObjectSerializer.serialize(filterRuleName, "string", ""),
        ""
      );
    }
    if (filterRuleLevel !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][level]",
        ObjectSerializer.serialize(filterRuleLevel, "string", ""),
        ""
      );
    }
    if (filterRuleOwner !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][owner]",
        ObjectSerializer.serialize(filterRuleOwner, "string", ""),
        ""
      );
    }
    if (filterRuleScorecardId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][scorecard_id]",
        ObjectSerializer.serialize(filterRuleScorecardId, "string", ""),
        ""
      );
    }
    if (filterCampaignId !== undefined) {
      requestContext.setQueryParam(
        "filter[campaign][id]",
        ObjectSerializer.serialize(filterCampaignId, "string", ""),
        ""
      );
    }
    if (filterEntityReference !== undefined) {
      requestContext.setQueryParam(
        "filter[entity][reference]",
        ObjectSerializer.serialize(filterEntityReference, "string", ""),
        ""
      );
    }
    if (filterEntityQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[entity][query]",
        ObjectSerializer.serialize(filterEntityQuery, "string", ""),
        ""
      );
    }
    if (filterEntityTags !== undefined) {
      requestContext.setQueryParam(
        "filter[entity][tags]",
        ObjectSerializer.serialize(filterEntityTags, "string", ""),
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

  public async listScorecardRules(
    pageSize?: Int64Input,
    pageOffset?: Int64Input,
    include?: string,
    filterRuleId?: string,
    filterRuleEnabled?: boolean,
    filterRuleCustom?: boolean,
    filterRuleName?: string,
    filterRuleDescription?: string,
    fieldsRule?: string,
    fieldsScorecard?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/scorecard/rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.listScorecardRules")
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
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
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
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][id]",
        ObjectSerializer.serialize(filterRuleId, "string", ""),
        ""
      );
    }
    if (filterRuleEnabled !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][enabled]",
        ObjectSerializer.serialize(filterRuleEnabled, "boolean", ""),
        ""
      );
    }
    if (filterRuleCustom !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][custom]",
        ObjectSerializer.serialize(filterRuleCustom, "boolean", ""),
        ""
      );
    }
    if (filterRuleName !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][name]",
        ObjectSerializer.serialize(filterRuleName, "string", ""),
        ""
      );
    }
    if (filterRuleDescription !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][description]",
        ObjectSerializer.serialize(filterRuleDescription, "string", ""),
        ""
      );
    }
    if (fieldsRule !== undefined) {
      requestContext.setQueryParam(
        "fields[rule]",
        ObjectSerializer.serialize(fieldsRule, "string", ""),
        ""
      );
    }
    if (fieldsScorecard !== undefined) {
      requestContext.setQueryParam(
        "fields[scorecard]",
        ObjectSerializer.serialize(fieldsScorecard, "string", ""),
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

  public async listScorecards(
    pageOffset?: Int64Input,
    pageSize?: Int64Input,
    filterScorecardId?: string,
    filterScorecardName?: string,
    filterScorecardDescription?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/scorecard/scorecards";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.listScorecards")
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
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
        ""
      );
    }
    if (filterScorecardId !== undefined) {
      requestContext.setQueryParam(
        "filter[scorecard][id]",
        ObjectSerializer.serialize(filterScorecardId, "string", ""),
        ""
      );
    }
    if (filterScorecardName !== undefined) {
      requestContext.setQueryParam(
        "filter[scorecard][name]",
        ObjectSerializer.serialize(filterScorecardName, "string", ""),
        ""
      );
    }
    if (filterScorecardDescription !== undefined) {
      requestContext.setQueryParam(
        "filter[scorecard][description]",
        ObjectSerializer.serialize(filterScorecardDescription, "string", ""),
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

  public async listScorecardScores(
    aggregation: ScorecardScoresAggregation,
    filterRuleId?: string,
    filterRuleName?: string,
    filterRuleLevel?: string,
    filterRuleScorecardId?: string,
    filterRuleIsCustom?: boolean,
    filterRuleIsEnabled?: boolean,
    filterRuleOwner?: string,
    filterCampaignId?: string,
    filterEntityReference?: string,
    filterEntityQuery?: string,
    filterEntityTags?: string,
    fieldsScore?: string,
    sort?: string,
    pageOffset?: Int64Input,
    pageSize?: Int64Input,
    pageLimit?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'aggregation' is not null or undefined
    if (aggregation === null || aggregation === undefined) {
      throw new RequiredError("aggregation", "listScorecardScores");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/scores/{aggregation}".replace(
      "{aggregation}",
      encodeURIComponent(String(aggregation))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.listScorecardScores")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][id]",
        ObjectSerializer.serialize(filterRuleId, "string", ""),
        ""
      );
    }
    if (filterRuleName !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][name]",
        ObjectSerializer.serialize(filterRuleName, "string", ""),
        ""
      );
    }
    if (filterRuleLevel !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][level]",
        ObjectSerializer.serialize(filterRuleLevel, "string", ""),
        ""
      );
    }
    if (filterRuleScorecardId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][scorecard_id]",
        ObjectSerializer.serialize(filterRuleScorecardId, "string", ""),
        ""
      );
    }
    if (filterRuleIsCustom !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][is_custom]",
        ObjectSerializer.serialize(filterRuleIsCustom, "boolean", ""),
        ""
      );
    }
    if (filterRuleIsEnabled !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][is_enabled]",
        ObjectSerializer.serialize(filterRuleIsEnabled, "boolean", ""),
        ""
      );
    }
    if (filterRuleOwner !== undefined) {
      requestContext.setQueryParam(
        "filter[rule][owner]",
        ObjectSerializer.serialize(filterRuleOwner, "string", ""),
        ""
      );
    }
    if (filterCampaignId !== undefined) {
      requestContext.setQueryParam(
        "filter[campaign][id]",
        ObjectSerializer.serialize(filterCampaignId, "string", ""),
        ""
      );
    }
    if (filterEntityReference !== undefined) {
      requestContext.setQueryParam(
        "filter[entity][reference]",
        ObjectSerializer.serialize(filterEntityReference, "string", ""),
        ""
      );
    }
    if (filterEntityQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[entity][query]",
        ObjectSerializer.serialize(filterEntityQuery, "string", ""),
        ""
      );
    }
    if (filterEntityTags !== undefined) {
      requestContext.setQueryParam(
        "filter[entity][tags]",
        ObjectSerializer.serialize(filterEntityTags, "string", ""),
        ""
      );
    }
    if (fieldsScore !== undefined) {
      requestContext.setQueryParam(
        "fields[score]",
        ObjectSerializer.serialize(fieldsScore, "string", ""),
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
    if (pageOffset !== undefined) {
      requestContext.setQueryParam(
        "page[offset]",
        ObjectSerializer.serialize(pageOffset, "number", "int64"),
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

  public async unlinkWorkflowFromScorecardRule(
    ruleId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'unlinkWorkflowFromScorecardRule'");
    if (!_config.unstableOperations["v2.unlinkWorkflowFromScorecardRule"]) {
      throw new Error(
        "Unstable operation 'unlinkWorkflowFromScorecardRule' is disabled"
      );
    }

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "unlinkWorkflowFromScorecardRule");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/rules/{rule_id}/workflow".replace(
      "{rule_id}",
      encodeURIComponent(String(ruleId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.unlinkWorkflowFromScorecardRule")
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

  public async updateScorecardCampaign(
    campaignId: string,
    body: UpdateCampaignRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'campaignId' is not null or undefined
    if (campaignId === null || campaignId === undefined) {
      throw new RequiredError("campaignId", "updateScorecardCampaign");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateScorecardCampaign");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/campaigns/{campaign_id}".replace(
      "{campaign_id}",
      encodeURIComponent(String(campaignId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.updateScorecardCampaign")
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
      ObjectSerializer.serialize(body, "UpdateCampaignRequest", ""),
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

  public async updateScorecardOutcomes(
    body: UpdateOutcomesAsyncRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateScorecardOutcomes");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/outcomes";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.updateScorecardOutcomes")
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
      ObjectSerializer.serialize(body, "UpdateOutcomesAsyncRequest", ""),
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

  public async updateScorecardRule(
    ruleId: string,
    body: UpdateRuleRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "updateScorecardRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateScorecardRule");
    }

    // Path Params
    const localVarPath = "/api/v2/scorecard/rules/{rule_id}".replace(
      "{rule_id}",
      encodeURIComponent(String(ruleId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.ScorecardsApi.updateScorecardRule")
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
      ObjectSerializer.serialize(body, "UpdateRuleRequest", ""),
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

export class ScorecardsApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createScorecardCampaign
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createScorecardCampaign(
    response: ResponseContext
  ): Promise<CampaignResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: CampaignResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CampaignResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CampaignResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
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
      const body: CampaignResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CampaignResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CampaignResponse;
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
   * @params response Response returned by the server for a request to createScorecardOutcomesBatch
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createScorecardOutcomesBatch(
    response: ResponseContext
  ): Promise<OutcomesBatchResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: OutcomesBatchResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "OutcomesBatchResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as OutcomesBatchResponse;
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
      const body: OutcomesBatchResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "OutcomesBatchResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as OutcomesBatchResponse;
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
   * @params response Response returned by the server for a request to createScorecardRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createScorecardRule(
    response: ResponseContext
  ): Promise<CreateRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: CreateRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CreateRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CreateRuleResponse;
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
      const body: CreateRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CreateRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CreateRuleResponse;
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
   * @params response Response returned by the server for a request to deleteScorecardCampaign
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteScorecardCampaign(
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
   * @params response Response returned by the server for a request to deleteScorecardRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteScorecardRule(response: ResponseContext): Promise<void> {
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
   * @params response Response returned by the server for a request to getScorecardCampaign
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getScorecardCampaign(
    response: ResponseContext
  ): Promise<CampaignResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CampaignResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CampaignResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CampaignResponse;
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
      const body: CampaignResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CampaignResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CampaignResponse;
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
   * @params response Response returned by the server for a request to linkWorkflowToScorecardRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async linkWorkflowToScorecardRule(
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
   * @params response Response returned by the server for a request to listScorecardCampaigns
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listScorecardCampaigns(
    response: ResponseContext
  ): Promise<ListCampaignsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListCampaignsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListCampaignsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListCampaignsResponse;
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
      const body: ListCampaignsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListCampaignsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListCampaignsResponse;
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
   * @params response Response returned by the server for a request to listScorecardOutcomes
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listScorecardOutcomes(
    response: ResponseContext
  ): Promise<OutcomesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: OutcomesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "OutcomesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as OutcomesResponse;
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
      const body: OutcomesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "OutcomesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as OutcomesResponse;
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
   * @params response Response returned by the server for a request to listScorecardRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listScorecardRules(
    response: ResponseContext
  ): Promise<ListRulesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListRulesResponse;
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
      const body: ListRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListRulesResponse;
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
   * @params response Response returned by the server for a request to listScorecards
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listScorecards(
    response: ResponseContext
  ): Promise<ListScorecardsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListScorecardsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListScorecardsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListScorecardsResponse;
      return body;
    }
    if (response.httpStatusCode === 403 || response.httpStatusCode === 429) {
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
      const body: ListScorecardsResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListScorecardsResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListScorecardsResponse;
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
   * @params response Response returned by the server for a request to listScorecardScores
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listScorecardScores(
    response: ResponseContext
  ): Promise<ListScorecardScoresResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ListScorecardScoresResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListScorecardScoresResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListScorecardScoresResponse;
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
      const body: ListScorecardScoresResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "ListScorecardScoresResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as ListScorecardScoresResponse;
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
   * @params response Response returned by the server for a request to unlinkWorkflowFromScorecardRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async unlinkWorkflowFromScorecardRule(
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
   * @params response Response returned by the server for a request to updateScorecardCampaign
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateScorecardCampaign(
    response: ResponseContext
  ): Promise<CampaignResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CampaignResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CampaignResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CampaignResponse;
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
      const body: CampaignResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CampaignResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CampaignResponse;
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
   * @params response Response returned by the server for a request to updateScorecardOutcomes
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateScorecardOutcomes(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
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
   * @params response Response returned by the server for a request to updateScorecardRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateScorecardRule(
    response: ResponseContext
  ): Promise<UpdateRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: UpdateRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpdateRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpdateRuleResponse;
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
      const body: UpdateRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "UpdateRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as UpdateRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface ScorecardsApiCreateScorecardCampaignRequest {
  /**
   * Campaign data.
   * @type CreateCampaignRequest
   */
  body: CreateCampaignRequest;
}

export interface ScorecardsApiCreateScorecardOutcomesBatchRequest {
  /**
   * Set of scorecard outcomes.
   * @type OutcomesBatchRequest
   */
  body: OutcomesBatchRequest;
}

export interface ScorecardsApiCreateScorecardRuleRequest {
  /**
   * Rule attributes.
   * @type CreateRuleRequest
   */
  body: CreateRuleRequest;
}

export interface ScorecardsApiDeleteScorecardCampaignRequest {
  /**
   * Campaign ID or key.
   * @type string
   */
  campaignId: string;
}

export interface ScorecardsApiDeleteScorecardRuleRequest {
  /**
   * The ID of the rule.
   * @type string
   */
  ruleId: string;
}

export interface ScorecardsApiGetScorecardCampaignRequest {
  /**
   * Campaign ID or key.
   * @type string
   */
  campaignId: string;
  /**
   * Set to `scores` to return the score of the campaign and of its rules in `included`. Other values return 400.
   * @type string
   */
  include?: string;
  /**
   * Set to `true` to return the entity and rule counts of the campaign in its `meta`.
   * @type boolean
   */
  includeMeta?: boolean;
}

export interface ScorecardsApiLinkWorkflowToScorecardRuleRequest {
  /**
   * The ID of the rule.
   * @type string
   */
  ruleId: string;
  /**
   * The ID of the workflow to link, a UUID.
   * @type string
   */
  workflowId: string;
}

export interface ScorecardsApiListScorecardCampaignsRequest {
  /**
   * Maximum number of campaigns to return, up to 25. Larger values are lowered to 25.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Deprecated. Maximum number of campaigns to return. Use `page[size]` instead.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
  /**
   * Offset for pagination.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Filter campaigns by name (full-text search).
   * @type string
   */
  filterCampaignName?: string;
  /**
   * Filter campaigns by status, as a comma-separated list of `not_started`, `in_progress`, and `completed`. Other values return 400.
   * @type string
   */
  filterCampaignStatus?: string;
  /**
   * Filter campaigns by owning team IDs, as a comma-separated list.
   * @type string
   */
  filterCampaignOwner?: string;
  /**
   * Filter campaigns by IDs, as a comma-separated list of UUIDs. Other values return 400.
   * @type string
   */
  filterCampaignId?: string;
  /**
   * Return campaigns that contain one of these rules, as a comma-separated list of rule IDs.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Return campaigns that contain a rule of one of these levels, as a comma-separated list. Values that are not numbers return 400.
   * @type string
   */
  filterRuleLevel?: string;
  /**
   * Return campaigns that contain a rule with this name.
   * @type string
   */
  filterRuleName?: string;
  /**
   * Return campaigns that contain a rule owned by one of these team handles, as a comma-separated list.
   * @type string
   */
  filterRuleOwner?: string;
  /**
   * Return campaigns that contain a rule of one of these scorecards, as a comma-separated list of scorecard IDs.
   * @type string
   */
  filterRuleScorecardId?: string;
  /**
   * Return campaigns that contain an enabled (`true`) or disabled (`false`) rule.
   * @type boolean
   */
  filterRuleEnabled?: boolean;
  /**
   * Return campaigns that contain a custom (`true`) or built-in (`false`) rule.
   * @type boolean
   */
  filterRuleCustom?: boolean;
  /**
   * Comma-separated list of fields to sort by: `name`, `key`, `urgency`, `due_date`, `status`, `priority`, `created_at`, or `modified_at`.
   * Prefix a field with `-` to sort in descending order. Unknown fields are ignored.
   * @type string
   */
  sort?: string;
  /**
   * Set to `scores` to return the score of each campaign and of its rules in `included`. Other values return 400.
   * @type string
   */
  include?: string;
  /**
   * Set to `true` to return the entity and rule counts of each campaign in its `meta`.
   * @type boolean
   */
  includeMeta?: boolean;
}

export interface ScorecardsApiListScorecardOutcomesRequest {
  /**
   * Number of outcomes to return, up to 1000.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Specific offset to use as the beginning of the returned page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Comma-separated list of related resources to return in `included`: `rule`, `entity`, `scorecard`, and `execution_state` (with `rule`, the latest evaluation and indexing of each rule). Unknown values are ignored.
   * @type string
   */
  include?: string;
  /**
   * Comma-separated list of fields to sort by: `entity`, `entity.kind`, `entity.name`, `rule`, `rule.name`, `source`, `state`, `created_at`, `modified_at`, or `modified_by`.
   * Prefix a field with `-` to sort in descending order. Unknown fields are ignored.
   * @type string
   */
  sort?: string;
  /**
   * Deprecated. Return only specified values in the outcome attributes.
   * @type string
   */
  fieldsOutcome?: string;
  /**
   * Return only specified values in the included rule details.
   * @type string
   */
  fieldsRule?: string;
  /**
   * Deprecated. Filter outcomes on a specific service name. Use `filter[entity][reference]=service:NAME` or `filter[entity][query]` instead.
   * @type string
   */
  filterOutcomeServiceName?: string;
  /**
   * Filter outcomes by state, as a comma-separated list of `pass`, `fail`, `skip`, and `n/a` (no data). Other values return 400.
   * @type string
   */
  filterOutcomeState?: string;
  /**
   * Deprecated. Filter outcomes based on whether a rule is enabled or disabled. Use `filter[rule][is_enabled]` instead.
   * @type boolean
   */
  filterRuleEnabled?: boolean;
  /**
   * Filter outcomes on whether their rule is enabled (`true`) or disabled (`false`).
   * @type boolean
   */
  filterRuleIsEnabled?: boolean;
  /**
   * Filter outcomes on whether their rule is a custom rule (`true`) or a built-in rule (`false`).
   * @type boolean
   */
  filterRuleIsCustom?: boolean;
  /**
   * Filter outcomes on rule IDs, as a comma-separated list.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Filter outcomes based on rule name.
   * @type string
   */
  filterRuleName?: string;
  /**
   * Filter outcomes on rule levels, as a comma-separated list.
   * @type string
   */
  filterRuleLevel?: string;
  /**
   * Filter outcomes on the team handles that own their rule, as a comma-separated list.
   * @type string
   */
  filterRuleOwner?: string;
  /**
   * Filter outcomes on the scorecards of their rule, as a comma-separated list of scorecard IDs.
   * @type string
   */
  filterRuleScorecardId?: string;
  /**
   * Filter outcomes on the campaigns that contain their entity and rule, as a comma-separated list of campaign IDs.
   * @type string
   */
  filterCampaignId?: string;
  /**
   * Filter outcomes on one entity, as an entity reference such as `service:my-service`. An invalid reference returns 400.
   * @type string
   */
  filterEntityReference?: string;
  /**
   * Filter outcomes with an entity query, such as `kind:service AND team:my-team`. An invalid query returns 400.
   * @type string
   */
  filterEntityQuery?: string;
  /**
   * Filter outcomes on entity tags, as a comma-separated list. An outcome matches when its entity has any of the tags.
   * @type string
   */
  filterEntityTags?: string;
}

export interface ScorecardsApiListScorecardRulesRequest {
  /**
   * Number of items to return per page. The maximum allowed value is 100.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Specific offset to use as the beginning of the returned page.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Comma-separated list of related resources to return in `included`. Unknown values are ignored.
   * - `scorecard`: the scorecard of each rule.
   * - `policy_scope`: the entities each rule applies to.
   * - `policy_scope_diagnostics`: the parts of a legacy `scope_query` that the policy scope cannot express.
   * - `scope`: the legacy scope of each rule. Use `policy_scope` instead.
   * - `template`: the default DDSQL query of built-in rules.
   * - `execution_state`: the latest evaluation and indexing of each rule, to know when its outcomes are up to date.
   * @type string
   */
  include?: string;
  /**
   * Filter the rules on rule IDs, as a comma-separated list.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Filter for enabled rules only.
   * @type boolean
   */
  filterRuleEnabled?: boolean;
  /**
   * Filter for custom rules only.
   * @type boolean
   */
  filterRuleCustom?: boolean;
  /**
   * Filter rules on the rule name.
   * @type string
   */
  filterRuleName?: string;
  /**
   * Filter rules on the rule description.
   * @type string
   */
  filterRuleDescription?: string;
  /**
   * Return only specific fields in the response for rule attributes.
   * @type string
   */
  fieldsRule?: string;
  /**
   * Return only specific fields in the included response for scorecard attributes.
   * @type string
   */
  fieldsScorecard?: string;
}

export interface ScorecardsApiListScorecardsRequest {
  /**
   * Offset for pagination.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Maximum number of scorecards to return.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Filter by scorecard ID.
   * @type string
   */
  filterScorecardId?: string;
  /**
   * Filter by scorecard name (partial match).
   * @type string
   */
  filterScorecardName?: string;
  /**
   * Filter by scorecard description (partial match).
   * @type string
   */
  filterScorecardDescription?: string;
}

export interface ScorecardsApiListScorecardScoresRequest {
  /**
   * The type of scores being requested.
   * @type ScorecardScoresAggregation
   */
  aggregation: ScorecardScoresAggregation;
  /**
   * Filter scores by rule ID(s), comma-separated.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Filter scores by rule name.
   * @type string
   */
  filterRuleName?: string;
  /**
   * Filter scores by rule level(s), comma-separated.
   * @type string
   */
  filterRuleLevel?: string;
  /**
   * Filter scores by scorecard ID(s), comma-separated.
   * @type string
   */
  filterRuleScorecardId?: string;
  /**
   * Filter scores to show only custom rules.
   * @type boolean
   */
  filterRuleIsCustom?: boolean;
  /**
   * Filter scores to show only enabled rules.
   * @type boolean
   */
  filterRuleIsEnabled?: boolean;
  /**
   * Filter scores by the team handles that own the rules, comma-separated.
   * @type string
   */
  filterRuleOwner?: string;
  /**
   * Filter scores to the entities and rules of these campaigns, as a comma-separated list of campaign IDs.
   * @type string
   */
  filterCampaignId?: string;
  /**
   * Filter scores to one entity, as an entity reference such as `service:my-service`. An invalid reference returns 400.
   * @type string
   */
  filterEntityReference?: string;
  /**
   * Filter scores with an entity query, such as `kind:service AND team:my-team`. Use it for entity tags, facets, negations, and wildcards. An invalid query returns 400.
   * @type string
   */
  filterEntityQuery?: string;
  /**
   * Filter scores on entity tags, as a comma-separated list. An entity matches when it has any of the tags.
   * @type string
   */
  filterEntityTags?: string;
  /**
   * Sparse fieldset for scores: return only these score attributes. `level` (with `by-entity`) adds the rule level, and `total_entities` (with `by-team`) adds the number of entities. Requesting both returns 400.
   * @type string
   */
  fieldsScore?: string;
  /**
   * Comma-separated list of fields to sort by: `score`, `id`, `count` (the denominator), `total_fail`, or `entity_name` (with `by-entity` only).
   * Prefix a field with `-` to sort in descending order. Other fields are ignored.
   * @type string
   */
  sort?: string;
  /**
   * Offset for pagination.
   * @type Int64Input
   */
  pageOffset?: Int64Input;
  /**
   * Number of scores to return, up to 10,000. Larger values are lowered to 10,000.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Deprecated. Number of scores to return, up to 10,000. Use `page[size]` instead.
   * @type Int64Input
   */
  pageLimit?: Int64Input;
}

export interface ScorecardsApiUnlinkWorkflowFromScorecardRuleRequest {
  /**
   * The ID of the rule.
   * @type string
   */
  ruleId: string;
}

export interface ScorecardsApiUpdateScorecardCampaignRequest {
  /**
   * Campaign ID or key.
   * @type string
   */
  campaignId: string;
  /**
   * Campaign data.
   * @type UpdateCampaignRequest
   */
  body: UpdateCampaignRequest;
}

export interface ScorecardsApiUpdateScorecardOutcomesRequest {
  /**
   * Set of scorecard outcomes.
   * @type UpdateOutcomesAsyncRequest
   */
  body: UpdateOutcomesAsyncRequest;
}

export interface ScorecardsApiUpdateScorecardRuleRequest {
  /**
   * The ID of the rule.
   * @type string
   */
  ruleId: string;
  /**
   * Rule attributes.
   * @type UpdateRuleRequest
   */
  body: UpdateRuleRequest;
}

export class ScorecardsApi {
  private requestFactory: ScorecardsApiRequestFactory;
  private responseProcessor: ScorecardsApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: ScorecardsApiRequestFactory,
    responseProcessor?: ScorecardsApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new ScorecardsApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new ScorecardsApiResponseProcessor(configuration);
  }

  /**
   * Creates a new scorecard campaign. A key already used in the organization returns 409.
   * The response includes the campaign's `policy_scope` in `included` when the campaign has a scope.
   * @param param The request object
   */
  public createScorecardCampaign(
    param: ScorecardsApiCreateScorecardCampaignRequest,
    options?: Configuration
  ): Promise<CampaignResponse> {
    const requestContextPromise = this.requestFactory.createScorecardCampaign(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createScorecardCampaign(
            responseContext
          );
        });
    });
  }

  /**
   * Sets multiple service-rule outcomes in a single batched request.
   * @param param The request object
   */
  public createScorecardOutcomesBatch(
    param: ScorecardsApiCreateScorecardOutcomesBatchRequest,
    options?: Configuration
  ): Promise<OutcomesBatchResponse> {
    const requestContextPromise =
      this.requestFactory.createScorecardOutcomesBatch(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createScorecardOutcomesBatch(
            responseContext
          );
        });
    });
  }

  /**
   * Creates a new rule. `enabled` defaults to `true` and `level` defaults to `3`.
   * To create a rule evaluated by Datadog, send `policy_type: ddsql` with a DDSQL query in `policy_definition`; Datadog runs the query before saving the rule.
   * To create a manual rule, omit both and post its outcomes with the outcomes API, or link a workflow that posts them.
   * A rule name already used in the organization, an unknown `scorecard_id`, or an invalid DDSQL query returns 400. For an invalid query, the `code` field of the error in the raw response body is the reason, such as `invalid_syntax` or `missing_columns`.
   * @param param The request object
   */
  public createScorecardRule(
    param: ScorecardsApiCreateScorecardRuleRequest,
    options?: Configuration
  ): Promise<CreateRuleResponse> {
    const requestContextPromise = this.requestFactory.createScorecardRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createScorecardRule(responseContext);
        });
    });
  }

  /**
   * Deletes a single campaign by ID or key. A `campaign_id` that is a UUID is read as the campaign ID; any other value is read as the campaign key.
   * @param param The request object
   */
  public deleteScorecardCampaign(
    param: ScorecardsApiDeleteScorecardCampaignRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteScorecardCampaign(
      param.campaignId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteScorecardCampaign(
            responseContext
          );
        });
    });
  }

  /**
   * Deletes a single rule. When it is the last rule of its scorecard, the scorecard is deleted too, and the response is 200 with the deleted rule in `data`.
   * Otherwise, the response is 204 with no body.
   * @param param The request object
   */
  public deleteScorecardRule(
    param: ScorecardsApiDeleteScorecardRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteScorecardRule(
      param.ruleId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteScorecardRule(responseContext);
        });
    });
  }

  /**
   * Fetches a single campaign by ID or key. A `campaign_id` that is a UUID is read as the campaign ID; any other value is read as the campaign key.
   * @param param The request object
   */
  public getScorecardCampaign(
    param: ScorecardsApiGetScorecardCampaignRequest,
    options?: Configuration
  ): Promise<CampaignResponse> {
    const requestContextPromise = this.requestFactory.getScorecardCampaign(
      param.campaignId,
      param.include,
      param.includeMeta,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getScorecardCampaign(responseContext);
        });
    });
  }

  /**
   * Links a workflow to a rule, replacing any workflow already linked. Linking does not run the workflow: the workflow runs on its own trigger, such as a schedule, and posts the rule's outcomes with the outcomes API.
   * The link lets the Scorecards UI show the workflow and its runs on the rule. Datadog checks only that `workflow_id` is a UUID, not that the workflow exists.
   * @param param The request object
   */
  public linkWorkflowToScorecardRule(
    param: ScorecardsApiLinkWorkflowToScorecardRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.linkWorkflowToScorecardRule(
        param.ruleId,
        param.workflowId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.linkWorkflowToScorecardRule(
            responseContext
          );
        });
    });
  }

  /**
   * Fetches all scorecard campaigns. Filters on campaign attributes and on rules combine: a campaign is returned when it matches the campaign filters and contains at least one rule that matches the rule filters.
   * @param param The request object
   */
  public listScorecardCampaigns(
    param: ScorecardsApiListScorecardCampaignsRequest = {},
    options?: Configuration
  ): Promise<ListCampaignsResponse> {
    const requestContextPromise = this.requestFactory.listScorecardCampaigns(
      param.pageSize,
      param.pageLimit,
      param.pageOffset,
      param.filterCampaignName,
      param.filterCampaignStatus,
      param.filterCampaignOwner,
      param.filterCampaignId,
      param.filterRuleId,
      param.filterRuleLevel,
      param.filterRuleName,
      param.filterRuleOwner,
      param.filterRuleScorecardId,
      param.filterRuleEnabled,
      param.filterRuleCustom,
      param.sort,
      param.include,
      param.includeMeta,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listScorecardCampaigns(responseContext);
        });
    });
  }

  /**
   * Fetches rule outcomes. The request must have at least one of these filters, or it returns 400: `filter[rule][id]`, `filter[rule][scorecard_id]`, `filter[rule][name]`, `filter[rule][level]`, `filter[rule][owner]`, `filter[rule][is_enabled]`, `filter[rule][is_custom]`, `filter[campaign][id]`, `filter[entity][tags]`, `filter[entity][query]`, `filter[entity][reference]`, or the deprecated `filter[outcome][service_name]`.
   * To list the outcomes of every enabled rule, add `filter[rule][is_enabled]=true`.
   * Outcomes written through the API show up after asynchronous processing, usually within a few minutes.
   * @param param The request object
   */
  public listScorecardOutcomes(
    param: ScorecardsApiListScorecardOutcomesRequest = {},
    options?: Configuration
  ): Promise<OutcomesResponse> {
    const requestContextPromise = this.requestFactory.listScorecardOutcomes(
      param.pageSize,
      param.pageOffset,
      param.include,
      param.sort,
      param.fieldsOutcome,
      param.fieldsRule,
      param.filterOutcomeServiceName,
      param.filterOutcomeState,
      param.filterRuleEnabled,
      param.filterRuleIsEnabled,
      param.filterRuleIsCustom,
      param.filterRuleId,
      param.filterRuleName,
      param.filterRuleLevel,
      param.filterRuleOwner,
      param.filterRuleScorecardId,
      param.filterCampaignId,
      param.filterEntityReference,
      param.filterEntityQuery,
      param.filterEntityTags,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listScorecardOutcomes(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listScorecardOutcomes returning a generator with all the items.
   */
  public async *listScorecardOutcomesWithPagination(
    param: ScorecardsApiListScorecardOutcomesRequest = {},
    options?: Configuration
  ): AsyncGenerator<OutcomesResponseDataItem> {
    let pageSize = 1000;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listScorecardOutcomes(
        param.pageSize,
        param.pageOffset,
        param.include,
        param.sort,
        param.fieldsOutcome,
        param.fieldsRule,
        param.filterOutcomeServiceName,
        param.filterOutcomeState,
        param.filterRuleEnabled,
        param.filterRuleIsEnabled,
        param.filterRuleIsCustom,
        param.filterRuleId,
        param.filterRuleName,
        param.filterRuleLevel,
        param.filterRuleOwner,
        param.filterRuleScorecardId,
        param.filterCampaignId,
        param.filterEntityReference,
        param.filterEntityQuery,
        param.filterEntityTags,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listScorecardOutcomes(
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
   * Fetch all rules.
   * @param param The request object
   */
  public listScorecardRules(
    param: ScorecardsApiListScorecardRulesRequest = {},
    options?: Configuration
  ): Promise<ListRulesResponse> {
    const requestContextPromise = this.requestFactory.listScorecardRules(
      param.pageSize,
      param.pageOffset,
      param.include,
      param.filterRuleId,
      param.filterRuleEnabled,
      param.filterRuleCustom,
      param.filterRuleName,
      param.filterRuleDescription,
      param.fieldsRule,
      param.fieldsScorecard,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listScorecardRules(responseContext);
        });
    });
  }

  /**
   * Provide a paginated version of listScorecardRules returning a generator with all the items.
   */
  public async *listScorecardRulesWithPagination(
    param: ScorecardsApiListScorecardRulesRequest = {},
    options?: Configuration
  ): AsyncGenerator<ListRulesResponseDataItem> {
    let pageSize = 10;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext = await this.requestFactory.listScorecardRules(
        param.pageSize,
        param.pageOffset,
        param.include,
        param.filterRuleId,
        param.filterRuleEnabled,
        param.filterRuleCustom,
        param.filterRuleName,
        param.filterRuleDescription,
        param.fieldsRule,
        param.fieldsScorecard,
        options
      );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listScorecardRules(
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
   * Fetches all scorecards.
   * @param param The request object
   */
  public listScorecards(
    param: ScorecardsApiListScorecardsRequest = {},
    options?: Configuration
  ): Promise<ListScorecardsResponse> {
    const requestContextPromise = this.requestFactory.listScorecards(
      param.pageOffset,
      param.pageSize,
      param.filterScorecardId,
      param.filterScorecardName,
      param.filterScorecardDescription,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listScorecards(responseContext);
        });
    });
  }

  /**
   * Returns a list of scorecard scores for each aggregation type, with score breakdowns.
   * @param param The request object
   */
  public listScorecardScores(
    param: ScorecardsApiListScorecardScoresRequest,
    options?: Configuration
  ): Promise<ListScorecardScoresResponse> {
    const requestContextPromise = this.requestFactory.listScorecardScores(
      param.aggregation,
      param.filterRuleId,
      param.filterRuleName,
      param.filterRuleLevel,
      param.filterRuleScorecardId,
      param.filterRuleIsCustom,
      param.filterRuleIsEnabled,
      param.filterRuleOwner,
      param.filterCampaignId,
      param.filterEntityReference,
      param.filterEntityQuery,
      param.filterEntityTags,
      param.fieldsScore,
      param.sort,
      param.pageOffset,
      param.pageSize,
      param.pageLimit,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listScorecardScores(responseContext);
        });
    });
  }

  /**
   * Removes the link between a rule and its workflow. The workflow itself is not changed and keeps running on its own trigger.
   * Returns 204 also when no workflow is linked.
   * @param param The request object
   */
  public unlinkWorkflowFromScorecardRule(
    param: ScorecardsApiUnlinkWorkflowFromScorecardRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.unlinkWorkflowFromScorecardRule(
        param.ruleId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.unlinkWorkflowFromScorecardRule(
            responseContext
          );
        });
    });
  }

  /**
   * Updates an existing campaign, selected by ID or key: a `campaign_id` that is a UUID is read as the campaign ID; any other value is read as the campaign key.
   * The update replaces the campaign; see the request attributes for the fields that are required or cleared. The ID and the key of a campaign cannot be changed.
   * @param param The request object
   */
  public updateScorecardCampaign(
    param: ScorecardsApiUpdateScorecardCampaignRequest,
    options?: Configuration
  ): Promise<CampaignResponse> {
    const requestContextPromise = this.requestFactory.updateScorecardCampaign(
      param.campaignId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateScorecardCampaign(
            responseContext
          );
        });
    });
  }

  /**
   * Updates multiple scorecard rule outcomes in a single batched request.
   * @param param The request object
   */
  public updateScorecardOutcomes(
    param: ScorecardsApiUpdateScorecardOutcomesRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.updateScorecardOutcomes(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateScorecardOutcomes(
            responseContext
          );
        });
    });
  }

  /**
   * Updates an existing rule. The update replaces the rule: an omitted `description`, `owner`, or scope is cleared, and an omitted `enabled` becomes `true`.
   * An omitted `level` is kept, and omitting both `policy_type` and `policy_definition` keeps the stored policy.
   * For a rule defined in a Git repository, the policy and scope in the request are ignored.
   * A rule name already used in the organization, an unknown `scorecard_id`, or an invalid DDSQL query returns 400. For an invalid query, the `code` field of the error in the raw response body is the reason, such as `invalid_syntax` or `missing_columns`.
   * @param param The request object
   */
  public updateScorecardRule(
    param: ScorecardsApiUpdateScorecardRuleRequest,
    options?: Configuration
  ): Promise<UpdateRuleResponse> {
    const requestContextPromise = this.requestFactory.updateScorecardRule(
      param.ruleId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateScorecardRule(responseContext);
        });
    });
  }
}

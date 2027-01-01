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
import { CreateDeploymentGateEvaluationFeedbackRequest } from "../models/CreateDeploymentGateEvaluationFeedbackRequest";
import { CreateDeploymentGateParams } from "../models/CreateDeploymentGateParams";
import { CreateDeploymentRuleParams } from "../models/CreateDeploymentRuleParams";
import { DeploymentGateEvaluationData } from "../models/DeploymentGateEvaluationData";
import { DeploymentGateEvaluationFeedbackListResponse } from "../models/DeploymentGateEvaluationFeedbackListResponse";
import { DeploymentGateEvaluationsResponse } from "../models/DeploymentGateEvaluationsResponse";
import { DeploymentGateFeedbackData } from "../models/DeploymentGateFeedbackData";
import { DeploymentGateFeedbackListResponse } from "../models/DeploymentGateFeedbackListResponse";
import { DeploymentGateFeedbackResponse } from "../models/DeploymentGateFeedbackResponse";
import { DeploymentGateResponse } from "../models/DeploymentGateResponse";
import { DeploymentGateRuleEvaluationData } from "../models/DeploymentGateRuleEvaluationData";
import { DeploymentGateRuleEvaluationsResponse } from "../models/DeploymentGateRuleEvaluationsResponse";
import { DeploymentGateRuleEvaluationType } from "../models/DeploymentGateRuleEvaluationType";
import { DeploymentGateRulesResponse } from "../models/DeploymentGateRulesResponse";
import { DeploymentGatesEvaluationRequest } from "../models/DeploymentGatesEvaluationRequest";
import { DeploymentGatesEvaluationResponse } from "../models/DeploymentGatesEvaluationResponse";
import { DeploymentGatesEvaluationResultResponse } from "../models/DeploymentGatesEvaluationResultResponse";
import { DeploymentGatesEvaluationResultResponseAttributesGateStatus } from "../models/DeploymentGatesEvaluationResultResponseAttributesGateStatus";
import { DeploymentGatesListResponse } from "../models/DeploymentGatesListResponse";
import { DeploymentRuleResponse } from "../models/DeploymentRuleResponse";
import { HTTPCDGatesBadRequestResponse } from "../models/HTTPCDGatesBadRequestResponse";
import { HTTPCDGatesNotFoundResponse } from "../models/HTTPCDGatesNotFoundResponse";
import { HTTPCDRulesNotFoundResponse } from "../models/HTTPCDRulesNotFoundResponse";
import { HTTPCIAppErrors } from "../models/HTTPCIAppErrors";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { UpdateDeploymentGateEvaluationFeedbackRequest } from "../models/UpdateDeploymentGateEvaluationFeedbackRequest";
import { UpdateDeploymentGateParams } from "../models/UpdateDeploymentGateParams";
import { UpdateDeploymentRuleParams } from "../models/UpdateDeploymentRuleParams";

export class DeploymentGatesApiRequestFactory extends BaseAPIRequestFactory {
  public async createDeploymentGate(
    body: CreateDeploymentGateParams,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createDeploymentGate");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.createDeploymentGate")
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
      ObjectSerializer.serialize(body, "CreateDeploymentGateParams", ""),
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

  public async createDeploymentGateEvaluationFeedback(
    id: string,
    body: CreateDeploymentGateEvaluationFeedbackRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'createDeploymentGateEvaluationFeedback'"
    );
    if (
      !_config.unstableOperations["v2.createDeploymentGateEvaluationFeedback"]
    ) {
      throw new Error(
        "Unstable operation 'createDeploymentGateEvaluationFeedback' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "createDeploymentGateEvaluationFeedback");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createDeploymentGateEvaluationFeedback");
    }

    // Path Params
    const localVarPath =
      "/api/v2/deployment_gates/evaluations/{id}/feedback".replace(
        "{id}",
        encodeURIComponent(String(id))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.createDeploymentGateEvaluationFeedback")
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
        "CreateDeploymentGateEvaluationFeedbackRequest",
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

  public async createDeploymentRule(
    gateId: string,
    body: CreateDeploymentRuleParams,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'gateId' is not null or undefined
    if (gateId === null || gateId === undefined) {
      throw new RequiredError("gateId", "createDeploymentRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createDeploymentRule");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{gate_id}/rules".replace(
      "{gate_id}",
      encodeURIComponent(String(gateId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.createDeploymentRule")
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
      ObjectSerializer.serialize(body, "CreateDeploymentRuleParams", ""),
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

  public async deleteDeploymentGate(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "deleteDeploymentGate");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.deleteDeploymentGate")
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

  public async deleteDeploymentRule(
    gateId: string,
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'gateId' is not null or undefined
    if (gateId === null || gateId === undefined) {
      throw new RequiredError("gateId", "deleteDeploymentRule");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "deleteDeploymentRule");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{gate_id}/rules/{id}"
      .replace("{gate_id}", encodeURIComponent(String(gateId)))
      .replace("{id}", encodeURIComponent(String(id)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.deleteDeploymentRule")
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

  public async getDeploymentGate(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getDeploymentGate");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.getDeploymentGate")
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

  public async getDeploymentGateRules(
    gateId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'gateId' is not null or undefined
    if (gateId === null || gateId === undefined) {
      throw new RequiredError("gateId", "getDeploymentGateRules");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{gate_id}/rules".replace(
      "{gate_id}",
      encodeURIComponent(String(gateId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.getDeploymentGateRules")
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

  public async getDeploymentGatesEvaluationResult(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getDeploymentGatesEvaluationResult");
    }

    // Path Params
    const localVarPath = "/api/v2/deployments/gates/evaluation/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.getDeploymentGatesEvaluationResult")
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

  public async getDeploymentRule(
    gateId: string,
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'gateId' is not null or undefined
    if (gateId === null || gateId === undefined) {
      throw new RequiredError("gateId", "getDeploymentRule");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "getDeploymentRule");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{gate_id}/rules/{id}"
      .replace("{gate_id}", encodeURIComponent(String(gateId)))
      .replace("{id}", encodeURIComponent(String(id)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.getDeploymentRule")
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

  public async listDeploymentGateEvaluationFeedback(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'listDeploymentGateEvaluationFeedback'"
    );
    if (
      !_config.unstableOperations["v2.listDeploymentGateEvaluationFeedback"]
    ) {
      throw new Error(
        "Unstable operation 'listDeploymentGateEvaluationFeedback' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "listDeploymentGateEvaluationFeedback");
    }

    // Path Params
    const localVarPath =
      "/api/v2/deployment_gates/evaluations/{id}/feedback".replace(
        "{id}",
        encodeURIComponent(String(id))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.listDeploymentGateEvaluationFeedback")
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

  public async listDeploymentGateEvaluations(
    filterFrom?: Date,
    filterTo?: Date,
    filterService?: Array<string>,
    filterEnv?: Array<string>,
    filterIdentifier?: Array<string>,
    filterStatus?: Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>,
    filterDryRun?: boolean,
    filterEvaluationId?: string,
    filterGateId?: string,
    filterVersion?: Array<string>,
    pageSize?: Int64Input,
    pageCursor?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/evaluations";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.listDeploymentGateEvaluations")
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
        ObjectSerializer.serialize(filterFrom, "Date", "date-time"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "Date", "date-time"),
        ""
      );
    }
    if (filterService !== undefined) {
      requestContext.setQueryParam(
        "filter[service]",
        ObjectSerializer.serialize(filterService, "Array<string>", ""),
        "multi"
      );
    }
    if (filterEnv !== undefined) {
      requestContext.setQueryParam(
        "filter[env]",
        ObjectSerializer.serialize(filterEnv, "Array<string>", ""),
        "multi"
      );
    }
    if (filterIdentifier !== undefined) {
      requestContext.setQueryParam(
        "filter[identifier]",
        ObjectSerializer.serialize(filterIdentifier, "Array<string>", ""),
        "multi"
      );
    }
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(
          filterStatus,
          "Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>",
          ""
        ),
        "multi"
      );
    }
    if (filterDryRun !== undefined) {
      requestContext.setQueryParam(
        "filter[dry_run]",
        ObjectSerializer.serialize(filterDryRun, "boolean", ""),
        ""
      );
    }
    if (filterEvaluationId !== undefined) {
      requestContext.setQueryParam(
        "filter[evaluation_id]",
        ObjectSerializer.serialize(filterEvaluationId, "string", "uuid"),
        ""
      );
    }
    if (filterGateId !== undefined) {
      requestContext.setQueryParam(
        "filter[gate_id]",
        ObjectSerializer.serialize(filterGateId, "string", "uuid"),
        ""
      );
    }
    if (filterVersion !== undefined) {
      requestContext.setQueryParam(
        "filter[version]",
        ObjectSerializer.serialize(filterVersion, "Array<string>", ""),
        "multi"
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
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

  public async listDeploymentGateFeedback(
    id: string,
    pageSize?: Int64Input,
    pageCursor?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listDeploymentGateFeedback'");
    if (!_config.unstableOperations["v2.listDeploymentGateFeedback"]) {
      throw new Error(
        "Unstable operation 'listDeploymentGateFeedback' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "listDeploymentGateFeedback");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{id}/feedback".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.listDeploymentGateFeedback")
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

  public async listDeploymentGates(
    filterService?: string,
    filterEnv?: string,
    filterIdentifier?: string,
    filterDryRun?: boolean,
    pageCursor?: string,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/deployment_gates";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.listDeploymentGates")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterService !== undefined) {
      requestContext.setQueryParam(
        "filter[service]",
        ObjectSerializer.serialize(filterService, "string", ""),
        ""
      );
    }
    if (filterEnv !== undefined) {
      requestContext.setQueryParam(
        "filter[env]",
        ObjectSerializer.serialize(filterEnv, "string", ""),
        ""
      );
    }
    if (filterIdentifier !== undefined) {
      requestContext.setQueryParam(
        "filter[identifier]",
        ObjectSerializer.serialize(filterIdentifier, "string", ""),
        ""
      );
    }
    if (filterDryRun !== undefined) {
      requestContext.setQueryParam(
        "filter[dry_run]",
        ObjectSerializer.serialize(filterDryRun, "boolean", ""),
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

  public async listDeploymentRuleEvaluations(
    filterFrom?: Date,
    filterTo?: Date,
    filterGateEvaluationId?: string,
    filterEvaluationId?: string,
    filterGateId?: string,
    filterRuleId?: string,
    filterService?: Array<string>,
    filterEnv?: Array<string>,
    filterIdentifier?: Array<string>,
    filterVersion?: Array<string>,
    filterStatus?: Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>,
    filterType?: Array<DeploymentGateRuleEvaluationType>,
    filterDryRun?: boolean,
    filterGateDryRun?: boolean,
    filterName?: Array<string>,
    pageSize?: Int64Input,
    pageCursor?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/evaluations/rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.listDeploymentRuleEvaluations")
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
        ObjectSerializer.serialize(filterFrom, "Date", "date-time"),
        ""
      );
    }
    if (filterTo !== undefined) {
      requestContext.setQueryParam(
        "filter[to]",
        ObjectSerializer.serialize(filterTo, "Date", "date-time"),
        ""
      );
    }
    if (filterGateEvaluationId !== undefined) {
      requestContext.setQueryParam(
        "filter[gate_evaluation_id]",
        ObjectSerializer.serialize(filterGateEvaluationId, "string", "uuid"),
        ""
      );
    }
    if (filterEvaluationId !== undefined) {
      requestContext.setQueryParam(
        "filter[evaluation_id]",
        ObjectSerializer.serialize(filterEvaluationId, "string", "uuid"),
        ""
      );
    }
    if (filterGateId !== undefined) {
      requestContext.setQueryParam(
        "filter[gate_id]",
        ObjectSerializer.serialize(filterGateId, "string", "uuid"),
        ""
      );
    }
    if (filterRuleId !== undefined) {
      requestContext.setQueryParam(
        "filter[rule_id]",
        ObjectSerializer.serialize(filterRuleId, "string", "uuid"),
        ""
      );
    }
    if (filterService !== undefined) {
      requestContext.setQueryParam(
        "filter[service]",
        ObjectSerializer.serialize(filterService, "Array<string>", ""),
        "multi"
      );
    }
    if (filterEnv !== undefined) {
      requestContext.setQueryParam(
        "filter[env]",
        ObjectSerializer.serialize(filterEnv, "Array<string>", ""),
        "multi"
      );
    }
    if (filterIdentifier !== undefined) {
      requestContext.setQueryParam(
        "filter[identifier]",
        ObjectSerializer.serialize(filterIdentifier, "Array<string>", ""),
        "multi"
      );
    }
    if (filterVersion !== undefined) {
      requestContext.setQueryParam(
        "filter[version]",
        ObjectSerializer.serialize(filterVersion, "Array<string>", ""),
        "multi"
      );
    }
    if (filterStatus !== undefined) {
      requestContext.setQueryParam(
        "filter[status]",
        ObjectSerializer.serialize(
          filterStatus,
          "Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>",
          ""
        ),
        "multi"
      );
    }
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        ObjectSerializer.serialize(
          filterType,
          "Array<DeploymentGateRuleEvaluationType>",
          ""
        ),
        "multi"
      );
    }
    if (filterDryRun !== undefined) {
      requestContext.setQueryParam(
        "filter[dry_run]",
        ObjectSerializer.serialize(filterDryRun, "boolean", ""),
        ""
      );
    }
    if (filterGateDryRun !== undefined) {
      requestContext.setQueryParam(
        "filter[gate_dry_run]",
        ObjectSerializer.serialize(filterGateDryRun, "boolean", ""),
        ""
      );
    }
    if (filterName !== undefined) {
      requestContext.setQueryParam(
        "filter[name]",
        ObjectSerializer.serialize(filterName, "Array<string>", ""),
        "multi"
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        ObjectSerializer.serialize(pageSize, "number", "int64"),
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

  public async triggerDeploymentGatesEvaluation(
    body: DeploymentGatesEvaluationRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "triggerDeploymentGatesEvaluation");
    }

    // Path Params
    const localVarPath = "/api/v2/deployments/gates/evaluation";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.triggerDeploymentGatesEvaluation")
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
      ObjectSerializer.serialize(body, "DeploymentGatesEvaluationRequest", ""),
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

  public async updateDeploymentGate(
    id: string,
    body: UpdateDeploymentGateParams,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateDeploymentGate");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateDeploymentGate");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{id}".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.updateDeploymentGate")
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
      ObjectSerializer.serialize(body, "UpdateDeploymentGateParams", ""),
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

  public async updateDeploymentGateEvaluationFeedback(
    id: string,
    feedbackId: string,
    body: UpdateDeploymentGateEvaluationFeedbackRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'updateDeploymentGateEvaluationFeedback'"
    );
    if (
      !_config.unstableOperations["v2.updateDeploymentGateEvaluationFeedback"]
    ) {
      throw new Error(
        "Unstable operation 'updateDeploymentGateEvaluationFeedback' is disabled"
      );
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateDeploymentGateEvaluationFeedback");
    }

    // verify required parameter 'feedbackId' is not null or undefined
    if (feedbackId === null || feedbackId === undefined) {
      throw new RequiredError(
        "feedbackId",
        "updateDeploymentGateEvaluationFeedback"
      );
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateDeploymentGateEvaluationFeedback");
    }

    // Path Params
    const localVarPath =
      "/api/v2/deployment_gates/evaluations/{id}/feedback/{feedback_id}"
        .replace("{id}", encodeURIComponent(String(id)))
        .replace("{feedback_id}", encodeURIComponent(String(feedbackId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.updateDeploymentGateEvaluationFeedback")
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
        "UpdateDeploymentGateEvaluationFeedbackRequest",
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

  public async updateDeploymentRule(
    gateId: string,
    id: string,
    body: UpdateDeploymentRuleParams,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'gateId' is not null or undefined
    if (gateId === null || gateId === undefined) {
      throw new RequiredError("gateId", "updateDeploymentRule");
    }

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "updateDeploymentRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateDeploymentRule");
    }

    // Path Params
    const localVarPath = "/api/v2/deployment_gates/{gate_id}/rules/{id}"
      .replace("{gate_id}", encodeURIComponent(String(gateId)))
      .replace("{id}", encodeURIComponent(String(id)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DeploymentGatesApi.updateDeploymentRule")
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
      ObjectSerializer.serialize(body, "UpdateDeploymentRuleParams", ""),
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

export class DeploymentGatesApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createDeploymentGate
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createDeploymentGate(
    response: ResponseContext
  ): Promise<DeploymentGateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateResponse;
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
   * @params response Response returned by the server for a request to createDeploymentGateEvaluationFeedback
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createDeploymentGateEvaluationFeedback(
    response: ResponseContext
  ): Promise<DeploymentGateFeedbackResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: DeploymentGateFeedbackResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateFeedbackResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateFeedbackResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
      const body: DeploymentGateFeedbackResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateFeedbackResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateFeedbackResponse;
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
   * @params response Response returned by the server for a request to createDeploymentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createDeploymentRule(
    response: ResponseContext
  ): Promise<DeploymentRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentRuleResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentRuleResponse;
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
   * @params response Response returned by the server for a request to deleteDeploymentGate
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteDeploymentGate(response: ResponseContext): Promise<void> {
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
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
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
   * @params response Response returned by the server for a request to deleteDeploymentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteDeploymentRule(response: ResponseContext): Promise<void> {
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
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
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
   * @params response Response returned by the server for a request to getDeploymentGate
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getDeploymentGate(
    response: ResponseContext
  ): Promise<DeploymentGateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateResponse;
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
   * @params response Response returned by the server for a request to getDeploymentGateRules
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getDeploymentGateRules(
    response: ResponseContext
  ): Promise<DeploymentGateRulesResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateRulesResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGateRulesResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateRulesResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateRulesResponse;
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
   * @params response Response returned by the server for a request to getDeploymentGatesEvaluationResult
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getDeploymentGatesEvaluationResult(
    response: ResponseContext
  ): Promise<DeploymentGatesEvaluationResultResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGatesEvaluationResultResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGatesEvaluationResultResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGatesEvaluationResultResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGatesEvaluationResultResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGatesEvaluationResultResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGatesEvaluationResultResponse;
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
   * @params response Response returned by the server for a request to getDeploymentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getDeploymentRule(
    response: ResponseContext
  ): Promise<DeploymentRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentRuleResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDRulesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDRulesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDRulesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDRulesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDRulesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentRuleResponse;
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
   * @params response Response returned by the server for a request to listDeploymentGateEvaluationFeedback
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listDeploymentGateEvaluationFeedback(
    response: ResponseContext
  ): Promise<DeploymentGateEvaluationFeedbackListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateEvaluationFeedbackListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateEvaluationFeedbackListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateEvaluationFeedbackListResponse;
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
      const body: DeploymentGateEvaluationFeedbackListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateEvaluationFeedbackListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateEvaluationFeedbackListResponse;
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
   * @params response Response returned by the server for a request to listDeploymentGateEvaluations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listDeploymentGateEvaluations(
    response: ResponseContext
  ): Promise<DeploymentGateEvaluationsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateEvaluationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateEvaluationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateEvaluationsResponse;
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
      const body: DeploymentGateEvaluationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateEvaluationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateEvaluationsResponse;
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
   * @params response Response returned by the server for a request to listDeploymentGateFeedback
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listDeploymentGateFeedback(
    response: ResponseContext
  ): Promise<DeploymentGateFeedbackListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateFeedbackListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateFeedbackListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateFeedbackListResponse;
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
      const body: DeploymentGateFeedbackListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateFeedbackListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateFeedbackListResponse;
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
   * @params response Response returned by the server for a request to listDeploymentGates
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listDeploymentGates(
    response: ResponseContext
  ): Promise<DeploymentGatesListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGatesListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGatesListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGatesListResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGatesListResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGatesListResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGatesListResponse;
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
   * @params response Response returned by the server for a request to listDeploymentRuleEvaluations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listDeploymentRuleEvaluations(
    response: ResponseContext
  ): Promise<DeploymentGateRuleEvaluationsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateRuleEvaluationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateRuleEvaluationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateRuleEvaluationsResponse;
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
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
      const body: DeploymentGateRuleEvaluationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGateRuleEvaluationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGateRuleEvaluationsResponse;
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
   * @params response Response returned by the server for a request to triggerDeploymentGatesEvaluation
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async triggerDeploymentGatesEvaluation(
    response: ResponseContext
  ): Promise<DeploymentGatesEvaluationResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 202) {
      const body: DeploymentGatesEvaluationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGatesEvaluationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGatesEvaluationResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGatesEvaluationResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "DeploymentGatesEvaluationResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as DeploymentGatesEvaluationResponse;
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
   * @params response Response returned by the server for a request to updateDeploymentGate
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateDeploymentGate(
    response: ResponseContext
  ): Promise<DeploymentGateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentGateResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateResponse;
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
   * @params response Response returned by the server for a request to updateDeploymentGateEvaluationFeedback
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateDeploymentGateEvaluationFeedback(
    response: ResponseContext
  ): Promise<DeploymentGateFeedbackResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentGateFeedbackResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateFeedbackResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateFeedbackResponse;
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
      const body: DeploymentGateFeedbackResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentGateFeedbackResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentGateFeedbackResponse;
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
   * @params response Response returned by the server for a request to updateDeploymentRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateDeploymentRule(
    response: ResponseContext
  ): Promise<DeploymentRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: DeploymentRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentRuleResponse;
      return body;
    }
    if (response.httpStatusCode === 400) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDGatesBadRequestResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDGatesBadRequestResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDGatesBadRequestResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDGatesBadRequestResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDGatesBadRequestResponse>(
        response.httpStatusCode,
        body
      );
    }
    if (response.httpStatusCode === 401 || response.httpStatusCode === 403) {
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
    if (response.httpStatusCode === 404) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCDRulesNotFoundResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCDRulesNotFoundResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCDRulesNotFoundResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCDRulesNotFoundResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCDRulesNotFoundResponse>(
        response.httpStatusCode,
        body
      );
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
    if (response.httpStatusCode === 500) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: HTTPCIAppErrors;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "HTTPCIAppErrors",
          "",
          this.configuration?.preserveLargeIntegers
        ) as HTTPCIAppErrors;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<HTTPCIAppErrors>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<HTTPCIAppErrors>(response.httpStatusCode, body);
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: DeploymentRuleResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "DeploymentRuleResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as DeploymentRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface DeploymentGatesApiCreateDeploymentGateRequest {
  /**
   * @type CreateDeploymentGateParams
   */
  body: CreateDeploymentGateParams;
}

export interface DeploymentGatesApiCreateDeploymentGateEvaluationFeedbackRequest {
  /**
   * Deployment gate evaluation UUID.
   * @type string
   */
  id: string;
  /**
   * @type CreateDeploymentGateEvaluationFeedbackRequest
   */
  body: CreateDeploymentGateEvaluationFeedbackRequest;
}

export interface DeploymentGatesApiCreateDeploymentRuleRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  gateId: string;
  /**
   * @type CreateDeploymentRuleParams
   */
  body: CreateDeploymentRuleParams;
}

export interface DeploymentGatesApiDeleteDeploymentGateRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  id: string;
}

export interface DeploymentGatesApiDeleteDeploymentRuleRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  gateId: string;
  /**
   * The ID of the deployment rule.
   * @type string
   */
  id: string;
}

export interface DeploymentGatesApiGetDeploymentGateRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  id: string;
}

export interface DeploymentGatesApiGetDeploymentGateRulesRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  gateId: string;
}

export interface DeploymentGatesApiGetDeploymentGatesEvaluationResultRequest {
  /**
   * The evaluation ID returned by the trigger endpoint.
   * @type string
   */
  id: string;
}

export interface DeploymentGatesApiGetDeploymentRuleRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  gateId: string;
  /**
   * The ID of the deployment rule.
   * @type string
   */
  id: string;
}

export interface DeploymentGatesApiListDeploymentGateEvaluationFeedbackRequest {
  /**
   * Deployment gate evaluation UUID.
   * @type string
   */
  id: string;
}

export interface DeploymentGatesApiListDeploymentGateEvaluationsRequest {
  /**
   * Inclusive evaluation start time. Defaults to 24 hours before the request. Together with `filter[to]`, the window may span no more than 30 days.
   * @type Date
   */
  filterFrom?: Date;
  /**
   * Exclusive evaluation start time. Defaults to the request time. Must be after `filter[from]`; the window may span no more than 30 days.
   * @type Date
   */
  filterTo?: Date;
  /**
   * Service values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterService?: Array<string>;
  /**
   * Environment values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterEnv?: Array<string>;
  /**
   * Gate identifier values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterIdentifier?: Array<string>;
  /**
   * Gate outcomes. Repeated or comma-separated values are combined with OR.
   * @type Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>
   */
  filterStatus?: Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>;
  /**
   * Gate-level dry-run state.
   * @type boolean
   */
  filterDryRun?: boolean;
  /**
   * Gate evaluation UUID. No match returns an empty list.
   * @type string
   */
  filterEvaluationId?: string;
  /**
   * Configured gate UUID. Just-in-time evaluations have no gate ID.
   * @type string
   */
  filterGateId?: string;
  /**
   * Deployment version values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterVersion?: Array<string>;
  /**
   * Maximum evaluations returned.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Opaque cursor returned in `meta.page.next_cursor` by the previous page. Invalid cursors return 400.
   * @type string
   */
  pageCursor?: string;
}

export interface DeploymentGatesApiListDeploymentGateFeedbackRequest {
  /**
   * Configured deployment gate UUID.
   * @type string
   */
  id: string;
  /**
   * Maximum number of feedback records returned per page.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Opaque cursor returned in `meta.page.next_cursor` by the previous page. Invalid cursors return `400 Bad Request`.
   * @type string
   */
  pageCursor?: string;
}

export interface DeploymentGatesApiListDeploymentGatesRequest {
  /**
   * Service name.
   * @type string
   */
  filterService?: string;
  /**
   * Environment name.
   * @type string
   */
  filterEnv?: string;
  /**
   * Gate identifier.
   * @type string
   */
  filterIdentifier?: string;
  /**
   * Dry-run state.
   * @type boolean
   */
  filterDryRun?: boolean;
  /**
   * Cursor for pagination. Use the `meta.page.next_cursor` value from the previous response. Invalid cursors return 400.
   * @type string
   */
  pageCursor?: string;
  /**
   * Number of results per page. Defaults to 50. Must be between 1 and 1000.
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export interface DeploymentGatesApiListDeploymentRuleEvaluationsRequest {
  /**
   * Inclusive gate evaluation start time. Defaults to 24 hours before the request. Together with `filter[to]`, the window may span no more than 30 days.
   * @type Date
   */
  filterFrom?: Date;
  /**
   * Exclusive gate evaluation start time. Defaults to the request time. Must be after `filter[from]`; the window may span no more than 30 days.
   * @type Date
   */
  filterTo?: Date;
  /**
   * Gate evaluation UUID. No match returns an empty list.
   * @type string
   */
  filterGateEvaluationId?: string;
  /**
   * Rule evaluation UUID. No match returns an empty list.
   * @type string
   */
  filterEvaluationId?: string;
  /**
   * Configured gate UUID. Just-in-time evaluations have no gate ID.
   * @type string
   */
  filterGateId?: string;
  /**
   * Configured rule UUID. Just-in-time rules have no rule ID.
   * @type string
   */
  filterRuleId?: string;
  /**
   * Evaluated service values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterService?: Array<string>;
  /**
   * Evaluated environment values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterEnv?: Array<string>;
  /**
   * Gate identifier values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterIdentifier?: Array<string>;
  /**
   * Evaluated deployment version values. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterVersion?: Array<string>;
  /**
   * Rule statuses. Repeated or comma-separated values are combined with OR.
   * @type Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>
   */
  filterStatus?: Array<DeploymentGatesEvaluationResultResponseAttributesGateStatus>;
  /**
   * Rule types. Repeated or comma-separated values are combined with OR.
   * Defaults to all rule types.
   * @type Array<DeploymentGateRuleEvaluationType>
   */
  filterType?: Array<DeploymentGateRuleEvaluationType>;
  /**
   * Rule-level dry-run state. A failed dry-run rule is ignored when computing the gate outcome.
   * @type boolean
   */
  filterDryRun?: boolean;
  /**
   * Gate-level dry-run state. A failed dry-run gate blocks but does not stop deployment.
   * @type boolean
   */
  filterGateDryRun?: boolean;
  /**
   * Rule names. Repeated or comma-separated values are combined with OR.
   * @type Array<string>
   */
  filterName?: Array<string>;
  /**
   * Maximum rule evaluations returned.
   * @type Int64Input
   */
  pageSize?: Int64Input;
  /**
   * Opaque cursor returned in `meta.page.next_cursor` by the previous page. Invalid cursors return 400.
   * @type string
   */
  pageCursor?: string;
}

export interface DeploymentGatesApiTriggerDeploymentGatesEvaluationRequest {
  /**
   * @type DeploymentGatesEvaluationRequest
   */
  body: DeploymentGatesEvaluationRequest;
}

export interface DeploymentGatesApiUpdateDeploymentGateRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  id: string;
  /**
   * @type UpdateDeploymentGateParams
   */
  body: UpdateDeploymentGateParams;
}

export interface DeploymentGatesApiUpdateDeploymentGateEvaluationFeedbackRequest {
  /**
   * Deployment gate evaluation UUID.
   * @type string
   */
  id: string;
  /**
   * Deployment gate feedback UUID to update.
   * @type string
   */
  feedbackId: string;
  /**
   * @type UpdateDeploymentGateEvaluationFeedbackRequest
   */
  body: UpdateDeploymentGateEvaluationFeedbackRequest;
}

export interface DeploymentGatesApiUpdateDeploymentRuleRequest {
  /**
   * The ID of the deployment gate.
   * @type string
   */
  gateId: string;
  /**
   * The ID of the deployment rule.
   * @type string
   */
  id: string;
  /**
   * @type UpdateDeploymentRuleParams
   */
  body: UpdateDeploymentRuleParams;
}

export class DeploymentGatesApi {
  private requestFactory: DeploymentGatesApiRequestFactory;
  private responseProcessor: DeploymentGatesApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: DeploymentGatesApiRequestFactory,
    responseProcessor?: DeploymentGatesApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new DeploymentGatesApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new DeploymentGatesApiResponseProcessor(configuration);
  }

  /**
   * Create a deployment gate for a specific environment or for all environments using `*`.
   * A gate for all environments and a gate for a specific environment cannot coexist for the
   * same organization, service, and identifier. A conflicting creation returns 400 Bad Request.
   * @param param The request object
   */
  public createDeploymentGate(
    param: DeploymentGatesApiCreateDeploymentGateRequest,
    options?: Configuration
  ): Promise<DeploymentGateResponse> {
    const requestContextPromise = this.requestFactory.createDeploymentGate(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createDeploymentGate(responseContext);
        });
    });
  }

  /**
   * Submit feedback (a verdict and an optional comment) on a finished deployment gate evaluation or one of its rule evaluations.
   * Omit `rule_evaluation_id` for gate-level feedback. For per-rule feedback, provide the UUID of a rule evaluation that belongs to `{id}`.
   *
   * Feedback can be submitted only on passed or failed evaluations that are still within retention. Expired or missing evaluations return `404 Not Found`.
   *
   * Each user may submit at most one feedback record per target (gate evaluation or rule evaluation). If feedback already exists for that target, the endpoint returns `409 Conflict`. Use the feedback UUID in `errors[0].meta.existing_id` to update the existing record instead.
   * @param param The request object
   */
  public createDeploymentGateEvaluationFeedback(
    param: DeploymentGatesApiCreateDeploymentGateEvaluationFeedbackRequest,
    options?: Configuration
  ): Promise<DeploymentGateFeedbackResponse> {
    const requestContextPromise =
      this.requestFactory.createDeploymentGateEvaluationFeedback(
        param.id,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createDeploymentGateEvaluationFeedback(
            responseContext
          );
        });
    });
  }

  /**
   * Endpoint to create a deployment rule. A gate for the rule must already exist.
   * @param param The request object
   */
  public createDeploymentRule(
    param: DeploymentGatesApiCreateDeploymentRuleRequest,
    options?: Configuration
  ): Promise<DeploymentRuleResponse> {
    const requestContextPromise = this.requestFactory.createDeploymentRule(
      param.gateId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createDeploymentRule(responseContext);
        });
    });
  }

  /**
   * Endpoint to delete a deployment gate. Rules associated with the gate are also deleted.
   * @param param The request object
   */
  public deleteDeploymentGate(
    param: DeploymentGatesApiDeleteDeploymentGateRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteDeploymentGate(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteDeploymentGate(responseContext);
        });
    });
  }

  /**
   * Endpoint to delete a deployment rule.
   * @param param The request object
   */
  public deleteDeploymentRule(
    param: DeploymentGatesApiDeleteDeploymentRuleRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteDeploymentRule(
      param.gateId,
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteDeploymentRule(responseContext);
        });
    });
  }

  /**
   * Endpoint to get a deployment gate.
   * @param param The request object
   */
  public getDeploymentGate(
    param: DeploymentGatesApiGetDeploymentGateRequest,
    options?: Configuration
  ): Promise<DeploymentGateResponse> {
    const requestContextPromise = this.requestFactory.getDeploymentGate(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getDeploymentGate(responseContext);
        });
    });
  }

  /**
   * Endpoint to get rules for a deployment gate.
   * @param param The request object
   */
  public getDeploymentGateRules(
    param: DeploymentGatesApiGetDeploymentGateRulesRequest,
    options?: Configuration
  ): Promise<DeploymentGateRulesResponse> {
    const requestContextPromise = this.requestFactory.getDeploymentGateRules(
      param.gateId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getDeploymentGateRules(responseContext);
        });
    });
  }

  /**
   * Retrieves the result of a deployment gate evaluation by its evaluation ID.
   * If the evaluation is still in progress, `data.attributes.gate_status` will be `in_progress`;
   * continue polling until it returns `pass` or `fail`.
   * Polling every 10-20 seconds is recommended.
   * The endpoint may return a 404 if called too soon after triggering; retry after a few seconds.
   * @param param The request object
   */
  public getDeploymentGatesEvaluationResult(
    param: DeploymentGatesApiGetDeploymentGatesEvaluationResultRequest,
    options?: Configuration
  ): Promise<DeploymentGatesEvaluationResultResponse> {
    const requestContextPromise =
      this.requestFactory.getDeploymentGatesEvaluationResult(param.id, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getDeploymentGatesEvaluationResult(
            responseContext
          );
        });
    });
  }

  /**
   * Endpoint to get a deployment rule.
   * @param param The request object
   */
  public getDeploymentRule(
    param: DeploymentGatesApiGetDeploymentRuleRequest,
    options?: Configuration
  ): Promise<DeploymentRuleResponse> {
    const requestContextPromise = this.requestFactory.getDeploymentRule(
      param.gateId,
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getDeploymentRule(responseContext);
        });
    });
  }

  /**
   * Returns all feedback records (both gate-level and per-rule) submitted for a specific deployment gate evaluation.
   * Each record includes `is_own`, which indicates whether the authenticated user authored that feedback.
   * @param param The request object
   */
  public listDeploymentGateEvaluationFeedback(
    param: DeploymentGatesApiListDeploymentGateEvaluationFeedbackRequest,
    options?: Configuration
  ): Promise<DeploymentGateEvaluationFeedbackListResponse> {
    const requestContextPromise =
      this.requestFactory.listDeploymentGateEvaluationFeedback(
        param.id,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listDeploymentGateEvaluationFeedback(
            responseContext
          );
        });
    });
  }

  /**
   * Returns deployment gate evaluations started in a maximum 30-day window (the default is the previous 24 hours).
   * Results are ordered by start time, newest first.
   * In-progress state is near-real-time and mutable. Finished state is eventually consistent.
   * @param param The request object
   */
  public listDeploymentGateEvaluations(
    param: DeploymentGatesApiListDeploymentGateEvaluationsRequest = {},
    options?: Configuration
  ): Promise<DeploymentGateEvaluationsResponse> {
    const requestContextPromise =
      this.requestFactory.listDeploymentGateEvaluations(
        param.filterFrom,
        param.filterTo,
        param.filterService,
        param.filterEnv,
        param.filterIdentifier,
        param.filterStatus,
        param.filterDryRun,
        param.filterEvaluationId,
        param.filterGateId,
        param.filterVersion,
        param.pageSize,
        param.pageCursor,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listDeploymentGateEvaluations(
            responseContext
          );
        });
    });
  }

  /**
   * Provide a paginated version of listDeploymentGateEvaluations returning a generator with all the items.
   */
  public async *listDeploymentGateEvaluationsWithPagination(
    param: DeploymentGatesApiListDeploymentGateEvaluationsRequest = {},
    options?: Configuration
  ): AsyncGenerator<DeploymentGateEvaluationData> {
    let pageSize = 20;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext =
        await this.requestFactory.listDeploymentGateEvaluations(
          param.filterFrom,
          param.filterTo,
          param.filterService,
          param.filterEnv,
          param.filterIdentifier,
          param.filterStatus,
          param.filterDryRun,
          param.filterEvaluationId,
          param.filterGateId,
          param.filterVersion,
          param.pageSize,
          param.pageCursor,
          options
        );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response =
        await this.responseProcessor.listDeploymentGateEvaluations(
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
      const cursorMetaPageNextCursor = cursorMetaPage.nextCursor;
      if (cursorMetaPageNextCursor === undefined) {
        break;
      }

      param.pageCursor = cursorMetaPageNextCursor;
    }
  }

  /**
   * Returns a cursor-paginated list of feedback records across evaluations for a configured deployment gate.
   * Use `page[cursor]` and `page[size]` query parameters to paginate through results.
   * @param param The request object
   */
  public listDeploymentGateFeedback(
    param: DeploymentGatesApiListDeploymentGateFeedbackRequest,
    options?: Configuration
  ): Promise<DeploymentGateFeedbackListResponse> {
    const requestContextPromise =
      this.requestFactory.listDeploymentGateFeedback(
        param.id,
        param.pageSize,
        param.pageCursor,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listDeploymentGateFeedback(
            responseContext
          );
        });
    });
  }

  /**
   * Provide a paginated version of listDeploymentGateFeedback returning a generator with all the items.
   */
  public async *listDeploymentGateFeedbackWithPagination(
    param: DeploymentGatesApiListDeploymentGateFeedbackRequest,
    options?: Configuration
  ): AsyncGenerator<DeploymentGateFeedbackData> {
    let pageSize = 50;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext =
        await this.requestFactory.listDeploymentGateFeedback(
          param.id,
          param.pageSize,
          param.pageCursor,
          options
        );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response = await this.responseProcessor.listDeploymentGateFeedback(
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
      const cursorMetaPageNextCursor = cursorMetaPage.nextCursor;
      if (cursorMetaPageNextCursor === undefined) {
        break;
      }

      param.pageCursor = cursorMetaPageNextCursor;
    }
  }

  /**
   * Returns a paginated list of all deployment gates for the organization.
   * Use `page[cursor]` and `page[size]` query parameters to paginate through results.
   * @param param The request object
   */
  public listDeploymentGates(
    param: DeploymentGatesApiListDeploymentGatesRequest = {},
    options?: Configuration
  ): Promise<DeploymentGatesListResponse> {
    const requestContextPromise = this.requestFactory.listDeploymentGates(
      param.filterService,
      param.filterEnv,
      param.filterIdentifier,
      param.filterDryRun,
      param.pageCursor,
      param.pageSize,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listDeploymentGates(responseContext);
        });
    });
  }

  /**
   * Returns rule evaluations whose gate evaluation started in a maximum 30-day window (the default is the previous 24 hours).
   * Filter by gate, rule, gate evaluation, or rule evaluation ID; omit IDs for cross-evaluation searches.
   * Results are ordered by start time, newest first.
   * In-progress state is near-real-time and mutable. Finished state is eventually consistent.
   * Gate-level and rule-level dry-run states are independent.
   * Pagination is deterministic but not snapshot isolated; clients should deduplicate by rule evaluation ID.
   * @param param The request object
   */
  public listDeploymentRuleEvaluations(
    param: DeploymentGatesApiListDeploymentRuleEvaluationsRequest = {},
    options?: Configuration
  ): Promise<DeploymentGateRuleEvaluationsResponse> {
    const requestContextPromise =
      this.requestFactory.listDeploymentRuleEvaluations(
        param.filterFrom,
        param.filterTo,
        param.filterGateEvaluationId,
        param.filterEvaluationId,
        param.filterGateId,
        param.filterRuleId,
        param.filterService,
        param.filterEnv,
        param.filterIdentifier,
        param.filterVersion,
        param.filterStatus,
        param.filterType,
        param.filterDryRun,
        param.filterGateDryRun,
        param.filterName,
        param.pageSize,
        param.pageCursor,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listDeploymentRuleEvaluations(
            responseContext
          );
        });
    });
  }

  /**
   * Provide a paginated version of listDeploymentRuleEvaluations returning a generator with all the items.
   */
  public async *listDeploymentRuleEvaluationsWithPagination(
    param: DeploymentGatesApiListDeploymentRuleEvaluationsRequest = {},
    options?: Configuration
  ): AsyncGenerator<DeploymentGateRuleEvaluationData> {
    let pageSize = 50;
    if (param.pageSize !== undefined) {
      pageSize = Number(param.pageSize);
    }
    param.pageSize = pageSize;
    while (true) {
      const requestContext =
        await this.requestFactory.listDeploymentRuleEvaluations(
          param.filterFrom,
          param.filterTo,
          param.filterGateEvaluationId,
          param.filterEvaluationId,
          param.filterGateId,
          param.filterRuleId,
          param.filterService,
          param.filterEnv,
          param.filterIdentifier,
          param.filterVersion,
          param.filterStatus,
          param.filterType,
          param.filterDryRun,
          param.filterGateDryRun,
          param.filterName,
          param.pageSize,
          param.pageCursor,
          options
        );
      const responseContext = await this.configuration.httpApi.send(
        requestContext
      );

      const response =
        await this.responseProcessor.listDeploymentRuleEvaluations(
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
      const cursorMetaPageNextCursor = cursorMetaPage.nextCursor;
      if (cursorMetaPageNextCursor === undefined) {
        break;
      }

      param.pageCursor = cursorMetaPageNextCursor;
    }
  }

  /**
   * Triggers an asynchronous deployment gate evaluation for the given service and environment.
   * Returns an evaluation ID that can be used to poll for the result via the
   * `GET /api/v2/deployments/gates/evaluation/{id}` endpoint.
   *
   * When the `configuration` attribute is provided, rules are evaluated inline from that configuration
   * and no pre-configured gate is required. When `configuration` is omitted, rules are resolved from the
   * gate pre-configured for the given service and environment through the Datadog UI, API, or Terraform.
   * @param param The request object
   */
  public triggerDeploymentGatesEvaluation(
    param: DeploymentGatesApiTriggerDeploymentGatesEvaluationRequest,
    options?: Configuration
  ): Promise<DeploymentGatesEvaluationResponse> {
    const requestContextPromise =
      this.requestFactory.triggerDeploymentGatesEvaluation(param.body, options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.triggerDeploymentGatesEvaluation(
            responseContext
          );
        });
    });
  }

  /**
   * Endpoint to update a deployment gate.
   * @param param The request object
   */
  public updateDeploymentGate(
    param: DeploymentGatesApiUpdateDeploymentGateRequest,
    options?: Configuration
  ): Promise<DeploymentGateResponse> {
    const requestContextPromise = this.requestFactory.updateDeploymentGate(
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateDeploymentGate(responseContext);
        });
    });
  }

  /**
   * Update an existing deployment gate evaluation feedback record authored by the authenticated user.
   * Provide at least one of `verdict` (or legacy `feedback`) or `comment`.
   * Omitting `comment` (or passing `null`) preserves the existing comment; passing an empty string clears it.
   * Returns `403 Forbidden` if the feedback was authored by a different user.
   * @param param The request object
   */
  public updateDeploymentGateEvaluationFeedback(
    param: DeploymentGatesApiUpdateDeploymentGateEvaluationFeedbackRequest,
    options?: Configuration
  ): Promise<DeploymentGateFeedbackResponse> {
    const requestContextPromise =
      this.requestFactory.updateDeploymentGateEvaluationFeedback(
        param.id,
        param.feedbackId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateDeploymentGateEvaluationFeedback(
            responseContext
          );
        });
    });
  }

  /**
   * Endpoint to update a deployment rule.
   * @param param The request object
   */
  public updateDeploymentRule(
    param: DeploymentGatesApiUpdateDeploymentRuleRequest,
    options?: Configuration
  ): Promise<DeploymentRuleResponse> {
    const requestContextPromise = this.requestFactory.updateDeploymentRule(
      param.gateId,
      param.id,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateDeploymentRule(responseContext);
        });
    });
  }
}

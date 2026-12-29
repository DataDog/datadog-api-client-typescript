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
import { RestrictionPolicyResponse } from "../models/RestrictionPolicyResponse";
import { RestrictionPolicyUpdateRequest } from "../models/RestrictionPolicyUpdateRequest";

export class RestrictionPoliciesApiRequestFactory extends BaseAPIRequestFactory {
  public async deleteRestrictionPolicy(
    resourceId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'resourceId' is not null or undefined
    if (resourceId === null || resourceId === undefined) {
      throw new RequiredError("resourceId", "deleteRestrictionPolicy");
    }

    // Path Params
    const localVarPath = "/api/v2/restriction_policy/{resource_id}".replace(
      "{resource_id}",
      encodeURIComponent(String(resourceId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.RestrictionPoliciesApi.deleteRestrictionPolicy")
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

  public async getRestrictionPolicy(
    resourceId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'resourceId' is not null or undefined
    if (resourceId === null || resourceId === undefined) {
      throw new RequiredError("resourceId", "getRestrictionPolicy");
    }

    // Path Params
    const localVarPath = "/api/v2/restriction_policy/{resource_id}".replace(
      "{resource_id}",
      encodeURIComponent(String(resourceId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.RestrictionPoliciesApi.getRestrictionPolicy")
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

  public async updateRestrictionPolicy(
    resourceId: string,
    body: RestrictionPolicyUpdateRequest,
    allowSelfLockout?: boolean,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'resourceId' is not null or undefined
    if (resourceId === null || resourceId === undefined) {
      throw new RequiredError("resourceId", "updateRestrictionPolicy");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateRestrictionPolicy");
    }

    // Path Params
    const localVarPath = "/api/v2/restriction_policy/{resource_id}".replace(
      "{resource_id}",
      encodeURIComponent(String(resourceId))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.RestrictionPoliciesApi.updateRestrictionPolicy")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (allowSelfLockout !== undefined) {
      requestContext.setQueryParam(
        "allow_self_lockout",
        ObjectSerializer.serialize(allowSelfLockout, "boolean", ""),
        ""
      );
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "RestrictionPolicyUpdateRequest", ""),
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

export class RestrictionPoliciesApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteRestrictionPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteRestrictionPolicy(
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
   * @params response Response returned by the server for a request to getRestrictionPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getRestrictionPolicy(
    response: ResponseContext
  ): Promise<RestrictionPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: RestrictionPolicyResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "RestrictionPolicyResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as RestrictionPolicyResponse;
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
      const body: RestrictionPolicyResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "RestrictionPolicyResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as RestrictionPolicyResponse;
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
   * @params response Response returned by the server for a request to updateRestrictionPolicy
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateRestrictionPolicy(
    response: ResponseContext
  ): Promise<RestrictionPolicyResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: RestrictionPolicyResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "RestrictionPolicyResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as RestrictionPolicyResponse;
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
      const body: RestrictionPolicyResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "RestrictionPolicyResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as RestrictionPolicyResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface RestrictionPoliciesApiDeleteRestrictionPolicyRequest {
  /**
   * Identifier, formatted as `type:id`. Supported types: `ai-gateway-provider`, `ai-gateway-route`, `ai-gateway-capture-override`, `ai-gateway-budget`, `ai-gateway-rate-limit`, `ai-gateway-guardrail-binding`, `dashboard`, `integration-service`, `integration-webhook`, `notebook`, `powerpack`, `reference-table`, `security-rule`, `slo`, `synthetics-global-variable`, `synthetics-test`, `synthetics-private-location`, `synthetics-downtime`, `monitor`, `workflow`, `app-builder-app`, `connection`, `connection-group`, `rum-application`, `cross-org-connection`, `spreadsheet`, `on-call-schedule`, `on-call-escalation-policy`, `on-call-team-routing-rules`, `logs-pipeline`, `case-management-project`, `monitor-notification-rule`, `status-page`, `feature-flag`, `feature-flag-environment`, `fleet-scope`, `network-path-config`.
   * @type string
   */
  resourceId: string;
}

export interface RestrictionPoliciesApiGetRestrictionPolicyRequest {
  /**
   * Identifier, formatted as `type:id`. Supported types: `ai-gateway-provider`, `ai-gateway-route`, `ai-gateway-capture-override`, `ai-gateway-budget`, `ai-gateway-rate-limit`, `ai-gateway-guardrail-binding`, `dashboard`, `integration-service`, `integration-webhook`, `notebook`, `powerpack`, `reference-table`, `security-rule`, `slo`, `synthetics-global-variable`, `synthetics-test`, `synthetics-private-location`, `synthetics-downtime`, `monitor`, `workflow`, `app-builder-app`, `connection`, `connection-group`, `rum-application`, `cross-org-connection`, `spreadsheet`, `on-call-schedule`, `on-call-escalation-policy`, `on-call-team-routing-rules`, `logs-pipeline`, `case-management-project`, `monitor-notification-rule`, `status-page`, `feature-flag`, `feature-flag-environment`, `fleet-scope`, `network-path-config`.
   * @type string
   */
  resourceId: string;
}

export interface RestrictionPoliciesApiUpdateRestrictionPolicyRequest {
  /**
   * Identifier, formatted as `type:id`. Supported types: `ai-gateway-provider`, `ai-gateway-route`, `ai-gateway-capture-override`, `ai-gateway-budget`, `ai-gateway-rate-limit`, `ai-gateway-guardrail-binding`, `dashboard`, `integration-service`, `integration-webhook`, `notebook`, `powerpack`, `reference-table`, `security-rule`, `slo`, `synthetics-global-variable`, `synthetics-test`, `synthetics-private-location`, `synthetics-downtime`, `monitor`, `workflow`, `app-builder-app`, `connection`, `connection-group`, `rum-application`, `cross-org-connection`, `spreadsheet`, `on-call-schedule`, `on-call-escalation-policy`, `on-call-team-routing-rules`, `logs-pipeline`, `case-management-project`, `monitor-notification-rule`, `status-page`, `feature-flag`, `feature-flag-environment`, `fleet-scope`, `network-path-config`.
   * @type string
   */
  resourceId: string;
  /**
   * Restriction policy payload
   * @type RestrictionPolicyUpdateRequest
   */
  body: RestrictionPolicyUpdateRequest;
  /**
   * Allows admins (users with the `user_access_manage` permission) to remove their own access from the resource if set to `true`. By default, this is set to `false`, preventing admins from locking themselves out.
   * @type boolean
   */
  allowSelfLockout?: boolean;
}

export class RestrictionPoliciesApi {
  private requestFactory: RestrictionPoliciesApiRequestFactory;
  private responseProcessor: RestrictionPoliciesApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: RestrictionPoliciesApiRequestFactory,
    responseProcessor?: RestrictionPoliciesApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new RestrictionPoliciesApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new RestrictionPoliciesApiResponseProcessor(configuration);
  }

  /**
   * Deletes the restriction policy associated with a specified resource.
   * For AI Gateway provider, route, capture override, budget, rate limit, and guardrail binding policies, requires `ai_gateway_config_write` and standard restriction-policy authorization.
   * Deleting a provider, route, capture override, budget, rate limit, or guardrail binding policy restores normal unrestricted defaults.
   * @param param The request object
   */
  public deleteRestrictionPolicy(
    param: RestrictionPoliciesApiDeleteRestrictionPolicyRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise = this.requestFactory.deleteRestrictionPolicy(
      param.resourceId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteRestrictionPolicy(
            responseContext
          );
        });
    });
  }

  /**
   * Retrieves the restriction policy associated with a specified resource.
   * For AI Gateway provider, route, capture override, budget, rate limit, and guardrail binding policies, requires `ai_gateway_config_read`.
   * @param param The request object
   */
  public getRestrictionPolicy(
    param: RestrictionPoliciesApiGetRestrictionPolicyRequest,
    options?: Configuration
  ): Promise<RestrictionPolicyResponse> {
    const requestContextPromise = this.requestFactory.getRestrictionPolicy(
      param.resourceId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getRestrictionPolicy(responseContext);
        });
    });
  }

  /**
   * Updates the restriction policy associated with a resource.
   *
   * #### Supported resources
   * Restriction policies can be applied to the following resources:
   * - AI Gateway Providers: `ai-gateway-provider`
   * - AI Gateway Routes: `ai-gateway-route`
   * - AI Gateway Capture Overrides: `ai-gateway-capture-override`
   * - AI Gateway Budgets: `ai-gateway-budget`
   * - AI Gateway Rate Limits: `ai-gateway-rate-limit`
   * - AI Gateway Guardrail Bindings: `ai-gateway-guardrail-binding`
   * - Dashboards: `dashboard`
   * - Integration Services: `integration-service`
   * - Integration Webhooks: `integration-webhook`
   * - Notebooks: `notebook`
   * - Powerpacks: `powerpack`
   * - Reference Tables: `reference-table`
   * - Security Rules: `security-rule`
   * - Service Level Objectives: `slo`
   * - Synthetic Global Variables: `synthetics-global-variable`
   * - Synthetic Tests: `synthetics-test`
   * - Synthetic Private Locations: `synthetics-private-location`
   * - Synthetic Downtimes: `synthetics-downtime`
   * - Monitors: `monitor`
   * - Workflows: `workflow`
   * - App Builder Apps: `app-builder-app`
   * - Connections: `connection`
   * - Connection Groups: `connection-group`
   * - RUM Applications: `rum-application`
   * - Cross Org Connections: `cross-org-connection`
   * - Spreadsheets: `spreadsheet`
   * - On-Call Schedules: `on-call-schedule`
   * - On-Call Escalation Policies: `on-call-escalation-policy`
   * - On-Call Team Routing Rules: `on-call-team-routing-rules`
   * - Logs Pipelines: `logs-pipeline`
   * - Case Management Projects: `case-management-project`
   * - Monitor Notification Rules: `monitor-notification-rule`
   * - Status Pages: `status-page`
   * - Feature Flags: `feature-flag`
   * - Feature Flag Environments: `feature-flag-environment`
   * - Fleet Automation Scopes: `fleet-scope`
   * - Network Path Configs: `network-path-config`
   *
   * AI Gateway provider policies control configuration and inherited model/catalog/pricing visibility. Route policies control route configuration and identifying nested references.
   * Rate limit policies use the rate limit UUID as the resource ID. Viewers can read the rate limit and its counters.
   * Editors can also update or archive it. Rate limits apply to matching inference traffic regardless of management access.
   * Guardrail binding policies use the stable binding ID as the resource ID and control access to individual bindings.
   * Binding editors can change enforcement settings even if the attached route or AI Guard policy is restricted.
   * Capture override policies control who can view and edit override configuration. Hidden overrides remain effective for traffic.
   * Budget policies control management visibility and mutations, including inherited current-period and instance actions.
   * Hidden budgets still limit requests and contribute to complete organization spend. Archiving retains their restriction policies.
   * The editor relation includes View. Providers, routes, capture overrides, budgets, rate limits, and guardrail bindings have no Run relation; restriction policies don't affect inference.
   * Reading provider, route, capture override, budget, rate limit, or guardrail binding policies requires `ai_gateway_config_read`. Updating or deleting them requires
   * `ai_gateway_config_write` and follows standard restriction-policy authorization, including
   * administrator recovery and self-lockout checks.
   * Providers, routes, capture overrides, budgets, rate limits, and guardrail bindings without a restriction policy retain the normal unrestricted defaults.
   *
   * #### Supported relations for resources
   * Resource Type               | Supported Relations
   * ----------------------------|--------------------------
   * AI Gateway Providers        | `viewer`, `editor`
   * AI Gateway Routes           | `viewer`, `editor`
   * AI Gateway Capture Overrides | `viewer`, `editor`
   * AI Gateway Budgets          | `viewer`, `editor`
   * AI Gateway Rate Limits      | `viewer`, `editor`
   * AI Gateway Guardrail Bindings | `viewer`, `editor`
   * Dashboards                  | `viewer`, `editor`
   * Integration Services        | `viewer`, `editor`
   * Integration Webhooks        | `viewer`, `editor`
   * Notebooks                   | `viewer`, `editor`
   * Powerpacks                  | `viewer`, `editor`
   * Security Rules              | `viewer`, `editor`
   * Service Level Objectives    | `viewer`, `editor`
   * Synthetic Global Variables  | `viewer`, `editor`
   * Synthetic Tests             | `viewer`, `editor`
   * Synthetic Private Locations | `viewer`, `editor`
   * Synthetic Downtimes         | `viewer`, `editor`
   * Monitors                    | `viewer`, `editor`
   * Reference Tables            | `viewer`, `editor`
   * Workflows                   | `viewer`, `runner`, `editor`
   * App Builder Apps            | `viewer`, `editor`
   * Connections                 | `viewer`, `resolver`, `editor`
   * Connection Groups           | `viewer`, `editor`
   * RUM Application             | `viewer`, `editor`
   * Cross Org Connections       | `viewer`, `editor`
   * Spreadsheets                | `viewer`, `editor`
   * On-Call Schedules           | `viewer`, `overrider`, `editor`
   * On-Call Escalation Policies | `viewer`, `editor`
   * On-Call Team Routing Rules  | `viewer`, `editor`
   * Logs Pipelines              | `viewer`, `processors_editor`, `editor`
   * Case Management Projects    | `viewer`, `contributor`, `manager`
   * Monitor Notification Rules  | `viewer`, `editor`
   * Status Pages                | `viewer`, `responder`, `manager`
   * Feature Flags               | `viewer`, `contributor`, `editor`
   * Feature Flag Environments   | `viewer`, `contributor`, `editor`
   * Fleet Automation Scopes     | `viewer`, `editor`
   * Network Path Configs        | `viewer`, `editor`
   * @param param The request object
   */
  public updateRestrictionPolicy(
    param: RestrictionPoliciesApiUpdateRestrictionPolicyRequest,
    options?: Configuration
  ): Promise<RestrictionPolicyResponse> {
    const requestContextPromise = this.requestFactory.updateRestrictionPolicy(
      param.resourceId,
      param.body,
      param.allowSelfLockout,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateRestrictionPolicy(
            responseContext
          );
        });
    });
  }
}

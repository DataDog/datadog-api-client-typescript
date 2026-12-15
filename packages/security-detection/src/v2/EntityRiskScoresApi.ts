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
import { EntityRiskContributorsResponse } from "./models/EntityRiskContributorsResponse";
import { EntityRiskContributorsSort } from "./models/EntityRiskContributorsSort";
import { EntityRiskContributorType } from "./models/EntityRiskContributorType";
import { JSONAPIErrorResponse } from "./models/JSONAPIErrorResponse";
import { SecurityEntityRiskScoreAttributesSeverity } from "./models/SecurityEntityRiskScoreAttributesSeverity";
import { SecurityEntityRiskScoreResponse } from "./models/SecurityEntityRiskScoreResponse";
import { SecurityEntityRiskScoresResponse } from "./models/SecurityEntityRiskScoresResponse";
import { version } from "../version";

export class EntityRiskScoresApiRequestFactory extends BaseAPIRequestFactory {
  public userAgent: string | undefined;

  public constructor(configuration: Configuration) {
    super(configuration);
    if (!isBrowser) {
      this.userAgent = buildUserAgent("security-detection", version);
    }
  }
  public async getEntityRiskContributors(
    entityId: string,
    limit?: number,
    sort?: EntityRiskContributorsSort,
    filterType?: Array<EntityRiskContributorType>,
    filterSeverity?: Array<SecurityEntityRiskScoreAttributesSeverity>,
    filterLogSource?: Array<string>,
    filterContributingOnly?: boolean,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getEntityRiskContributors'");
    if (!_config.unstableOperations["v2.getEntityRiskContributors"]) {
      throw new Error(
        "Unstable operation 'getEntityRiskContributors' is disabled. Enable it by setting `configuration.unstableOperations['v2.getEntityRiskContributors'] = true`",
      );
    }

    // verify required parameter 'entityId' is not null or undefined
    if (entityId === null || entityId === undefined) {
      throw new RequiredError("entityId", "getEntityRiskContributors");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security/siem/entity_risks/{entity_id}/contributors".replace(
        "{entity_id}",
        encodeURIComponent(String(entityId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.EntityRiskScoresApi.getEntityRiskContributors",
      EntityRiskScoresApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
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
    if (limit !== undefined) {
      requestContext.setQueryParam(
        "limit",
        serialize(limit, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (sort !== undefined) {
      requestContext.setQueryParam(
        "sort",
        serialize(sort, TypingInfo, "EntityRiskContributorsSort", ""),
        "",
      );
    }
    if (filterType !== undefined) {
      requestContext.setQueryParam(
        "filter[type]",
        serialize(
          filterType,
          TypingInfo,
          "Array<EntityRiskContributorType>",
          "",
        ),
        "multi",
      );
    }
    if (filterSeverity !== undefined) {
      requestContext.setQueryParam(
        "filter[severity]",
        serialize(
          filterSeverity,
          TypingInfo,
          "Array<SecurityEntityRiskScoreAttributesSeverity>",
          "",
        ),
        "multi",
      );
    }
    if (filterLogSource !== undefined) {
      requestContext.setQueryParam(
        "filter[log_source]",
        serialize(filterLogSource, TypingInfo, "Array<string>", ""),
        "multi",
      );
    }
    if (filterContributingOnly !== undefined) {
      requestContext.setQueryParam(
        "filter[contributing_only]",
        serialize(filterContributingOnly, TypingInfo, "boolean", ""),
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

  public async getEntityRiskScore(
    entityId: string,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getEntityRiskScore'");
    if (!_config.unstableOperations["v2.getEntityRiskScore"]) {
      throw new Error(
        "Unstable operation 'getEntityRiskScore' is disabled. Enable it by setting `configuration.unstableOperations['v2.getEntityRiskScore'] = true`",
      );
    }

    // verify required parameter 'entityId' is not null or undefined
    if (entityId === null || entityId === undefined) {
      throw new RequiredError("entityId", "getEntityRiskScore");
    }

    // Path Params
    const localVarPath =
      "/api/v2/security-entities/risk-scores/{entity_id}".replace(
        "{entity_id}",
        encodeURIComponent(String(entityId)),
      );

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.EntityRiskScoresApi.getEntityRiskScore",
      EntityRiskScoresApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set User-Agent
    if (this.userAgent) {
      requestContext.setHeaderParam("User-Agent", this.userAgent);
    }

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

  public async listEntityRiskScores(
    from?: number,
    to?: number,
    pageSize?: number,
    pageNumber?: number,
    pageQueryId?: string,
    filterSort?: string,
    filterQuery?: string,
    entityType?: Array<string>,
    _options?: Configuration,
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listEntityRiskScores'");
    if (!_config.unstableOperations["v2.listEntityRiskScores"]) {
      throw new Error(
        "Unstable operation 'listEntityRiskScores' is disabled. Enable it by setting `configuration.unstableOperations['v2.listEntityRiskScores'] = true`",
      );
    }

    // Path Params
    const localVarPath = "/api/v2/security-entities/risk-scores";

    // Make Request Context
    const { server, overrides } = _config.getServerAndOverrides(
      "v2.EntityRiskScoresApi.listEntityRiskScores",
      EntityRiskScoresApi.operationServers,
    );
    const requestContext = server.makeRequestContext(
      localVarPath,
      HttpMethod.GET,
      overrides,
    );
    requestContext.setHeaderParam("Accept", "application/json");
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
    if (from !== undefined) {
      requestContext.setQueryParam(
        "from",
        serialize(from, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (to !== undefined) {
      requestContext.setQueryParam(
        "to",
        serialize(to, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page[size]",
        serialize(pageSize, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (pageNumber !== undefined) {
      requestContext.setQueryParam(
        "page[number]",
        serialize(pageNumber, TypingInfo, "number", "int64"),
        "",
      );
    }
    if (pageQueryId !== undefined) {
      requestContext.setQueryParam(
        "page[queryId]",
        serialize(pageQueryId, TypingInfo, "string", ""),
        "",
      );
    }
    if (filterSort !== undefined) {
      requestContext.setQueryParam(
        "filter[sort]",
        serialize(filterSort, TypingInfo, "string", ""),
        "",
      );
    }
    if (filterQuery !== undefined) {
      requestContext.setQueryParam(
        "filter[query]",
        serialize(filterQuery, TypingInfo, "string", ""),
        "",
      );
    }
    if (entityType !== undefined) {
      requestContext.setQueryParam(
        "entityType",
        serialize(entityType, TypingInfo, "Array<string>", ""),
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
}

export class EntityRiskScoresApiResponseProcessor {
  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getEntityRiskContributors
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getEntityRiskContributors(
    response: ResponseContext,
  ): Promise<EntityRiskContributorsResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: EntityRiskContributorsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "EntityRiskContributorsResponse",
      ) as EntityRiskContributorsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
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
      const body: EntityRiskContributorsResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "EntityRiskContributorsResponse",
        "",
      ) as EntityRiskContributorsResponse;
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
   * @params response Response returned by the server for a request to getEntityRiskScore
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getEntityRiskScore(
    response: ResponseContext,
  ): Promise<SecurityEntityRiskScoreResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityEntityRiskScoreResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityEntityRiskScoreResponse",
      ) as SecurityEntityRiskScoreResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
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
      const body: SecurityEntityRiskScoreResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityEntityRiskScoreResponse",
        "",
      ) as SecurityEntityRiskScoreResponse;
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
   * @params response Response returned by the server for a request to listEntityRiskScores
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listEntityRiskScores(
    response: ResponseContext,
  ): Promise<SecurityEntityRiskScoresResponse> {
    const contentType = normalizeMediaType(response.headers["content-type"]);
    if (response.httpStatusCode === 200) {
      const body: SecurityEntityRiskScoresResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityEntityRiskScoresResponse",
      ) as SecurityEntityRiskScoresResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 401 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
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
      const body: SecurityEntityRiskScoresResponse = deserialize(
        parse(await response.body.text(), contentType),
        TypingInfo,
        "SecurityEntityRiskScoresResponse",
        "",
      ) as SecurityEntityRiskScoresResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"',
    );
  }
}

export interface EntityRiskScoresApiGetEntityRiskContributorsRequest {
  /**
   * The URL-encoded unique identifier for the entity.
   * @type string
   */
  entityId: string;
  /**
   * Maximum number of top-ranked contributors to return, capped at 50. The top contributors are selected by score, then severity, then signal count.
   * @type number
   */
  limit?: number;
  /**
   * Sort key for the returned contributors. Sorting changes only the order of the results, not which contributors are selected.
   * Allowed values are `score_contribution.score_impact`, `last_seen_at`, and `severity`. Add a `-` prefix to sort in descending order.
   * When two contributors have equal values for the sort key, they are ordered by the same ranking used to select the top contributors (score impact, then severity, then signal count); any remaining ties resolve deterministically in a stable order. Ties are not otherwise flagged in the response.
   * @type EntityRiskContributorsSort
   */
  sort?: EntityRiskContributorsSort;
  /**
   * Restrict results to the given contributor types. Repeat the parameter or separate values with commas.
   * Allowed values are `detection_rule`, `misconfiguration`, and `identity_risk`.
   * @type Array<EntityRiskContributorType>
   */
  filterType?: Array<EntityRiskContributorType>;
  /**
   * Restrict results to contributors with the given severities. Repeat the parameter or separate values with commas.
   * Allowed values are `critical`, `high`, `medium`, `low`, and `info`.
   * @type Array<SecurityEntityRiskScoreAttributesSeverity>
   */
  filterSeverity?: Array<SecurityEntityRiskScoreAttributesSeverity>;
  /**
   * Restrict detection-rule contributors to those that evaluate the given log sources. Repeat the parameter or separate values with commas.
   * @type Array<string>
   */
  filterLogSource?: Array<string>;
  /**
   * Return only contributors that add points to the risk score. Defaults to `true`. Set to `false` to also include rules that add zero points, which still contribute through the `rule_diversity` modifier.
   * @type boolean
   */
  filterContributingOnly?: boolean;
}

export interface EntityRiskScoresApiGetEntityRiskScoreRequest {
  /**
   * The URL-encoded unique identifier for the entity.
   * @type string
   */
  entityId: string;
}

export interface EntityRiskScoresApiListEntityRiskScoresRequest {
  /**
   * Start time for the query in Unix timestamp (milliseconds). Defaults to 2 weeks ago.
   * @type number
   */
  from?: number;
  /**
   * End time for the query in Unix timestamp (milliseconds). Defaults to now.
   * @type number
   */
  to?: number;
  /**
   * Size of the page to return. Maximum is 1000.
   * @type number
   */
  pageSize?: number;
  /**
   * Page number to return (1-indexed).
   * @type number
   */
  pageNumber?: number;
  /**
   * Query ID for pagination consistency.
   * @type string
   */
  pageQueryId?: string;
  /**
   * Sort order for results. Format: `field:direction` where direction is `asc` or `desc`.
   * Supported fields: `riskScore`, `lastDetected`, `firstDetected`, `entityName`, `signalsDetected`.
   * @type string
   */
  filterSort?: string;
  /**
   * Supports filtering by entity attributes, risk scores, severity, and more. Terms take the form `field:value` and can be combined with the boolean operators `AND` and `OR`.
   * Example: `severity:critical AND entityType:aws_iam_user`
   * @type string
   */
  filterQuery?: string;
  /**
   * Filter by entity type(s). Can specify multiple values.
   * @type Array<string>
   */
  entityType?: Array<string>;
}

export class EntityRiskScoresApi {
  private requestFactory: EntityRiskScoresApiRequestFactory;
  private responseProcessor: EntityRiskScoresApiResponseProcessor;
  private configuration: Configuration;

  static operationServers: { [key: string]: BaseServerConfiguration[] } = {};

  public constructor(
    configuration?: Configuration,
    requestFactory?: EntityRiskScoresApiRequestFactory,
    responseProcessor?: EntityRiskScoresApiResponseProcessor,
  ) {
    this.configuration = configuration || createConfiguration();
    this.requestFactory =
      requestFactory ||
      new EntityRiskScoresApiRequestFactory(this.configuration);
    this.responseProcessor =
      responseProcessor || new EntityRiskScoresApiResponseProcessor();
  }

  /**
   * Get the contributors driving an entity's risk score over a fixed two-week window: the detection rules, misconfigurations, and identity risks behind the score, ranked across types by their score impact. The response also includes the per-type composition of the score and any entity-level score modifiers. Use this endpoint to find what drives an entity's risk score. For deeper investigation of the individual signals or findings, look up the returned `signal_ids` and finding identifiers with the Security Signals and Security Findings APIs.
   * @param param The request object
   */
  public getEntityRiskContributors(
    param: EntityRiskScoresApiGetEntityRiskContributorsRequest,
    options?: Configuration,
  ): Promise<EntityRiskContributorsResponse> {
    const requestContextPromise = this.requestFactory.getEntityRiskContributors(
      param.entityId,
      param.limit,
      param.sort,
      param.filterType,
      param.filterSeverity,
      param.filterLogSource,
      param.filterContributingOnly,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getEntityRiskContributors(
            responseContext,
          );
        });
    });
  }

  /**
   * Get the risk score for a specific entity by its ID. Returns security risk assessment including risk score, severity, detected signals, misconfigurations, and identity risks.
   * @param param The request object
   */
  public getEntityRiskScore(
    param: EntityRiskScoresApiGetEntityRiskScoreRequest,
    options?: Configuration,
  ): Promise<SecurityEntityRiskScoreResponse> {
    const requestContextPromise = this.requestFactory.getEntityRiskScore(
      param.entityId,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getEntityRiskScore(responseContext);
        });
    });
  }

  /**
   * Get a list of entity risk scores for your organization. Entity risk scores provide security risk assessment for entities like cloud resources, identities, or services based on detected signals, misconfigurations, and identity risks.
   * @param param The request object
   */
  public listEntityRiskScores(
    param: EntityRiskScoresApiListEntityRiskScoresRequest = {},
    options?: Configuration,
  ): Promise<SecurityEntityRiskScoresResponse> {
    const requestContextPromise = this.requestFactory.listEntityRiskScores(
      param.from,
      param.to,
      param.pageSize,
      param.pageNumber,
      param.pageQueryId,
      param.filterSort,
      param.filterQuery,
      param.entityType,
      options,
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listEntityRiskScores(responseContext);
        });
    });
  }
}

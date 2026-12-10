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

import { ClusterAutoscalingRecommendationsResponse } from "../models/ClusterAutoscalingRecommendationsResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class OrchestrationApiRequestFactory extends BaseAPIRequestFactory {
  public async getClusterAutoscalingPeriodicRecommendations(
    clusterName: string,
    filterClusterId?: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn(
      "Using unstable operation 'getClusterAutoscalingPeriodicRecommendations'"
    );
    if (
      !_config.unstableOperations[
        "v2.getClusterAutoscalingPeriodicRecommendations"
      ]
    ) {
      throw new Error(
        "Unstable operation 'getClusterAutoscalingPeriodicRecommendations' is disabled"
      );
    }

    // verify required parameter 'clusterName' is not null or undefined
    if (clusterName === null || clusterName === undefined) {
      throw new RequiredError(
        "clusterName",
        "getClusterAutoscalingPeriodicRecommendations"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/kubernetes/autoscaling/clusters/{cluster_name}/recommendations/periodic".replace(
        "{cluster_name}",
        encodeURIComponent(String(clusterName))
      );

    // Make Request Context
    const requestContext = _config
      .getServer(
        "v2.OrchestrationApi.getClusterAutoscalingPeriodicRecommendations"
      )
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterClusterId !== undefined) {
      requestContext.setQueryParam(
        "filter[cluster_id]",
        ObjectSerializer.serialize(filterClusterId, "string", ""),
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
}

export class OrchestrationApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getClusterAutoscalingPeriodicRecommendations
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getClusterAutoscalingPeriodicRecommendations(
    response: ResponseContext
  ): Promise<ClusterAutoscalingRecommendationsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: ClusterAutoscalingRecommendationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ClusterAutoscalingRecommendationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ClusterAutoscalingRecommendationsResponse;
      return body;
    }
    if (
      response.httpStatusCode === 401 ||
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
      const body: ClusterAutoscalingRecommendationsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "ClusterAutoscalingRecommendationsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as ClusterAutoscalingRecommendationsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface OrchestrationApiGetClusterAutoscalingPeriodicRecommendationsRequest {
  /**
   * The Kubernetes cluster name.
   * @type string
   */
  clusterName: string;
  /**
   * Specify as `?filter[cluster_id]=<cluster-id>` to disambiguate clusters that share a name.
   * @type string
   */
  filterClusterId?: string;
}

export class OrchestrationApi {
  private requestFactory: OrchestrationApiRequestFactory;
  private responseProcessor: OrchestrationApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: OrchestrationApiRequestFactory,
    responseProcessor?: OrchestrationApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new OrchestrationApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new OrchestrationApiResponseProcessor(configuration);
  }

  /**
   * Returns the latest periodic instance type recommendations for a Kubernetes cluster. If more than one visible cluster has the requested name, the request returns a conflict response listing the candidate cluster IDs. Repeat the request with the desired cluster's ID in the `filter[cluster_id]` query parameter. A cluster that is not visible to the caller returns an empty data array.
   * @param param The request object
   */
  public getClusterAutoscalingPeriodicRecommendations(
    param: OrchestrationApiGetClusterAutoscalingPeriodicRecommendationsRequest,
    options?: Configuration
  ): Promise<ClusterAutoscalingRecommendationsResponse> {
    const requestContextPromise =
      this.requestFactory.getClusterAutoscalingPeriodicRecommendations(
        param.clusterName,
        param.filterClusterId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getClusterAutoscalingPeriodicRecommendations(
            responseContext
          );
        });
    });
  }
}

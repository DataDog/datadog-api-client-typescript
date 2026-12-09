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
import { CancelDataDeletionResponseBody } from "../models/CancelDataDeletionResponseBody";
import { CreateDataDeletionRequestBody } from "../models/CreateDataDeletionRequestBody";
import { CreateDataDeletionResponseBody } from "../models/CreateDataDeletionResponseBody";
import { GetDataDeletionsResponseBody } from "../models/GetDataDeletionsResponseBody";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class DataDeletionApiRequestFactory extends BaseAPIRequestFactory {
  public async cancelDataDeletionRequest(
    id: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new RequiredError("id", "cancelDataDeletionRequest");
    }

    // Path Params
    const localVarPath = "/api/v2/deletion/requests/{id}/cancel".replace(
      "{id}",
      encodeURIComponent(String(id))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DataDeletionApi.cancelDataDeletionRequest")
      .makeRequestContext(localVarPath, HttpMethod.PUT);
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

  public async createDataDeletionRequest(
    product: string,
    body: CreateDataDeletionRequestBody,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'product' is not null or undefined
    if (product === null || product === undefined) {
      throw new RequiredError("product", "createDataDeletionRequest");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createDataDeletionRequest");
    }

    // Path Params
    const localVarPath = "/api/v2/deletion/data/{product}".replace(
      "{product}",
      encodeURIComponent(String(product))
    );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DataDeletionApi.createDataDeletionRequest")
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
      ObjectSerializer.serialize(body, "CreateDataDeletionRequestBody", ""),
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

  public async getDataDeletionRequests(
    nextPage?: string,
    product?: string,
    query?: string,
    status?: string,
    pageSize?: Int64Input,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/deletion/requests";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.DataDeletionApi.getDataDeletionRequests")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (nextPage !== undefined) {
      requestContext.setQueryParam(
        "next_page",
        ObjectSerializer.serialize(nextPage, "string", ""),
        ""
      );
    }
    if (product !== undefined) {
      requestContext.setQueryParam(
        "product",
        ObjectSerializer.serialize(product, "string", ""),
        ""
      );
    }
    if (query !== undefined) {
      requestContext.setQueryParam(
        "query",
        ObjectSerializer.serialize(query, "string", ""),
        ""
      );
    }
    if (status !== undefined) {
      requestContext.setQueryParam(
        "status",
        ObjectSerializer.serialize(status, "string", ""),
        ""
      );
    }
    if (pageSize !== undefined) {
      requestContext.setQueryParam(
        "page_size",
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
}

export class DataDeletionApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to cancelDataDeletionRequest
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async cancelDataDeletionRequest(
    response: ResponseContext
  ): Promise<CancelDataDeletionResponseBody> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CancelDataDeletionResponseBody = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CancelDataDeletionResponseBody",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CancelDataDeletionResponseBody;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 412 ||
      response.httpStatusCode === 500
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
      const body: CancelDataDeletionResponseBody = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CancelDataDeletionResponseBody",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CancelDataDeletionResponseBody;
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
   * @params response Response returned by the server for a request to createDataDeletionRequest
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createDataDeletionRequest(
    response: ResponseContext
  ): Promise<CreateDataDeletionResponseBody> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CreateDataDeletionResponseBody = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CreateDataDeletionResponseBody",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CreateDataDeletionResponseBody;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 412 ||
      response.httpStatusCode === 500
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
      const body: CreateDataDeletionResponseBody = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CreateDataDeletionResponseBody",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CreateDataDeletionResponseBody;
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
   * @params response Response returned by the server for a request to getDataDeletionRequests
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getDataDeletionRequests(
    response: ResponseContext
  ): Promise<GetDataDeletionsResponseBody> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: GetDataDeletionsResponseBody = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GetDataDeletionsResponseBody",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GetDataDeletionsResponseBody;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 500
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
      const body: GetDataDeletionsResponseBody = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "GetDataDeletionsResponseBody",
        "",
        this.configuration?.preserveLargeIntegers
      ) as GetDataDeletionsResponseBody;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface DataDeletionApiCancelDataDeletionRequestRequest {
  /**
   * ID of the deletion request.
   * @type string
   */
  id: string;
}

export interface DataDeletionApiCreateDataDeletionRequestRequest {
  /**
   * Name of the product to be deleted. Only `logs` is supported.
   * @type string
   */
  product: string;
  /**
   * @type CreateDataDeletionRequestBody
   */
  body: CreateDataDeletionRequestBody;
}

export interface DataDeletionApiGetDataDeletionRequestsRequest {
  /**
   * The next page of the previous search. If the next_page parameter is included, the rest of the query elements are ignored.
   * @type string
   */
  nextPage?: string;
  /**
   * Retrieve only the requests related to the given product.
   * @type string
   */
  product?: string;
  /**
   * Retrieve only the requests that matches the given query.
   * @type string
   */
  query?: string;
  /**
   * Retrieve only the requests with the given status.
   * @type string
   */
  status?: string;
  /**
   * Sets the page size of the search.
   * @type Int64Input
   */
  pageSize?: Int64Input;
}

export class DataDeletionApi {
  private requestFactory: DataDeletionApiRequestFactory;
  private responseProcessor: DataDeletionApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: DataDeletionApiRequestFactory,
    responseProcessor?: DataDeletionApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new DataDeletionApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor || new DataDeletionApiResponseProcessor(configuration);
  }

  /**
   * Cancels a data deletion request by providing its ID.
   * @param param The request object
   */
  public cancelDataDeletionRequest(
    param: DataDeletionApiCancelDataDeletionRequestRequest,
    options?: Configuration
  ): Promise<CancelDataDeletionResponseBody> {
    const requestContextPromise = this.requestFactory.cancelDataDeletionRequest(
      param.id,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.cancelDataDeletionRequest(
            responseContext
          );
        });
    });
  }

  /**
   * Creates a data deletion request by providing a query and a timeframe targeting the proper data.
   * @param param The request object
   */
  public createDataDeletionRequest(
    param: DataDeletionApiCreateDataDeletionRequestRequest,
    options?: Configuration
  ): Promise<CreateDataDeletionResponseBody> {
    const requestContextPromise = this.requestFactory.createDataDeletionRequest(
      param.product,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createDataDeletionRequest(
            responseContext
          );
        });
    });
  }

  /**
   * Gets a list of data deletion requests based on several filter parameters.
   * @param param The request object
   */
  public getDataDeletionRequests(
    param: DataDeletionApiGetDataDeletionRequestsRequest = {},
    options?: Configuration
  ): Promise<GetDataDeletionsResponseBody> {
    const requestContextPromise = this.requestFactory.getDataDeletionRequests(
      param.nextPage,
      param.product,
      param.query,
      param.status,
      param.pageSize,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getDataDeletionRequests(
            responseContext
          );
        });
    });
  }
}

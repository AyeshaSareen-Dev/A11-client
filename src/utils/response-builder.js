/**
 * ResponseBuilder class using the factory builder pattern to create standardized API responses.
 */
class ResponseBuilder {
  constructor() {
    this.response = {
      message: '',
      statusCode: 500,
      error: true,
      timestamp: Date.now(),
    };
  }

  /**
   * Factory method to initialize a success response.
   * @param {number} [statusCode=200] - HTTP status code.
   * @returns {ResponseBuilder} - Instance of ResponseBuilder.
   */
  static success(statusCode = 200) {
    const builder = new ResponseBuilder();
    builder.response.statusCode = statusCode;
    builder.response.error = false;
    return builder;
  }

  /**
   * Factory method to initialize an error response.
   * @param {number} [statusCode=500] - HTTP status code.
   * @returns {ResponseBuilder} - Instance of ResponseBuilder.
   */
  static error(statusCode = 500) {
    const builder = new ResponseBuilder();
    builder.response.statusCode = statusCode;
    builder.response.error = true;
    return builder;
  }

  /**
   * Sets the response message.
   * @param {string} message - Response message.
   * @returns {ResponseBuilder} - Instance for chaining.
   */
  withMessage(message) {
    this.response.message = message;
    return this;
  }

  /**
   * Sets the payload for success responses.
   * @param {any} payload - Response data.
   * @returns {ResponseBuilder} - Instance for chaining.
   */
  withPayload(payload) {
    this.response.payload = payload;
    return this;
  }

  /**
   * Sets pagination metadata for success responses.
   * @param {object} meta - Metadata (e.g., { page: 1, total: 100 }).
   * @returns {ResponseBuilder} - Instance for chaining.
   */
  withMeta(meta) {
    this.response.meta = meta;
    return this;
  }

  /**
   * Sets the request path.
   * @param {string} path - Request path (e.g., "/api/trips").
   * @returns {ResponseBuilder} - Instance for chaining.
   */
  withPath(path) {
    this.response.path = path;
    return this;
  }

  /**
   * Builds and returns the final response object.
   * @returns {object} - The constructed response.
   */
  build() {
    return this.response;
  }
}

export default ResponseBuilder;
export class ApiResponse<T = unknown> {
  readonly success: boolean;
  readonly statusCode: number;
  readonly message: string;
  readonly data: T | null;

  constructor(statusCode: number, data: T | null = null, message = "Success") {
    this.statusCode = statusCode;
    this.success = statusCode >= 200 && statusCode < 300;
    this.message = message;
    this.data = data;
  }

  static ok<T>(data: T, message = "Success") {
    return new ApiResponse(200, data, message);
  }

  static created<T>(data: T, message = "Created") {
    return new ApiResponse(201, data, message);
  }

  static noContent() {
    return new ApiResponse(204, null, "No Content");
  }
}

export class NetworkError extends Error {
  public response: Response;
  constructor(response: Response) {
    super(
      `Network call to ${response.url} failed with error: ${response.status} - ${response.statusText}`
    );
    this.response = response;
  }
}

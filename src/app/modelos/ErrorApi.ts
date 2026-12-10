export interface ErrorApi {
  title: string;
  status: number;
  detail: string;
  instance: string;
  timestamp: string;
  errores?: Record<string, string>;
}

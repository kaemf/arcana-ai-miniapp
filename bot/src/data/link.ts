import { config } from "../base/config";

export default function Link(local?: boolean): string {
  if (local === true) {
    return `https://127.0.0.1:${config.port}`;
  }
  return config.webAppUrl;
}

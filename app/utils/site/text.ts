export type Run = string | { code: string } | { strong: string } | { metric: string };

export interface Row {
  aside?: string;
  name: string;
  text: Run[];
  to?: string;
}

export interface Driver {
  drive(): Promise<void>;
}

import { Injectable } from '@angular/core';
import { env } from '../../env/env';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private readonly config = env;

  get apiUrl(): string {
    return this.config.apiUrl;
  }

  get defaultBudget(): number {
    return this.config.defaultBudget;
  }

  get defaultPageSize(): number {
    return this.config.pagination.defaultPageSize;
  }

  get maxPageSize(): number {
    return this.config.pagination.maxPageSize;
  }

  get maxTags(): number {
    return this.config.expense.maxTags;
  }

  get maxTagLength(): number {
    return this.config.expense.maxTagLength;
  }

  get enableConsoleLogging(): boolean {
    return this.config.logging.enableConsoleLogging;
  }

  get logLevel(): string {
    return this.config.logging.logLevel;
  }
}

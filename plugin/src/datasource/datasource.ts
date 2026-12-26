import { DataSourceInstanceSettings, CoreApp } from '@grafana/data';
import { DataSourceWithBackend } from '@grafana/runtime';

import { EclyraQuery, EclyraDataSourceOptions, DEFAULT_QUERY } from './types';

export class DataSource extends DataSourceWithBackend<EclyraQuery, EclyraDataSourceOptions> {
  constructor(instanceSettings: DataSourceInstanceSettings<EclyraDataSourceOptions>) {
    super(instanceSettings);
  }

  getDefaultQuery(_: CoreApp): Partial<EclyraQuery> {
    return DEFAULT_QUERY;
  }

  filterQuery(query: EclyraQuery): boolean {
    // Overview needs no extra input; other types are always runnable too.
    return !!query.queryType;
  }
}

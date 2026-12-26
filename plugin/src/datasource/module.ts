import { DataSourcePlugin } from '@grafana/data';
import { DataSource } from './datasource';
import { ConfigEditor } from './components/ConfigEditor';
import { QueryEditor } from './components/QueryEditor';
import { EclyraQuery, EclyraDataSourceOptions } from './types';

export const plugin = new DataSourcePlugin<DataSource, EclyraQuery, EclyraDataSourceOptions>(DataSource)
  .setConfigEditor(ConfigEditor)
  .setQueryEditor(QueryEditor);

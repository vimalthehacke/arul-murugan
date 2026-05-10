export interface BaseEntity {
  id?: number;
  created_at?: string;
  updated_at?: string;
  is_deleted?: number;
  deleted_at?: string | null;
}

export interface Cow extends BaseEntity {
  name: string;
  tag_number: string;
  breed?: string;
  age?: string;
  color?: string;
  village?: string;
  owner_name?: string;
  phone?: string;
  image_uri?: string;
}

export interface InseminationRecord extends BaseEntity {
  cow_id: number;
  date: string;
  semen_batch?: string;
  bull_id?: string;
  technician_name?: string;
  status: 'pending' | 'success' | 'failed';
  pregnancy_result?: 'pending' | 'positive' | 'negative';
  pregnancy_check_date?: string;
  expected_calving_date?: string;
  calf_image_uri?: string;
  notes?: string;
}

export interface Reminder extends BaseEntity {
  title: string;
  description?: string;
  remind_at: string;
  is_completed: number;
  type: 'PD_CHECK' | 'DRY_OFF' | 'CALVING' | 'CUSTOM';
  ref_id?: number;
}

export interface Setting {
  key: string;
  value: string;
}

export interface DeletedRecord {
  id?: number;
  table_name: string;
  original_id: number;
  data_json: string;
  deleted_at?: string;
}

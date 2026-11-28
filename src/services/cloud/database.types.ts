export interface ProfileRow { id:string; display_name:string|null; timezone:string; created_at:string; updated_at:string }
export interface CourseRow { id:string; user_id:string; name:string; description:string; color:string; category:string; status:string; icon:string; created_at:string; updated_at:string }
export interface MaterialRow { id:string; user_id:string; course_id:string|null; title:string; description:string; type:string; source_url:string|null; tags:string[]; created_at:string; updated_at:string }
export interface SubmaterialRow { id:string; user_id:string; course_id:string|null; material_id:string|null; title:string; description:string; content:string; completed:boolean; created_at:string; updated_at:string }
export interface AssignmentRow { id:string; user_id:string; course_id:string|null; material_id:string|null; submaterial_id:string|null; title:string; description:string; status:string; priority:string; due_at:string|null; timezone:string; tags:string[]; created_at:string; completed_at:string|null }
export interface NoteRow { id:string; user_id:string; course_id:string|null; title:string; content:string; tags:string[]; pinned:boolean; created_at:string; updated_at:string }
export interface StudySessionRow { id:string; user_id:string; course_id:string|null; submaterial_id:string|null; title:string; started_at:string; ended_at:string|null; duration_minutes:number; notes:string; objective:string }
export interface StudyGoalRow { id:string; user_id:string; course_id:string|null; title:string; description:string; goal_type:string; target_value:number; progress_value:number; start_date:string|null; target_date:string|null; status:string }
export interface StudyScheduleRow { id:string; user_id:string; course_id:string|null; title:string; weekday:number|null; specific_date:string|null; start_time:string; end_time:string|null; timezone:string; enabled:boolean; created_at:string }
export interface NotificationPreferenceRow { user_id:string; assignment_enabled:boolean; h3_enabled:boolean; h1_enabled:boolean; deadline_enabled:boolean; h3_time:string; h1_time:string; deadline_time:string; study_enabled:boolean; timezone:string; updated_at:string }
export interface PushSubscriptionRow { id:string; user_id:string; endpoint:string; p256dh:string; auth_key:string; user_agent:string|null; created_at:string; revoked_at:string|null }
export interface GoogleDriveConnectionRow { user_id:string; encrypted_refresh_token:string|null; root_folder_id:string|null; materials_folder_id:string|null; tasks_folder_id:string|null; google_email:string|null; connected_at:string|null; revoked_at:string|null; updated_at:string }
export interface AttachmentRow { id:string; user_id:string; course_id:string|null; material_id:string|null; submaterial_id:string|null; assignment_id:string|null; name:string; mime_type:string; size_bytes:number; drive_file_id:string|null; drive_web_url:string|null; local_reference_id:string|null; created_at:string; updated_at:string }
export interface NotificationDeliveryRow { id:string; user_id:string; notification_key:string; kind:string; entity_id:string|null; scheduled_at:string; status:string; sent_at:string|null; error:string|null; created_at:string }

export interface CloudTableRows {
  profiles:ProfileRow;
  courses:CourseRow;
  materials:MaterialRow;
  submaterials:SubmaterialRow;
  assignments:AssignmentRow;
  notes:NoteRow;
  study_sessions:StudySessionRow;
  study_goals:StudyGoalRow;
  study_schedules:StudyScheduleRow;
  notification_preferences:NotificationPreferenceRow;
  push_subscriptions:PushSubscriptionRow;
  google_drive_connections:GoogleDriveConnectionRow;
  attachments:AttachmentRow;
  notification_deliveries:NotificationDeliveryRow;
}
export type CloudTableName=keyof CloudTableRows;
export type AuthUser={id:string;email?:string};
export type AuthSession={access_token:string;refresh_token:string;user:AuthUser};
export interface ApiError { message:string; status:number }
export type ApiResult<T>={data:T;error:null}|{data:null;error:ApiError};

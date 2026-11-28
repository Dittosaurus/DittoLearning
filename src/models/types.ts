export type CourseStatus = 'active' | 'paused' | 'completed' | 'archived';
export interface AttachmentMeta { id:string; name:string; type:string; size:number; createdAt:string }
export interface Course { id:string; name:string; description:string; color:string; category:string; status:CourseStatus; icon:string; createdAt:string; updatedAt:string }
export interface Module { id:string; courseId:string; title:string; description:string; order:number; completed:boolean; attachmentIds:string[]; createdAt:string; updatedAt:string }
export interface Topic { id:string; moduleId:string; courseId:string; title:string; description:string; content:string; completed:boolean; attachmentIds:string[]; createdAt:string; updatedAt:string }
export interface Material { id:string; title:string; description:string; type:'text'|'link'|'pdf'|'image'|'video'|'document'; url:string; courseId:string; moduleId?:string; topicId?:string; tags:string[]; attachmentIds:string[]; createdAt:string; updatedAt:string }
export interface Task { id:string; title:string; description:string; status:'not-started'|'in-progress'|'completed'; priority:'low'|'medium'|'high'; dueDate?:string; dueTime?:string; dueAt?:string; timezone?:string; courseId?:string; moduleId?:string; topicId?:string; tags:string[]; createdAt:string; completedAt?:string }
export interface StudySchedule { id:string; title:string; courseId?:string; day:string; time:string; enabled:boolean }
export interface StudySession { id:string; title:string; courseId?:string; topicId?:string; startedAt:string; endedAt?:string; durationMinutes:number; notes:string; objective:string }
export interface Note { id:string; title:string; content:string; tags:string[]; courseId?:string; moduleId?:string; topicId?:string; pinned:boolean; createdAt:string; updatedAt:string }
export interface Goal { id:string; title:string; description:string; type:'course'|'modules'|'hours'|'topics'|'consistency'|'status'|'custom'; target:number; progress:number; startDate:string; targetDate:string; status:'active'|'paused'|'completed'; courseId?:string }
export interface AppData { courses:Course[]; modules:Module[]; topics:Topic[]; materials:Material[]; tasks:Task[]; schedules:StudySchedule[]; sessions:StudySession[]; notes:Note[]; goals:Goal[] }

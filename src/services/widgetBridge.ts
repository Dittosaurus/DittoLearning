export type WidgetTask={id:string,title:string,course:string,dueAt:string,overdue:boolean};
interface AndroidWidgetBridge{postMessage(message:string):void}
declare global{interface Window{AndroidWidget?:AndroidWidgetBridge}}
export function updateAndroidWidget(tasks:WidgetTask[]){const payload=JSON.stringify({type:'updateWidget',tasks:tasks.slice(0,5)});window.AndroidWidget?.postMessage(payload);try{localStorage.setItem('ditto.widget.cache',payload)}catch{}}
export function clearAndroidWidget(){window.AndroidWidget?.postMessage(JSON.stringify({type:'clearWidget'}));localStorage.removeItem('ditto.widget.cache')}

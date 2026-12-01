import {app} from '@azure/functions';

app.http('health',{
 route:'health',methods:['GET'],authLevel:'anonymous',
 handler:async()=>({jsonBody:{ok:true,version:'5.0.0',service:'research-source-validator'}})
});

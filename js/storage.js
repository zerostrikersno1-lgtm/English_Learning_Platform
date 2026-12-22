(function(){
 const KEY='aquinasHub.v1';
 const blank=()=>({completedLessons:[],quizAttempts:[],examResults:[],incorrectAnswers:[],bookmarks:[],xp:0,streak:0,lastStudyDate:null,studySeconds:0,lastVisited:null,dailyXP:0,dailyDate:null,settings:{theme:'light',sinhala:false}});
 let state;
 try{state=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){state=null}
 if(!state||typeof state!=='object')state=blank();
 const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
 const today=()=>new Date().toISOString().slice(0,10);
 function award(xp){const d=today();if(state.dailyDate!==d){state.dailyDate=d;state.dailyXP=0}state.xp+=xp;state.dailyXP+=xp;save()}
 function complete(id){if(!state.completedLessons.includes(id)){state.completedLessons.push(id);award(10)}state.lastVisited=id;save()}
 function recordQuiz(result){state.quizAttempts.push({...result,date:new Date().toISOString()});if(result.wrongIds?.length)state.incorrectAnswers.push(...result.wrongIds.map(id=>({id,date:new Date().toISOString(),topic:result.topic})));award(Math.max(2,Math.round(result.score/10)));save()}
 function bookmark(id){const i=state.bookmarks.indexOf(id);if(i>=0)state.bookmarks.splice(i,1);else state.bookmarks.push(id);save()}
 function visit(id){state.lastVisited=id;save()}
 function studyTick(seconds){state.studySeconds+=seconds;save()}
 function updateStreak(){const d=today(),p=state.lastStudyDate;if(p!==d){if(p&&((new Date(d)-new Date(p))/86400000)===1)state.streak=(state.streak||0)+1;else if(!p||((new Date(d)-new Date(p))/86400000)>1)state.streak=1;state.lastStudyDate=d;save()}}
 function exportData(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='aquinas-learning-progress.json';a.click();URL.revokeObjectURL(a.href)}
 function importData(file){return file.text().then(raw=>{const x=JSON.parse(raw);if(!x||typeof x!=='object'||!Array.isArray(x.completedLessons)||!Array.isArray(x.quizAttempts)||!Array.isArray(x.bookmarks)||typeof x.xp!=='number'||x.xp<0)throw Error('This file is not a valid Aquinas progress backup.');state={...blank(),...x};save();return true})}
 function reset(){state=blank();save()}
 window.HubStore={get:()=>state,save,award,complete,recordQuiz,bookmark,visit,studyTick,updateStreak,exportData,importData,reset,today};
})();
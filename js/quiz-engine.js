window.HubQuiz={
 start(questions,opts={}){const count=Math.min(opts.count||10,questions.length);const pool=[...questions].sort(()=>Math.random()-.5).slice(0,count);return {questions:pool,index:0,answers:{},started:Date.now(),seconds:opts.seconds||0,topic:opts.topic||'Mixed practice'}},
 answer(session,index,value){session.answers[index]=value},
 grade(session){let correct=0,wrongIds=[];const details=session.questions.map((q,i)=>{const chosen=session.answers[i];const ok=chosen===q.answer;if(ok)correct++;else wrongIds.push(q.id);return {question:q,chosen,correct:ok}});return {score:Math.round(correct/session.questions.length*100),correct,total:session.questions.length,details,wrongIds,topic:session.topic,elapsedSeconds:Math.round((Date.now()-session.started)/1000)}}
};
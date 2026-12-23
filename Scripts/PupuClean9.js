const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);
 if(url.includes('advertisement')||url.includes('hot_keywords')||url.includes('member_card')||url.includes('recommendation')){j.data=Array.isArray(j.data)?[]:{};}
 body=JSON.stringify(j);
}catch(e){}
$done({body});

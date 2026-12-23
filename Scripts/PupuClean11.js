const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);
 if(url.includes('advertisement/v1')&&Array.isArray(j.data)){j.data=j.data.filter(r=>r.region_code===2400);}
 else if(url.includes('hot_keywords')||url.includes('member_card')||url.includes('recommendation')){j.data=Array.isArray(j.data)?[]:{};}
 body=JSON.stringify(j);
}catch(e){}
$done({body});

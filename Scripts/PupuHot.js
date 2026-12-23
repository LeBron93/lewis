const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);if(url.includes('hot_keywords'))j.data=[];body=JSON.stringify(j);}catch(e){}
$done({body});

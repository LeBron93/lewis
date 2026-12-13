// 哈啰 token 自动获取：打开哈啰 App/小程序触发 api.hellobike.com 请求时，
// 读取请求头 token，存入持久化存储，变化时通知（长按通知可复制 token）。
const KEY = 'hellobike_token';
try {
  const headers = $request.headers || {};
  let token = '';
  for (const k in headers) {
    if (k.toLowerCase() === 'token') { token = headers[k]; break; }
  }
  if (token) {
    const old = $persistentStore.read(KEY);
    if (old !== token) {
      $persistentStore.write(token, KEY);
      $notification.post('哈啰 token 已获取', '长按本通知复制 token', token);
    }
  }
} catch (e) {
  console.log('hellobike-token error: ' + e);
}
$done({});

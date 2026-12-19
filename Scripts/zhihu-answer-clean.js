// 知乎回答页清理：相关搜索 + 信息流广告卡（2026-12-19 Berlin）
// 覆盖 answers/v2、articles/v2、next-bff/next-data/next-render、questions 回答列表
if (!$response.body) $done({});
const url = $request.url;
let obj;
try { obj = JSON.parse($response.body); } catch (e) { $done({}); }

const AD_TYPE = /(^|[_-])ad([_-]|$)|advert|promotion_card|commercial_card/i;
function isAdItem(i) {
  if (!i || typeof i !== "object") return false;
  if (i.adjson) return true;
  const types = [i.type, i.business_type, i.resource_type, i.origin_data?.type, i.origin_data?.resource_type, i.data?.type];
  if (types.some((t) => typeof t === "string" && AD_TYPE.test(t))) return true;
  if (typeof i.data?.answer_type === "string" && i.data.answer_type.includes("PAID")) return true;
  if (typeof i.target?.answer_type === "string" && i.target.answer_type.includes("paid")) return true;
  const foot = i.common_card?.footline?.elements?.[0]?.text?.panel_text;
  if (typeof foot === "string" && foot.includes("广告")) return true;
  return false;
}
function walk(node, depth) {
  if (!node || typeof node !== "object" || depth > 12) return node;
  if (Array.isArray(node)) {
    return node.filter((i) => !isAdItem(i)).map((i) => walk(i, depth + 1));
  }
  for (const k of Object.keys(node)) {
    if (k === "related_queries" || k === "related_search" || k === "related_searches" || k === "ad_info" || k === "query_info") {
      delete node[k];
    } else {
      node[k] = walk(node[k], depth + 1);
    }
  }
  return node;
}

if (url.includes("/answers/v2/") || url.includes("/articles/v2/")) {
  if (obj?.third_business?.related_queries) delete obj.third_business.related_queries;
  obj = walk(obj, 0);
} else if (url.includes("/next-bff") || url.includes("/next-data") || url.includes("/next-render")) {
  obj = walk(obj, 0);
} else if (url.includes("/questions/")) {
  obj = walk(obj, 0);
}
$done({ body: JSON.stringify(obj) });

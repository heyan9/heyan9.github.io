// 接口请求转给 fatfish Worker，其它照常返回网页文件
const API = /^\/(chat\/completions|asr|tts|config|diag|search|auth\/|img\/|mem\/)/;
export default {
  fetch(req, env) {
    return API.test(new URL(req.url).pathname) && env.API ? env.API.fetch(req) : env.ASSETS.fetch(req);
  },
};

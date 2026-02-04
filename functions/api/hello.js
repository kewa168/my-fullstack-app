// Pages Functions 标准写法，处理 GET 请求
export async function onRequestGet(context) {
    return new Response(JSON.stringify({
        message: "Hello from Pages Functions!",
        time: new Date().toISOString(),
        env: context.env.ENVIRONMENT || "production"
    }), {
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        }
    });
}
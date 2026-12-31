import path from "node:path";
import P2 from "/ctx/idx.html"
import P4 from "/ctx/404.html"

async function find(url){
    try {
        const res = await fetch(url, {signal: AbortSignal.timeout(5000)})
        await res.body?.cancel;
        return res.ok;
    } catch (err) {
        console.log(err);
        return false;
    }
}

export default {
    async fetch(request, env) {
        const {pathname, search} = new URL(request.url)
        const slug = pathname.replace(/^\/+/, "");
        const url = `${env.target.replace(/\/+$/, "")}/${slug}${search}`
        
        if (slug && (await find(url)))
            return Response.redirect(url, 302);

        if (!slug) 
            return new Response(P2, {
                status: 200,
                headers: {
                    "Content-Type": "text/html; charset=utf-8"
                }
            })
        return new Response(P4, {
            status: 404,
            headers: {
                "Content-Type": "text/html; charset=utf-8"
            }
        })
    }
}
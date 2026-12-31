import path from "node:path";
import P2 from "/ctx/idx.html"
import P3 from "/ctx/prot.html"
import P4 from "/ctx/404.html"
import P5 from "/ctx/reject.html"

async function find(url){
    try {
        const res = await fetch(url, {signal: AbortSignal.timeout(5000)})
        await res.body?.cancel();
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
        
        if (request.method === "POST"){
            const {token} = await request.json();
            const verify = await fetch("https://cloudflare.com", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({secret: env.TURNSTILE_SECRET, response: token})
            })

            const {success} = await verify.json()
            if (!success)
                return new Response(P5, {
                    status: 403
                })
            
            return Response.json({url});
        }
        
        if (slug && (await find(url))){
            return new Response(P3, {
                headers: {"Content-Type": "text/html; charset=utf-8"}
            })
        }

        if (!slug) {
            return new Response(P2, {
                status: 200,
                headers: {"Content-Type": "text/html; charset=utf-8"}
            })
        }

        return new Response(P4, {
            status: 404,
            headers: {"Content-Type": "text/html; charset=utf-8"}
        })
    }
}
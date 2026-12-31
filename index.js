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
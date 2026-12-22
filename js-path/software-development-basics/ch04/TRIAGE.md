# Triage: "the website is down"

Ticket JS-1.4, Northgale Air. Server used: `flight-status.js` on port 3000.

## The idea in one minute

Triage means finding **where** a problem is before trying to fix it.

Ask one question first: **did I get a status code?**

- **No code:** no server answered. Check the server is running, and the address and port.
- **Starts with 2:** it worked.
- **Starts with 4:** the server answered, but not with what was asked for. Check the address first.
- **Starts with 5:** the server answered, but its own code failed. Check the server's logs first.

## Symptom 1: it works (200)

- **How to cause it:** `curl -i http://localhost:3000/flights/NG204`
- **What the agent sees:** the flight information
- **Status:** `HTTP/1.1 200 OK`
- **curl exit code:** 0
- **Points to:** nobody, this is the healthy case
- **First place to look:** the body. Is the flight information correct? A 200 only says the request worked.

## Symptom 2: page not found (404)

- **How to cause it:** `curl -i http://localhost:3000/flights/NG999`
- **What the agent sees:** "Not found"
- **Status:** `HTTP/1.1 404 Not Found`
- **curl exit code:** 0
- **Points to:** the address. The agent may have mistyped it, or our site may have published a broken link.
- **First place to look:** the exact address they used, compared with the paths the server knows

## Symptom 3: an error message (500)

- **How to cause it:** `curl -i http://localhost:3000/broken`
- **What the agent sees:** "Something went wrong on the server"
- **Status:** `HTTP/1.1 500 Internal Server Error`
- **curl exit code:** 0
- **Points to:** our side. The request arrived, then our code failed.
- **First place to look:** the server's logs, at the time it happened

## Symptom 4: it won't load at all (no status code)

- **How to cause it:** stop the server with Ctrl+C, then run `curl -i http://localhost:3000/flights/NG204`
- **What the agent sees:** "This site can't be reached"
- **Error:** `curl: (7) Failed to connect to localhost port 3000`
- **curl exit code:** 7
- **Points to:** the server isn't running, or the address or port is wrong
- **First place to look:** is the server running, and on which port?

## Bonus: the port is taken (EADDRINUSE)

- **How to cause it:** start the server in one terminal, then start it again in a second one
- **Error, in the second terminal:** `Error: listen EADDRINUSE: address already in use`
- **What the agent sees:** nothing wrong. The first server is still answering.
- **Why it can fool me:** if I changed the code, the new version never started. The old one keeps answering, so my fix looks like it didn't work.
- **Fix:** stop the first server with Ctrl+C, then start it again

## Reply to Lena

Hi Lena,

These look like separate problems, because your agents are seeing different errors:

- "Not found": the web address may be wrong, or one of our links is broken.
- Error message: our server answered, but something failed on our side.
- Won't load: nothing answered, so our server may not be running.

I'm starting with "won't load". For each agent, please send me the exact web address, the time it happened, and a screenshot if possible.

I'll update you by 7:15, even if it isn't fixed yet.

Edwin

## What I want to remember

- A status code means a server answered, even when the news is bad.
- curl's exit code only says whether the trip worked. A broken page (500) still exits with 0.
- Say "points to", not "is". A symptom is a clue, not proof.

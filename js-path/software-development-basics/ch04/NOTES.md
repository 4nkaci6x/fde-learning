# Chapter 4: How the web works

Ticket JS-1.4 at Northgale Air, "The booking page is down". Finished Dec 22, 2026.

## What happened

Northgale's agents said the website was down. I took four of their addresses apart, built a small server that answers in three different ways, and learned to tell the failures apart before trying to fix anything.

- `URLS.md`: four addresses split into parts, with what each one asks for
- `flight-status.js`: a server that answers 200, 404 and 500
- `CURL-LOG.md`: the real answers from curl
- `TRIAGE.md`: each symptom, where it points, and my reply to Lena

## Key ideas

- **One request, one response.** The client asks and the server answers.
- **A server checks its rules from top to bottom** and stops at the first match. The last `else` catches everything else.
- **A response has three parts:** status code, headers and body.

```javascript
response.writeHead(200, { 'Content-Type': 'application/json' });
response.end(JSON.stringify(flight));
```

- **The body must be text,** so an object goes through `JSON.stringify` first.
- **Triage starts with one question: did I get a status code?** If yes, a server answered. If no, nothing answered.

| Status | Like calling a restaurant |
| --- | --- |
| 200 | They take my order |
| 404 | "We don't have that dish" |
| 500 | "Our kitchen is on fire" |
| No code | Nobody picks up |

## What went wrong and how I handled it

| What went wrong | What I learned |
| --- | --- |
| I wrote that `localhost` is the company's computer | It means the computer making the request, so a localhost link works for me and fails for Lena |
| My 500 message said the server was offline | It had answered, so it wasn't offline. An error message must be true |
| `ontime: true` could only say yes or no | A `status` text can also say delayed or cancelled |
| My curl log still showed the old answer after I changed the code | When the code changes, run every check it touches again |
| I got lost on the triage build | Claude wrote the first draft of TRIAGE.md. I studied it, then worked on the reply to Lena |

## Commands

```bash
node flight-status.js                              # start the server
curl -i http://localhost:3000/flights/NG204        # see status, headers and body
echo $?                                            # curl's exit code: 0 = answered, 7 = can't connect
```

Restart the server after every change. It keeps running the old code until then.

## The FDE angle

A message to a customer in trouble has four parts: what we know, what I'm doing, what I need from you, and when you'll hear from me. Say "may be" until it's proven, and never blame their people.

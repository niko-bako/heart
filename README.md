# heart

Simple push-based **heartbeat** service.

This repository is **not** published as an installable package. Treat it as a single-file **snippet**.

## How to use it in your project

1. **Copy the core module**  
   Copy [`src/Heartbeat.ts`](src/Heartbeat.ts) into your codebase (keep the filename or adjust imports).

   An `AbstractHeartbeat` class has been provided for convenience but feel free to customize it or make your own.

2. **Copy the heartbeats you want**  
   Under [`examples/heartbeats/`](examples/heartbeats/) you will find concrete implementations.

3. **Create your hearts**  
   [`examples/hearts/`](examples/hearts/) shows how to create hearts and register heartbeats for them.

## Developing this repo

If you clone this repository to run or extend the examples:

```bash
bun install
```

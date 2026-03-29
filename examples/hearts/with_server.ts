import {
  type AbstractHeartbeatOptions,
  type Heartbeat,
  type Logger,
  type OnFailureHandler,
} from "../../src/Heartbeat";

import { OkHeartbeat } from "../heartbeats/OkHeartbeat";
import { TimeoutHeartbeat } from "../heartbeats/TimeoutHeartbeat";

function create_logger(heartbeat_id: string): Logger {
  return {
    info(message: string) {
      console.info(`[${heartbeat_id}]: ${message}`);
    },
    error(message: string) {
      console.error(`[${heartbeat_id}]: ${message}`);
    },
  };
}

function create_on_failure(heartbeat_id: string): OnFailureHandler {
  return (message: string) => {
    console.error(`[${heartbeat_id}]: ${message}`);
  };
}

function create_heartbeat_options(
  heartbeat_id: string
): AbstractHeartbeatOptions {
  return {
    logger: create_logger(heartbeat_id),
    on_failure: create_on_failure(heartbeat_id),
  };
}

const heartbeat_map = new Map<string, Heartbeat>();

heartbeat_map.set(
  "timer_5s",
  new TimeoutHeartbeat(5000, create_heartbeat_options("timer_5s"))
);
heartbeat_map.set(
  "timer_1m",
  new TimeoutHeartbeat(1000 * 60, create_heartbeat_options("timer_1m"))
);
heartbeat_map.set("ok", new OkHeartbeat(create_heartbeat_options("ok")));

const server = Bun.serve({
  async fetch(req: Request): Promise<Response> {
    const method = req.method;
    if (method !== "POST") {
      return new Response(
        `Method "${method}" not allowed. Send a POST request to "/heartbeats/:your_heartbeat_id" with your heartbeat payload.`,
        { status: 405 }
      );
    }

    const content_type = req.headers.get("content-type");
    if (content_type !== "text/plain") {
      return new Response(
        `Content type "${content_type}" is not supported. Send a payload with content type: "text/plain".`,
        { status: 400 }
      );
    }

    const url = new URL(req.url);
    const path = url.pathname.split("/");

    if (path[1] === "heartbeats") {
      const heartbeat_id = path[2];

      if (!heartbeat_id) {
        return new Response(
          `Missing heartbeat ID. Send a POST request to "/heartbeats/:your_heartbeat_id" with your heartbeat payload.`,
          { status: 400 }
        );
      }

      const heartbeat = heartbeat_map.get(heartbeat_id);

      if (!heartbeat) {
        return new Response(`Heartbeat "${heartbeat_id}" not found.`, {
          status: 404,
        });
      }

      const payload = await req.text();
      heartbeat.beat(payload);

      return new Response(null, { status: 204 });
    }

    return new Response(`Invalid path: "${url.pathname}".`, { status: 400 });
  },
});

heartbeat_map.forEach((heartbeat) => {
  heartbeat.start();
});

console.log(`Heart is running on ${server.url}`);

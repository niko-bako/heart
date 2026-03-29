import {
  type AbstractHeartbeatOptions,
  type Logger,
  type Heartbeat,
  type OnFailureHandler,
} from "../../src/Heartbeat";

import { OkHeartbeat } from "../heartbeats/OkHeartbeat";
import { TimeoutHeartbeat } from "../heartbeats/TimeoutHeartbeat";

export class BasicHeartbeat {
  private readonly heartbeat_map = new Map<string, Heartbeat>();

  constructor() {
    this.heartbeat_map.set(
      "timer_5s",
      new TimeoutHeartbeat(5000, this.create_heartbeat_options("timer_5s"))
    );
    this.heartbeat_map.set(
      "timer_1m",
      new TimeoutHeartbeat(1000 * 60, this.create_heartbeat_options("timer_1m"))
    );
    this.heartbeat_map.set(
      "ok",
      new OkHeartbeat(this.create_heartbeat_options("ok"))
    );

    this.heartbeat_map.forEach((heartbeat) => {
      heartbeat.start();
    });
  }

  public beat(heartbeat_id: string, payload: string): void {
    const heartbeat = this.heartbeat_map.get(heartbeat_id);

    if (!heartbeat) {
      throw new Error(`Heartbeat "${heartbeat_id}" not found.`);
    }

    heartbeat.beat(payload);
  }

  private create_logger(heartbeat_id: string): Logger {
    return {
      info(message: string) {
        console.info(`[${heartbeat_id}]: ${message}`);
      },
      error(message: string) {
        console.error(`[${heartbeat_id}]: ${message}`);
      },
    };
  }

  private create_on_failure(heartbeat_id: string): OnFailureHandler {
    return (message: string) => {
      console.error(`[${heartbeat_id}]: ${message}`);
    };
  }

  private create_heartbeat_options(
    heartbeat_id: string
  ): AbstractHeartbeatOptions {
    return {
      logger: this.create_logger(heartbeat_id),
      on_failure: this.create_on_failure(heartbeat_id),
    };
  }
}

import {
  AbstractHeartbeat,
  type AbstractHeartbeatOptions,
} from "../../src/Heartbeat";

export class OkHeartbeat extends AbstractHeartbeat {
  constructor(options: AbstractHeartbeatOptions) {
    super(options);
  }

  override start(): void {
    this.logger.info(`OK heartbeat started`);
  }

  override stop(): void {
    this.logger.info("Heartbeat stopped");
  }

  override beat(payload: string): void {
    if (payload !== "OK") {
      this.on_failure(`Received non-OK payload: ${payload}`);
    }
  }
}

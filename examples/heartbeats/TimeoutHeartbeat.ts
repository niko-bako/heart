import {
  AbstractHeartbeat,
  type AbstractHeartbeatOptions,
} from "../../src/Heartbeat";

export class TimeoutHeartbeat extends AbstractHeartbeat {
  readonly timeout: number;

  #timer: ReturnType<typeof setTimeout> | null = null;

  constructor(timeout: number, options: AbstractHeartbeatOptions) {
    super(options);

    this.timeout = timeout;
  }

  override start(): void {
    this.beat();

    this.logger.info(`${this.timeout / 1000}s heartbeat started`);
  }

  override stop(): void {
    if (this.#timer) {
      clearTimeout(this.#timer);
    }

    this.#timer = null;

    this.logger.info("Heartbeat stopped");
  }

  override beat(): void {
    if (this.#timer) {
      clearTimeout(this.#timer);
    }

    this.#timer = setTimeout(() => {
      this.on_failure(`No beat received in the last ${this.timeout / 1000}s`);
    }, this.timeout);
  }
}

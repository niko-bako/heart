export interface Heartbeat {
  start(): void;
  stop(): void;

  beat(payload: string): void;
}

export interface Logger {
  info(message: string): void;
  error(message: string): void;
}

export type OnFailureHandler = (message: string) => void;

export type AbstractHeartbeatOptions = {
  logger?: Logger;
  on_failure?: OnFailureHandler;
};

export abstract class AbstractHeartbeat implements Heartbeat {
  readonly logger: Logger;
  readonly on_failure: OnFailureHandler;

  constructor(options: AbstractHeartbeatOptions) {
    this.logger = options.logger ?? console;
    this.on_failure = options.on_failure ?? (() => {});
  }

  abstract start(): void;

  abstract stop(): void;

  abstract beat(payload: string): void;
}

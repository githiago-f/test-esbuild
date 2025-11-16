class Logger {
  info(msg: string) {
    console.log(msg);
  }

  debug(msg: string) {
    if (process.env.NODE_ENV !== "development") return;

    console.log("[DEBUG] ", msg);
  }
}

class MyController {
  private logger: Logger;
  constructor(logger: Logger) {
    this.logger = logger;
  }

  mmm() {
    // should be dropped
    const myVar = 1;
  }

  handle() {
    this.logger.debug("Minha mensagem que n será logada");
    this.logger.info("Minha mensagem que será logada");
  }
}

const controller = new MyController(new Logger());

controller.handle();

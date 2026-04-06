import { expect, test } from "vite-plus/test";
import { setupCounter } from "./counter.ts";

test("setupCounter initializes and increments count", () => {
  const clickHandlers: Array<() => void> = [];
  const element = {
    innerHTML: "",
    addEventListener(event: string, handler: EventListenerOrEventListenerObject) {
      if (event !== "click") return;
      if (typeof handler === "function") {
        clickHandlers.push(() => {
          handler(new Event("click"));
        });
      } else {
        clickHandlers.push(() => {
          handler.handleEvent(new Event("click"));
        });
      }
    },
  } as unknown as HTMLButtonElement;

  setupCounter(element);
  expect(element.innerHTML).toBe("Count is 0");

  clickHandlers[0]!();
  expect(element.innerHTML).toBe("Count is 1");
});

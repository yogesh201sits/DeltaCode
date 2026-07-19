import { browserExecutor } from "./browser-executor";
import { browserManager } from "./browser-manager";

const results = await browserExecutor.execute([
  {
    type: "goto",
    url: "https://example.com",
  },
  {
    type: "extractText",
    selector: "h1",
  },
]);

console.log(results);

await browserManager.close();
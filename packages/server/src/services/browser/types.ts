export type BrowserAction =
  | {
      type: "goto";
      url: string;
    }
  | {
      type: "click";
      selector: string;
    }
  | {
      type: "type";
      selector: string;
      text: string;
    }
  | {
      type: "press";
      key: string;
    }
  | {
      type: "wait";
      ms: number;
    }
  | {
      type: "extractText";
      selector: string;
    }
  | {
      type: "hover";
      selector: string;
    }
  | {
      type: "scroll";
      selector: string;
    }
  | {
      type: "waitForSelector";
      selector: string;
      timeout?: number;
    }
  | {
      type: "screenshot";
      fullPage?: boolean;
    }
  | {
    type: "evaluate";
    expression: string;
    }


export interface BrowserActionResult {
  action: BrowserAction["type"];
  success: boolean;
  data?: unknown;
  error?: string;
}
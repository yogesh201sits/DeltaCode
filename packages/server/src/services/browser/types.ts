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
      type: "screenshot";
      path?: string;
    };
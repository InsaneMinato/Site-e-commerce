import { App } from "./app.js";

App.init();
await App.start().catch(console.error);

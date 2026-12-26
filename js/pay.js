import { call } from "./api.js";
export const canPay = () => true;
export const payQuote = (q) => call(`/api/practice/pay/${q.id}`, { method: "POST" });

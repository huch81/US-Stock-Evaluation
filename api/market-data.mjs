import { createHostedHandler } from "../server/hosted.mjs";
import { invokeGemini } from "../server/gemini.mjs";
import { VALIDATE } from "../server/validation.mjs";
export default {fetch:createHostedHandler({env:process.env,invoke:invokeGemini,validate:VALIDATE,byteLimit:2048})};

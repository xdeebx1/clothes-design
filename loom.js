import { c as s } from "./c/image-codec.js";
import "./c/cjs-interop.js";
onmessage = async ({ data: { id: e, S: t } }) => {
  try {
    let a = await createImageBitmap(s(e, t), { imageOrientation: "flipY" });
    postMessage({ id: e, S: t, b: a }, [a]);
  } catch (a) {
    postMessage({ id: e, S: t, e: String(a) });
  }
};

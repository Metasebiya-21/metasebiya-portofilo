// Browser-only: strips anything executable from model-generated HTML before it is rendered or exported.
const BLOCKED_TAGS = "script,style,iframe,frame,object,embed,link,meta,base,form,input,button,textarea,select,svg,math,template,noscript";
const URL_ATTRS = new Set(["href", "src", "xlink:href", "action", "formaction", "srcset", "poster", "background"]);

export function sanitizeHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.body.querySelectorAll(BLOCKED_TAGS).forEach((el) => el.remove());

  for (const el of Array.from(doc.body.querySelectorAll("*"))) {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value.replace(/[\s\u0000-\u001f]/g, "").toLowerCase();
      const unsafeUrl = URL_ATTRS.has(name) && !/^(https?:|mailto:|tel:|#|\/(?!\/))/.test(value);
      const unsafeStyle = name === "style" && /url\(|expression\(|@import/.test(value);
      if (name.startsWith("on") || unsafeUrl || unsafeStyle) el.removeAttribute(attr.name);
    }
  }
  return doc.body.innerHTML;
}

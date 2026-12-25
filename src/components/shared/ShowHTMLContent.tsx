import sanitizeHtml from "sanitize-html";

interface ShowHTMLContentTypes {
  content: string;
}

const parseIfJson = (str: string): string => {
  // Contentin JSON string olub olmadigini yoxlayir
  try {
    const parsed: unknown = JSON.parse(str);
    return typeof parsed === "string" ? parsed : str;
  } catch {
    return str;
  }
};

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [...sanitizeHtml.defaults.allowedTags, "img"],
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    "*": ["class", "style"],
  },
  // Səhifənin öz H1-i var, məzmundan gələn ikinci H1 olmamalıdır
  transformTags: { h1: "h2" },
};

const ShowHTMLContent = ({ content }: ShowHTMLContentTypes) => {
  if (!content) return null;
  const html = sanitizeHtml(parseIfJson(content), OPTIONS);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default ShowHTMLContent;

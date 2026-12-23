import {
  validateCommentContent,
  validateDescription,
  validateFilterQuery,
  validateTaskContent,
} from "../validation/index.js";

describe("text is kept as written", () => {
  const texts = [
    "https://shop.example/a?utm_content=mail&month=12",
    "LinkedIn profile: new photo",
    "buy milk; update the list",
    "it's 'this' or \"that\" & more",
    "Try the <form> tag",
  ];

  it.each(texts)("%s", (text) => {
    // More than once: the old check gave a different answer every other call
    for (let i = 0; i < 3; i++) {
      expect(validateTaskContent(text)).toBe(text);
      expect(validateDescription(text)).toBe(text);
      expect(validateCommentContent(text)).toBe(text);
      expect(validateFilterQuery(text)).toBe(text);
    }
  });

  it("still trims and removes control characters", () => {
    expect(validateTaskContent("  a\x00b\x1F ")).toBe("ab");
  });
});

import { assertEquals } from "@std/assert";
import { expand } from "./main.ts";

Deno.test("simple templates, all set", () => {
  const args = { param1: "hello", param2: "world" };
  const res = expand(`my-domain.de?param1={param1}&param2={param2}`, args);
  assertEquals(res, "my-domain.de?param1=hello&param2=world");
});

Deno.test("simple templates, all empty string value", () => {
  const args = { param1: "hello", param2: "" };
  const res = expand(`my-domain.de?param1={param1}&param2={param2}`, args);
  assertEquals(res, "my-domain.de?param1=hello&param2=");
});

Deno.test("simple templates, all undef param", () => {
  const args = { param1: "hello" };
  const res = expand(`my-domain.de?param1={param1}&param2={param2}`, args);
  assertEquals(res, "my-domain.de?param1=hello&param2=");
});

Deno.test("all params set", () => {
  const args = { param1: "hello", param2: "world" };
  const res = expand(`my-domain.de{?param1,param2}`, args);
  assertEquals(res, "my-domain.de?param1=hello&param2=world");
});

Deno.test("with empty param", () => {
  const args = { param1: "hello", param2: "" };
  const res = expand(`my-domain.de{?param1,param2}`, args);
  assertEquals(res, "my-domain.de?param1=hello&param2=");
});

Deno.test("with undef param", () => {
  const args = { param1: "hello" };
  const res = expand(`my-domain.de{?param1,param2}`, args);
  assertEquals(res, "my-domain.de?param1=hello");
});

Deno.test("missing query param", () => {
  const args = { param1: "hello" };
  const res = expand(`my-domain.de{?param1,param2}`, args);
  // the missing param results in no query param
  assertEquals(res, "my-domain.de?param1=hello");
});

Deno.test("no params", () => {
  const args = {};
  const res = expand(`my-domain.de{?param1,param2}`, args);
  // the prefix slash results in no ? suffix
  assertEquals(res, "my-domain.de");
});

Deno.test("additional params not in template", () => {
  const args = {
    param1: "hello",
    param2: "world",
    param3: "will_not_be_shown",
  };
  const res = expand(`my-domain.de{?param1,param2}`, args);
  // the prefix slash results in no ? suffix
  assertEquals(res, "my-domain.de?param1=hello&param2=world");
});

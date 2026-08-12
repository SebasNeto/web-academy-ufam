import "@testing-library/jest-dom";
import { createElement, type ComponentProps } from "react";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: ComponentProps<"img">) => createElement("img", props),
}));

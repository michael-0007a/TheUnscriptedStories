import { Fragment } from "react";

/** Preserve the original deliberate line breaks in editable copy. */
export function Text({ value }: { value: string }) {
  return value.split("\n").map((line, index) => (
    <Fragment key={index}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

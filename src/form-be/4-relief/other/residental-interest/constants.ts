import { FormBeContext } from "../../../context";

export function createResidentalInterestNotes(ctx: FormBeContext): string {
  return `To qualify an individual to claim this deduction, the following conditions must be fulfilled:
1. The residential property is the first residential property purchased by the individual to be occupied as his place of residence and limited to only one unit;
2. The Sale and Purchase Agreement for the purchase is executed on or after 1 January 2025 but not later than 31 December 2027; and
3. The individual shall not derive any income in respect of that residential property.

The amount of individual tax deduction on the allowable interest paid is for three (3) consecutive years of assessment beginning from the year in which the interest is first expended, and the individual is not allowed to choose the preferred year of assessment for claiming the deduction.

See examples in the [full explanatory notes](${ctx.fullNotesPage(31)}) under page 31.`;
}

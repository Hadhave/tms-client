import { Temporal } from "@js-temporal/polyfill";
export interface EnrollmentRecord {
readonly studentId: string;
readonly courseCode: string;
enrolledAt: Temporal.Instant;
}


export type EnrollmentStatus =
| {
status: "PENDING";
requestedAt: Temporal.Instant;
studentId: string;
courseId: string;
}
| { status: "APPROVED"; approvedBy: string; approvedAt: Temporal.Instant }
| { status: "ACTIVE"; startDate: Temporal.PlainDate; currentGrade?: number }
| { status: "COMPLETED"; finalGrade: number; completedAt: Temporal.Instant }
| { status: "DROPPED"; reason: string; droppedAt: Temporal.Instant };


//Step 2 Write the Exhaustive Handler
//Add this to the same file:
export function describeEnrollment(enrollment: EnrollmentStatus): string {
switch (enrollment.status) {
case "PENDING":
return `Awaiting approval since ${enrollment.requestedAt}`;
case "APPROVED":
return `Approved by ${enrollment.approvedBy}`;
case "ACTIVE":
return enrollment.currentGrade !== undefined
? `In progress grade so far: ${enrollment.currentGrade}`
: `In progress not yet graded`;
case "COMPLETED":
return `Finished with ${enrollment.finalGrade}`;
 case "DROPPED":
 return `Dropped: ${enrollment.reason}`;
default: {
const _check: never = enrollment;
throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
}
}
}
//Step 3 Test and Break It
const pending: EnrollmentStatus = {
status: "PENDING",
requestedAt: Temporal.Now.instant(),
studentId: "STU-001",
courseId: "CRS-101",
};
console.log(describeEnrollment(pending));
// Awaiting approval since 2026-05-08T...
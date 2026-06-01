import { Temporal } from "@js-temporal/polyfill";


export interface Course {
readonly id: string;
title: string;
capacity: number;
startDate?: Temporal.PlainDate;
}


export type CourseStatus =
| { status: "DRAFT"; createdBy: string; createdAt: Temporal.Instant }
| { status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string }
| {
status: "ACTIVE";
enrolledCount: number;
startDate: Temporal.PlainDate;
}
| {
status: "ARCHIVED";
archivedAt: Temporal.Instant;
finalEnrollmentCount: number;
}
| { status: "CANCELLED"; reason: string; cancelledAt: Temporal.Instant };




export function describeCourse(course: CourseStatus): string {
switch (course.status) {
case "ACTIVE":
return `Awaiting approval since ${course.enrolledCount}`;
case "DRAFT":
return `Draft created by ${course.createdBy}`;
case "ARCHIVED":
return `Archived on ${course.archivedAt} with ${course.finalEnrollmentCount} enrollments`;
case "CANCELLED":
return `Cancelled on ${course.cancelledAt} with reason: ${course.reason}`;
case "PUBLISHED":
return `Published on ${course.publishedAt} with syllabus: ${course.syllabus}`;
default: {
const _check: never = course;
throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
}
}
}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeCourse = describeCourse;
function describeCourse(course) {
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
            const _check = course;
            throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
        }
    }
}

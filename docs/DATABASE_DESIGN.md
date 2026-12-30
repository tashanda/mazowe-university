# Database Design

Current · Inquiry and Application have CUID primary keys, timestamps and status defaults NEW and SUBMITTED. Application requires identity, contact, birth date, programme, level, intake, school, qualification, year, results and confirmation. Activities, scores and statement are optional. Treat all as restricted. The enums allow 16 programme strings in validation, two levels and August 2027. They do not establish accreditation.

Proposed · Each table has an id PK. Applicant.authId and Staff.authId are unique verified identities. Offering(program,level,intake) is unique. Application(applicantId FK, offeringId FK, retryKey unique, version) joins applicants to offerings many-to-many. Confirm whether one application per pair is mandatory before adding that constraint. Separate Draft(ownerId FK, payload, version) permits incomplete answers. Keep a submitted snapshot for historical accuracy.

Document(applicationId FK, objectKey unique, scanState), Event(applicationId FK, staffId FK nullable, fromStatus, toStatus, at), Decision(applicationId unique FK, staffId FK, outcome, at), Outbox(decisionId FK, deliveryKey unique, attempts). Use a separate event reference for receipts. Future Enrolment(applicationId unique FK) is optional one-to-one. Restrict parent deletes until retention review. Normalize offerings so closing one intake cannot alter historical results.

Index status, createdAt and id together for queues and applicantId for owner reads. Add nullable keys first, backfill confirmed matches only, validate counts, then enforce constraints. Preserve unmatched legacy records for staff reconciliation. Rehearse on a restored copy and keep old columns through rollback.

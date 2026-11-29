# Security checklist

These are open tasks for moving beyond the current prototype; checking an item requires implementation and verification.

## Authentication and authorization

- [ ] Replace the demo login and locally generated token with a verified authentication system and secure session management.
- [ ] Enforce access and role checks on the server for every protected operation; do not rely on client-side guards alone.
- [ ] Add session expiration, logout and revocation, and protections against common authentication attacks.

## Data ownership

- [ ] Define what student data is collected, why, who owns or controls it, how long it is retained, and how users can export or delete it.
- [ ] Associate each user's goals, practice history, and future uploads with their account; test that another user cannot access or modify them.
- [ ] Address shared-device use, especially the prototype's shared study-goal storage, and define appropriate safeguards for minors.

## API keys and secrets

- [ ] Keep API keys and other secrets on the server in environment-specific secret storage; never embed them in browser code or commit them to the repository.
- [ ] Restrict secret permissions, rotate exposed keys, and scan code and deployment artifacts for leaked secrets.

## Protected uploads

- [ ] Before enabling uploads, enforce server-side authentication, ownership, allowed file types and size limits; validate file contents and scan files where appropriate.
- [ ] Store uploads privately, authorize each access, use safe filenames, and define deletion and retention rules for files and generated content.
- [ ] Protect processing services from unsafe files and excessive requests, and avoid exposing uploaded content in logs.

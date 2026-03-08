# Webinar Registrants to Google Calendar

Google Apps Script automation that adds webinar registrants from Google Sheets as guests to an existing Google Calendar event.

## Overview

This project was built to simplify webinar operations by automatically adding registrants to a Google Calendar event.

Instead of manually inviting each participant, the script reads email addresses from a Google Sheet and adds them as guests to a predefined webinar event in Google Calendar.

This helps centralize webinar attendance management and reduces manual follow-up work.

## Features

- Reads registrant email addresses from Google Sheets
- Adds new registrants as guests to an existing Google Calendar event
- Checks existing guests before adding new emails
- Avoids duplicate guest additions
- Logs added emails and errors for easier monitoring

## How It Works

The script uses Google Sheets as the source of registrant data and Google Calendar as the destination.

### Current workflow

1. Registrant emails are stored in a Google Sheet
2. The script reads email addresses from column **B**
3. It retrieves an existing Google Calendar event using its event ID
4. It checks the current guest list for that event
5. It adds only the email addresses that are not already present

## Script Functions

### `triggerAddEmailToEvent()`
Reads the last row of the active sheet and retrieves the email in column B.

This function is intended to detect a newly added registrant and pass the email to the guest-adding logic.

### `testPersonne()`
Reads all emails from column B in the active sheet and compares them with the current guest list of the target calendar event.

If an email is not already in the guest list, it is added to the event.

### `addEmailToEvent(email, event)`
Adds a given email address as a guest to the selected Google Calendar event.

## Sheet Structure

The script currently expects registrant emails in:

| Column | Content |
|---|---|
| B | Registrant email address |

Example:

| A | B |
|---|---|
| Name | Email |
| Jane Doe | jane@example.com |
| John Smith | john@example.com |

## Calendar Event Configuration

The script currently uses a hardcoded Google Calendar event ID:

```javascript
var eventId = '54rqucp8l6lghaffkn32k237s2@google.com';

//
// Audit history for the software provider page in version 12 — what happened
// to one client's credentials, who or what did it, when, and whether it worked.
//
// There is no backend. The fixed example clients (data/client-credentials-v10.js)
// get an example history from this file. Anything done in a session is held on
// the credential (`credential.auditV12`) and added to it. All names and email
// addresses are synthetic.
//
// An event is { type, at (ISO date and time, local time), by, system, outcome, reason, sentTo }.
// Two made-up dates:
// - EMAIL_FROM: the service could only email credentials from then. Before that,
//   the admin user copied them, so we do not know how they were sent.
// - ROLES_FROM: the service only records the user's role from then.
// `outcome` is 'success' (the default, no tag), 'failure' or 'unknown'.
// `system` events were done by the service, not a person: `by` is its name.
//

const ccV10 = require('./client-credentials-v10')

const EMAIL_FROM = new Date('2026-12-03T00:00:00')
const ROLES_FROM = new Date('2026-12-04T00:00:00')

// The admin user in this prototype. Used for anything done in a session.
const SIGNED_IN_USER = 'Priya Nair'

// Defra staff who set up the example clients, in turn. All have the same role.
const STAFF = ['Sam Okafor', 'Jordan Ellis', 'Priya Nair', 'Morgan Hughes']
const ROLE = 'Service team member'

const TITLES = {
  'credentials-generated': 'Credentials generated',
  'secret-added': 'Secret added',
  'secret-replaced': 'Secret replaced',
  'secret-removed': 'Secret removed',
  'email-not-delivered': 'Email not delivered'
}

// Events that send a secret to the software provider.
const SENDS = ['credentials-generated', 'secret-added', 'secret-replaced']

// Outcomes other than success have a tag. Red as for "Rejected" and yellow as
// for "Delayed" in the GOV.UK tag guidance. Grey already means "Inactive" here.
const OUTCOME_TAGS = {
  failure: { text: 'Failed', classes: 'govuk-tag--red' },
  unknown: { text: 'Outcome unknown', classes: 'govuk-tag--yellow' }
}

// Reasons, based on the timed-out request cases in DWTSPI-490 and the service
// error alerts in version 11. Placeholders for the content designer (DWTSPI-596).
const REASONS = {
  timedOutNothingDone: (what) => `[Placeholder: The request timed out. We have not ${what}.]`,
  timedOutNotKnown: (what) => `[Placeholder: The request timed out. We do not know if the ${what}.]`
}

const COPIED = '[Placeholder: the credentials were shown on screen for the admin user to copy. We do not know how they were sent to the software provider, for example from the shared inbox.]'

// Example clients with secrets changed after EMAIL_FROM, so their secrets
// table matches their history. Copied into the session (see routes.js).
const CHANGED_SECRETS = {
  Meridian_ResourceHub_Enterprise: { lastChanged: '2026-12-03T10:22:00' },
  Meridian_ResourceHub_Lite: { lastChanged: '2026-12-03T15:40:00', secrets: ['2026-03-11T09:05:00', '2026-12-03T15:40:00'] },
  Meridian_Software: { lastChanged: '2026-12-04T09:12:00' },
  Wastebase_Manager_Live: { lastChanged: '2026-11-10T12:00:00', secrets: null }
}

// Example histories, so the page can show different cases. Oldest first.
// Dates match when the client's secrets were generated.
const EXAMPLES = {
  // Only credentials generated, after the service could email them.
  Meridian_ResourceHub_Enterprise: [
    { type: 'credentials-generated', at: '2026-12-03T10:22:00', by: 'Sam Okafor', sentTo: 'api.support@meridian-example.test' }
  ],
  // Only credentials generated, before the service could email them.
  Kerbside_Collect_Test: [
    { type: 'credentials-generated', at: '2026-09-14T09:32:00', by: 'Jordan Ellis' }
  ],
  // Generated before, and a second secret emailed after.
  Meridian_ResourceHub_Lite: [
    { type: 'credentials-generated', at: '2026-03-11T09:05:00', by: 'Jordan Ellis' },
    { type: 'secret-added', at: '2026-12-03T15:40:00', by: 'Sam Okafor', sentTo: 'developers@meridian-example.test' }
  ],
  // Replaced twice: once copied, once emailed (with a role).
  Meridian_Software: [
    { type: 'credentials-generated', at: '2026-01-20T11:15:00', by: 'Morgan Hughes' },
    { type: 'secret-replaced', at: '2026-06-18T11:30:00', by: 'Priya Nair' },
    { type: 'secret-replaced', at: '2026-12-04T09:12:00', by: 'Priya Nair', sentTo: 'api.support@meridian-example.test' }
  ],
  // Production. The older secret removed, then a replacement that failed.
  Wastebase_Manager_Live: [
    { type: 'credentials-generated', at: '2026-04-15T12:00:00', by: 'Sam Okafor' },
    { type: 'secret-added', at: '2026-11-10T12:00:00', by: 'Priya Nair' },
    { type: 'secret-removed', at: '2026-12-03T11:05:00', by: 'Priya Nair' },
    { type: 'secret-replaced', at: '2026-12-04T08:45:00', by: 'Sam Okafor', outcome: 'failure', reason: REASONS.timedOutNothingDone('replaced the secret') }
  ],
  // A removal where the service does not know if it worked.
  Recyclo_Resource_Manager: [
    { type: 'credentials-generated', at: '2025-11-03T09:40:00', by: 'Jordan Ellis' },
    { type: 'secret-replaced', at: '2026-02-11T10:00:00', by: 'Sam Okafor' },
    { type: 'secret-added', at: '2026-08-27T10:00:00', by: 'Morgan Hughes' },
    { type: 'secret-removed', at: '2026-12-04T10:20:00', by: 'Sam Okafor', outcome: 'unknown', reason: REASONS.timedOutNotKnown('secret was removed') }
  ]
}

// The demo page with every kind of event on one page (/v12/software-providers/example).
// Not in the Software providers list.
const ALL_EXAMPLES_CLIENT = {
  id: 'example',
  clientName: 'Example_Software',
  clientId: 'k3v9qa7xm2c8tz1rw5hd0ny4bp',
  environment: 'Test',
  lastChanged: '2026-12-04T10:40:00'
}

const ALL_EXAMPLES = [
  // Before emailing and before roles.
  { type: 'credentials-generated', at: '2026-03-02T09:10:00', by: 'Jordan Ellis' },
  { type: 'secret-replaced', at: '2026-07-15T14:00:00', by: 'Sam Okafor' },
  // Emailing, but no roles yet. A failed attempt, then one that worked.
  { type: 'secret-added', at: '2026-12-03T10:05:00', by: 'Priya Nair', outcome: 'failure', reason: REASONS.timedOutNothingDone('added a secret') },
  { type: 'secret-added', at: '2026-12-03T10:12:00', by: 'Priya Nair', sentTo: 'developers@example-software.test' },
  // A system event: the email service reports the email did not arrive.
  { type: 'email-not-delivered', at: '2026-12-03T10:14:00', by: 'GOV.UK Notify', system: true, outcome: 'failure', reason: '[Placeholder: the email to developers@example-software.test could not be delivered, for example because the address does not exist.]' },
  // Emailing and roles.
  { type: 'secret-removed', at: '2026-12-04T09:30:00', by: 'Sam Okafor', outcome: 'unknown', reason: REASONS.timedOutNotKnown('secret was removed') },
  { type: 'secret-removed', at: '2026-12-04T10:15:00', by: 'Sam Okafor' },
  { type: 'secret-replaced', at: '2026-12-04T10:40:00', by: 'Priya Nair', sentTo: 'api.team@example-software.test' }
]

const exampleIds = new Set(ccV10.exampleCredentials.map((c) => c.id))

// Copies of the example clients in CHANGED_SECRETS, to start the session list with.
function exampleChanges () {
  return ccV10.exampleCredentials
    .filter((c) => CHANGED_SECRETS[c.clientName])
    .map((c) => {
      const copy = Object.assign({}, c, CHANGED_SECRETS[c.clientName])
      if (!copy.secrets) delete copy.secrets
      return copy
    })
}

// For the other example clients: generated when their first secret was, and a
// second secret added when the newer one was. All before EMAIL_FROM.
function derived (credential, index) {
  const dates = ccV10.secretDates(credential)
  const events = [{ type: 'credentials-generated', at: dates[0], by: STAFF[index % STAFF.length] }]
  if (dates.length > 1) events.push({ type: 'secret-added', at: dates[1], by: STAFF[(index + 1) % STAFF.length] })
  return events
}

function seeded (credential) {
  if (credential.id === ALL_EXAMPLES_CLIENT.id) return ALL_EXAMPLES
  if (!exampleIds.has(credential.id)) return []
  const example = ccV10.exampleCredentials.find((c) => c.id === credential.id)
  if (EXAMPLES[example.clientName]) return EXAMPLES[example.clientName]
  return derived(example, ccV10.exampleCredentials.indexOf(example))
}

// Adds an event done in a session. `at` is when it happened (ISO).
function record (credential, event) {
  credential.auditV12 = (credential.auditV12 || []).concat(Object.assign({ by: SIGNED_IN_USER }, event))
}

function byline (event) {
  if (event.system || new Date(event.at) < ROLES_FROM) return event.by
  return `${event.by} (${ROLE})`
}

function description (event) {
  if (event.reason) return event.reason
  if (!SENDS.includes(event.type)) return ''
  if (new Date(event.at) < EMAIL_FROM) return COPIED
  return event.sentTo ? `Emailed to ${event.sentTo}.` : ''
}

// The events for the page, newest first. `formatDate` turns an ISO date and
// time into page text, for example "4 December 2026 at 9:30am".
function timelineItems (credential, formatDate) {
  return seeded(credential)
    .concat(credential.auditV12 || [])
    .slice()
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .map((event) => ({
      date: formatDate(event.at),
      title: TITLES[event.type],
      byline: byline(event),
      tag: OUTCOME_TAGS[event.outcome] || null,
      text: description(event)
    }))
}

module.exports = { record, timelineItems, exampleChanges, ALL_EXAMPLES_CLIENT }

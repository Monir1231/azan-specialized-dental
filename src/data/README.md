# Client data

`data.json` in this folder is the single source of truth for the whole website:
clinic info, contact, hours, doctor, services, gallery, FAQ, Google Map and
social links. `blog-data.json` holds the demo blog articles. Components read
from these files only - no clinic name, phone or address is hardcoded in
components.

Collected 26 Dec 2026 from the 2nd Google Sheet (client 2, NEW-2026-002),
the Google listing and the clinic Facebook profile. Verified facts, conflicts
and not-found items are kept in the project root `data.json` (one level above
`client/`) and must be confirmed with the clinic before launch: WhatsApp
status of 01685-473530, Friday hours, ownership/qualifications, prices, and
and remaining demo images (real Google Maps/Facebook clinic photos were
added 26 Dec 2026 with source captions; see project images/real/README.md).

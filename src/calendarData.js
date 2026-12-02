// Fictional fixtures only. Names, addresses and job numbers are test data.
const data = String.raw`BEGIN:VCALENDAR
METHOD:PUBLISH
PRODID:-//Rework Tracker//Fictional Test Calendar//EN
VERSION:2.0
X-WR-CALNAME:Fictional Demo Calendar
BEGIN:VTIMEZONE
TZID:AUS Eastern Standard Time
BEGIN:STANDARD
DTSTART:16010101T030000
TZOFFSETFROM:+1100
TZOFFSETTO:+1000
RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=1SU;BYMONTH=4
END:STANDARD
BEGIN:DAYLIGHT
DTSTART:16010101T020000
TZOFFSETFROM:+1000
TZOFFSETTO:+1100
RRULE:FREQ=YEARLY;INTERVAL=1;BYDAY=1SU;BYMONTH=10
END:DAYLIGHT
END:VTIMEZONE
BEGIN:VTIMEZONE
TZID:E. Australia Standard Time
BEGIN:STANDARD
DTSTART:16010101T000000
TZOFFSETFROM:+1000
TZOFFSETTO:+1000
END:STANDARD
BEGIN:DAYLIGHT
DTSTART:16010101T000000
TZOFFSETFROM:+1000
TZOFFSETTO:+1000
END:DAYLIGHT
END:VTIMEZONE
BEGIN:VEVENT
UID:demo-event-1@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO100-01 Rework / Warranty: Mason Clarke
DESCRIPTION:Job: DEMO100-01\nCustomer: Mason Clarke\nVenue: 16 Maplewood Street Maplewood Heights QLD 4000\nNotes: Adjust two kitchen cabinet doors and check alignment.
DTSTART;TZID=AUS Eastern Standard Time:20261209T080000
DTEND;TZID=AUS Eastern Standard Time:20261209T083000
LOCATION:16 Maplewood Street\nMaplewood Heights\nQLD 4000
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-2@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO101-02 Rework / Warranty: Isla Whitmore
DESCRIPTION:Job: DEMO101-02\nCustomer: Isla Whitmore\nVenue: 27 Silverleaf Avenue Silverleaf Bay 4565\nNotes: Replace a scratched wardrobe handle.
DTSTART;TZID=AUS Eastern Standard Time:20261210T090000
DTEND;TZID=AUS Eastern Standard Time:20261210T100000
LOCATION:27 Silverleaf Avenue\nSilverleaf Bay\n4565
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-3@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO102-03 Rework / Warranty: Liam Parker
DESCRIPTION:Job: DEMO102-03\nCustomer: Liam Parker\nVenue: Unit 3 8 Rosewood Lane Rosewood Valley QLD 4557\nNotes: Inspect and replace the soft-close wardrobe hinge.
DTSTART;TZID=AUS Eastern Standard Time:20261211T110000
DTEND;TZID=AUS Eastern Standard Time:20261211T113000
LOCATION:Unit 3 8 Rosewood Lane\nRosewood Valley\nQLD 4557
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-4@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO103-01 Installation: Ava Collins
DESCRIPTION:Job: DEMO103-01\nCustomer: Ava Collins\nVenue: 5 Brookside Road Brookside Park QLD 4560\nNotes: Install a hallway storage cabinet.
DTSTART;TZID=AUS Eastern Standard Time:20261212T080000
DTEND;TZID=AUS Eastern Standard Time:20261212T120000
LOCATION:5 Brookside Road\nBrookside Park\nQLD 4560
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-5@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO105-02 Rework / Warranty: Oliver Bennett
DESCRIPTION:Job: DEMO105-02\nCustomer: Oliver Bennett\nVenue: 14 Willow Lane Willowbrook 4501\nNotes: Adjust sliding wardrobe doors and check the bottom tracks.
DTSTART;TZID=AUS Eastern Standard Time:20261213T100000
DTEND;TZID=AUS Eastern Standard Time:20261213T103000
LOCATION:14 Willow Lane\nWillowbrook\n4501
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-6@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO106-03 Installation: Chloe Hartley
DESCRIPTION:Job: DEMO106-03\nCustomer: Chloe Hartley\nVenue: 28 Copperwood Drive Copperwood QLD 4502\nNotes: Replace a damaged drawer front in the kitchen.
DTSTART;TZID=AUS Eastern Standard Time:20261214T080000
DTEND;TZID=AUS Eastern Standard Time:20261214T100000
LOCATION:28 Copperwood Drive\nCopperwood\nQLD 4502
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-7@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO107-04 Rework / Warranty: Ethan Brooks
DESCRIPTION:Job: DEMO107-04\nCustomer: Ethan Brooks\nVenue: 6 Fernbank Court Fernhaven QLD 4503\nNotes: Fit two missing handles to the laundry cabinet.
DTSTART;TZID=AUS Eastern Standard Time:20261215T090000
DTEND;TZID=AUS Eastern Standard Time:20261215T093000
LOCATION:6 Fernbank Court\nFernhaven\nQLD 4503
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-8@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO108-01 Rework / Warranty: Amelia Foster
DESCRIPTION:Job: DEMO108-01\nCustomer: Amelia Foster\nVenue: 42 Wattle Grove Wattle Ridge QLD 4504\nNotes: Realign pantry doors and tighten hinge screws.
DTSTART;TZID=AUS Eastern Standard Time:20261216T100000
DTEND;TZID=AUS Eastern Standard Time:20261216T103000
LOCATION:42 Wattle Grove\nWattle Ridge\nQLD 4504
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-9@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO109-02 Rework / Warranty: Lucas Reed
DESCRIPTION:Job: DEMO109-02\nCustomer: Lucas Reed\nVenue: 19 Sandpiper Avenue Sandpiper Bay QLD 4505\nNotes: Replace the soft-close runner on the bathroom drawer.
DTSTART;TZID=AUS Eastern Standard Time:20261217T080000
DTEND;TZID=AUS Eastern Standard Time:20261217T083000
LOCATION:19 Sandpiper Avenue\nSandpiper Bay\nQLD 4505
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-10@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO110-03 Rework / Warranty: Sophie Morgan
DESCRIPTION:Job: DEMO110-03\nCustomer: Sophie Morgan\nVenue: 8 Cedarbrook Place Cedarbrook 4506\nNotes: Install the missing shelf in the bedroom wardrobe.
DTSTART;TZID=AUS Eastern Standard Time:20261218T090000
DTEND;TZID=AUS Eastern Standard Time:20261218T093000
LOCATION:8 Cedarbrook Place\nCedarbrook\n4506
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-11@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO111-04 Rework / Warranty: Noah Ellis
DESCRIPTION:Job: DEMO111-04\nCustomer: Noah Ellis\nVenue: 35 Lantern Street Lantern Hills QLD 4507\nNotes: Inspect a loose cabinet panel and secure it in place.
DTSTART;TZID=AUS Eastern Standard Time:20261219T100000
DTEND;TZID=AUS Eastern Standard Time:20261219T103000
LOCATION:35 Lantern Street\nLantern Hills\nQLD 4507
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-12@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO112-01 Installation: Grace Sullivan
DESCRIPTION:Job: DEMO112-01\nCustomer: Grace Sullivan\nVenue: 11 Banksia Terrace Banksia Vale QLD 4508\nNotes: Replace a scratched kickboard beneath the kitchen cabinets.
DTSTART;TZID=AUS Eastern Standard Time:20261220T080000
DTEND;TZID=AUS Eastern Standard Time:20261220T100000
LOCATION:11 Banksia Terrace\nBanksia Vale\nQLD 4508
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-13@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO113-02 Rework / Warranty: Oliver Bennett
DESCRIPTION:Job: DEMO113-02\nCustomer: Oliver Bennett\nVenue: 23 Seabreeze Crescent Seabreeze Heights QLD 4509\nNotes: Adjust sliding wardrobe doors and check the bottom tracks.
DTSTART;TZID=AUS Eastern Standard Time:20261221T090000
DTEND;TZID=AUS Eastern Standard Time:20261221T093000
LOCATION:23 Seabreeze Crescent\nSeabreeze Heights\nQLD 4509
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-14@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO114-03 Rework / Warranty: Chloe Hartley
DESCRIPTION:Job: DEMO114-03\nCustomer: Chloe Hartley\nVenue: 4 Orchard Way Orchard Meadows QLD 4510\nNotes: Replace a damaged drawer front in the kitchen.
DTSTART;TZID=AUS Eastern Standard Time:20261222T100000
DTEND;TZID=AUS Eastern Standard Time:20261222T103000
LOCATION:4 Orchard Way\nOrchard Meadows\nQLD 4510
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-15@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO115-04 Rework / Warranty: Ethan Brooks
DESCRIPTION:Job: DEMO115-04\nCustomer: Ethan Brooks\nVenue: 14 Willow Lane Willowbrook 4501\nNotes: Fit two missing handles to the laundry cabinet.
DTSTART;TZID=AUS Eastern Standard Time:20261223T080000
DTEND;TZID=AUS Eastern Standard Time:20261223T083000
LOCATION:14 Willow Lane\nWillowbrook\n4501
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-16@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO116-01 Rework / Warranty: Amelia Foster
DESCRIPTION:Job: DEMO116-01\nCustomer: Amelia Foster\nVenue: 28 Copperwood Drive Copperwood QLD 4502\nNotes: Realign pantry doors and tighten hinge screws.
DTSTART;TZID=AUS Eastern Standard Time:20261224T090000
DTEND;TZID=AUS Eastern Standard Time:20261224T093000
LOCATION:28 Copperwood Drive\nCopperwood\nQLD 4502
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-17@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO117-02 Rework / Warranty: Lucas Reed
DESCRIPTION:Job: DEMO117-02\nCustomer: Lucas Reed\nVenue: 6 Fernbank Court Fernhaven QLD 4503\nNotes: Replace the soft-close runner on the bathroom drawer.
DTSTART;TZID=AUS Eastern Standard Time:20261225T100000
DTEND;TZID=AUS Eastern Standard Time:20261225T103000
LOCATION:6 Fernbank Court\nFernhaven\nQLD 4503
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-18@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO118-03 Installation: Sophie Morgan
DESCRIPTION:Job: DEMO118-03\nCustomer: Sophie Morgan\nVenue: 42 Wattle Grove Wattle Ridge QLD 4504\nNotes: Install the missing shelf in the bedroom wardrobe.
DTSTART;TZID=AUS Eastern Standard Time:20261226T080000
DTEND;TZID=AUS Eastern Standard Time:20261226T100000
LOCATION:42 Wattle Grove\nWattle Ridge\nQLD 4504
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-19@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO119-04 Rework / Warranty: Noah Ellis
DESCRIPTION:Job: DEMO119-04\nCustomer: Noah Ellis\nVenue: 19 Sandpiper Avenue Sandpiper Bay QLD 4505\nNotes: Inspect a loose cabinet panel and secure it in place.
DTSTART;TZID=AUS Eastern Standard Time:20261227T090000
DTEND;TZID=AUS Eastern Standard Time:20261227T093000
LOCATION:19 Sandpiper Avenue\nSandpiper Bay\nQLD 4505
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-20@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO120-01 Rework / Warranty: Grace Sullivan
DESCRIPTION:Job: DEMO120-01\nCustomer: Grace Sullivan\nVenue: 8 Cedarbrook Place Cedarbrook 4506\nNotes: Replace a scratched kickboard beneath the kitchen cabinets.
DTSTART;TZID=AUS Eastern Standard Time:20261228T100000
DTEND;TZID=AUS Eastern Standard Time:20261228T103000
LOCATION:8 Cedarbrook Place\nCedarbrook\n4506
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-21@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO121-02 Rework / Warranty: Oliver Bennett
DESCRIPTION:Job: DEMO121-02\nCustomer: Oliver Bennett\nVenue: 35 Lantern Street Lantern Hills QLD 4507\nNotes: Adjust sliding wardrobe doors and check the bottom tracks.
DTSTART;TZID=AUS Eastern Standard Time:20261229T080000
DTEND;TZID=AUS Eastern Standard Time:20261229T083000
LOCATION:35 Lantern Street\nLantern Hills\nQLD 4507
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-22@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO122-03 Rework / Warranty: Chloe Hartley
DESCRIPTION:Job: DEMO122-03\nCustomer: Chloe Hartley\nVenue: 11 Banksia Terrace Banksia Vale QLD 4508\nNotes: Replace a damaged drawer front in the kitchen.
DTSTART;TZID=AUS Eastern Standard Time:20261230T090000
DTEND;TZID=AUS Eastern Standard Time:20261230T093000
LOCATION:11 Banksia Terrace\nBanksia Vale\nQLD 4508
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-23@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO123-04 Rework / Warranty: Ethan Brooks
DESCRIPTION:Job: DEMO123-04\nCustomer: Ethan Brooks\nVenue: 23 Seabreeze Crescent Seabreeze Heights QLD 4509\nNotes: Fit two missing handles to the laundry cabinet.
DTSTART;TZID=AUS Eastern Standard Time:20261231T100000
DTEND;TZID=AUS Eastern Standard Time:20261231T103000
LOCATION:23 Seabreeze Crescent\nSeabreeze Heights\nQLD 4509
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:demo-event-24@example.invalid
DTSTAMP:20261203T000000Z
SUMMARY:DEMO124-01 Installation: Amelia Foster
DESCRIPTION:Job: DEMO124-01\nCustomer: Amelia Foster\nVenue: 4 Orchard Way Orchard Meadows QLD 4510\nNotes: Realign pantry doors and tighten hinge screws.
DTSTART;TZID=AUS Eastern Standard Time:20270101T080000
DTEND;TZID=AUS Eastern Standard Time:20270101T100000
LOCATION:4 Orchard Way\nOrchard Meadows\nQLD 4510
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

export default data;

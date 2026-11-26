import { useState } from "react";
import data from "../calendarData";
import ICAL from "ical.js";


function LoadOutlookComponent() {

    const [importedReworks, setImportedReworks] = useState([])

    const handleDownload = async () => {

        const icsText = data;
        console.log(icsText)
        const jcalData = ICAL.parse(icsText);
        const comp = new ICAL.Component(jcalData);
        const vevents = comp.getAllSubcomponents('vevent');

        const parsedReworks = []

        for (const vevent of vevents) {
            const event = new ICAL.Event(vevent);
            const jobNumber = event.summary.split(' ')[0]
            const customerName = event.summary.split(': ')[1]
            const location = event.location
            const scheduledAt = event.startDate.toJSDate().toLocaleString('en-AU', {
                timeZone: 'Australia/Brisbane'
            });


            if (event.summary.includes("Rework / Warranty")) {
                const importedRework = {
                    jobNumber: jobNumber,
                    customerName: customerName,
                    location: location,
                    scheduledAt: scheduledAt,
                    uid: event.uid,
                }
                parsedReworks.push(importedRework)
            }
        }
        setImportedReworks(parsedReworks)
    }
    return (
        <>
            <button type="button" onClick={handleDownload}>Download Calendar</button>
            <ul>
                {importedReworks.map(rework => <li key={rework.uid}>{rework.jobNumber} {rework.customerName} {rework.location} {rework.scheduledAt}</li>)}
            </ul>
        </>
    )

}

export default LoadOutlookComponent;

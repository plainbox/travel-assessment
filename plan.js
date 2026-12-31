const weeks = [
  "Systems, accounts and permissions",
  "Packages, partners and corporate travel",
  "Flight bookings, documents and departures",
  "Payments and daily accounting",
  "Disruptions, refunds and continuity",
  "Technical review and management decisions"
];
const criteria = [
  "An approved product can be traced to suppliers, dates, costs and selling terms.",
  "A user can obtain, recover and close an appropriate account.",
  "Staff can explain who may see, edit, export and approve each record.",
  "A partner sale can be attributed to the right agency and commercial terms.",
  "A confirmed reservation can be retrieved and linked to the accepted offer.",
  "Each verified receipt is allocated once or listed as unresolved.",
  "Every passenger and purchased service is fulfilled or flagged for action.",
  "Supplier statements, amounts due and remittances can be matched.",
  "The latest itinerary and messages can be traced to recipients and times.",
  "A failed or incomplete sale has an owner and next customer update.",
  "Finance can trace a transaction in both directions through the ledger.",
  "Daily reports identify periods, currencies, totals and differences.",
  "A second employee can reconstruct earlier versions and decisions.",
  "The team can show a tested recovery route or identify missing evidence.",
  "Management can identify asset owners, renewal dates and handover rights."
];
const sessions = [
  {
    "id": "S01",
    "date": "2027-01-04",
    "title": "Systems and owners",
    "story": "A customer needs help with an old booking. Ask the team to trace who operates each service.",
    "goal": "Produce a list of services, owners and escalation contacts.",
    "questions": [
      "Which websites and applications do staff use?",
      "Who built and maintains each one?",
      "Who controls the domain and its renewal?",
      "Who pays for hosting and where is the application hosted?",
      "What record would confirm whether a particular cloud provider is involved?",
      "Who is called if bookings stop working?"
    ]
  },
  {
    "id": "S02",
    "date": "2027-01-05",
    "title": "Traveller registration",
    "story": "A first-time traveller discovers a holiday offer and opens an account.",
    "goal": "Explain what an individual can do before and after registration.",
    "questions": [
      "What can a visitor do without signing in?",
      "Which details must a traveller provide?",
      "How does the system verify email or phone ownership?",
      "What messages go to the customer and staff when an account is created?",
      "What changes on the home screen after registration?",
      "What evidence identifies the account creation date and approver?"
    ]
  },
  {
    "id": "S03",
    "date": "2027-01-06",
    "title": "Traveller self-service",
    "story": "A returning traveller has lost access to the original phone and wants an old ticket.",
    "goal": "Show the recovery route and limits on access to personal records.",
    "questions": [
      "How is access recovered if the email or phone is lost?",
      "Which previous bookings can this traveller retrieve?",
      "Which documents can be downloaded or resent?",
      "How does the traveller update details or add a passenger?",
      "How are duplicate accounts or closure requests handled?",
      "What evidence shows the intended limits on viewing other travellers' records?"
    ]
  },
  {
    "id": "S04",
    "date": "2027-01-07",
    "title": "Employee account creation",
    "story": "A new ticketing employee joins without authority to approve refunds.",
    "goal": "Show the approval and the permissions actually assigned.",
    "questions": [
      "Who requests and approves the account?",
      "Who creates the individual login and sends the invitation?",
      "Which permissions are granted by default?",
      "Who can change roles or withdraw access?",
      "How are shared credentials handled and actions attributed?",
      "How does the supervisor check the final access granted?"
    ]
  },
  {
    "id": "S05",
    "date": "2027-01-08",
    "title": "Employee and agent views",
    "story": "An outside agent and an agency employee need help with the same reservation.",
    "goal": "Distinguish each role's menus, record scope and approval rights.",
    "questions": [
      "Do partners and employees use the same login page or dashboard?",
      "Which bookings can a partner see across staff or branches?",
      "Which bookings can an internal employee retrieve for colleagues?",
      "Who can see supplier costs, mark-ups and customer details?",
      "Who may edit prices, issue tickets, export records or delete entries?",
      "Which actions require another person's approval and where is that recorded?"
    ]
  },
  {
    "id": "S06",
    "date": "2027-01-09",
    "title": "Old and current data",
    "story": "Finance needs a booking from before a system change.",
    "goal": "Identify the source of historical records and any missing periods.",
    "questions": [
      "What did the previous and current providers each handle, if applicable?",
      "How do these systems relate to the current travel website?",
      "When did staff switch systems, if they did?",
      "Which records were carried over and how were totals checked?",
      "Where can a past transaction be retrieved today?",
      "What gaps are known and who can resolve them?"
    ]
  },
  {
    "id": "S07",
    "date": "2027-01-11",
    "title": "Create a holiday package",
    "story": "An agency employee builds a three-day Langkawi holiday with flights, hotel, transfers and a guided excursion.",
    "goal": "Identify the product owner, itinerary and cost of each component.",
    "questions": [
      "Where does the employee start and who may create a package?",
      "How are suppliers and flights selected or entered?",
      "How are rooms, transport, meals and guide costs recorded?",
      "How are dates, capacity and minimum group size set?",
      "How are adult, child and infant rates calculated?",
      "Where are photographs, descriptions and optional activities maintained?",
      "How is the proposed margin checked before approval?"
    ]
  },
  {
    "id": "S08",
    "date": "2027-01-12",
    "title": "Approve and publish a package",
    "story": "A supplier changes the hotel price after the first family has already paid.",
    "goal": "Trace publication, revisions and the terms accepted by earlier buyers.",
    "questions": [
      "Who approves the selling price and any promotional discount?",
      "Where is the approved package published?",
      "How do staff close a sold-out departure?",
      "Who can change an existing price and how is the old version kept?",
      "What happens to customers who accepted an earlier version?",
      "How is a withdrawn offer removed from partner channels?"
    ]
  },
  {
    "id": "S09",
    "date": "2027-01-13",
    "title": "Partner onboarding",
    "story": "A reseller wants to offer agency holidays through its own staff.",
    "goal": "Identify partner approval, commercial terms and limits on access.",
    "questions": [
      "How does an agency apply and who approves it?",
      "Does the agency have its own account or transact through internal staff?",
      "Who manages accounts for partner employees?",
      "How are deposits and credit limits established?",
      "What happens when credit is exhausted?",
      "How are wholesale rates and access to promotional materials controlled?"
    ]
  },
  {
    "id": "S10",
    "date": "2027-01-14",
    "title": "Partner sale",
    "story": "A partner sells the Langkawi package to a family at an agreed retail price.",
    "goal": "Follow the sale through to the partner statement and commission.",
    "questions": [
      "How does the partner check availability and hold places?",
      "How does it submit passenger details safely?",
      "Can it set a retail price and who collects the money?",
      "Which company invoices the customer and handles complaints?",
      "How are commission and the amount due to the agency calculated?",
      "How can the partner check and dispute its statement?"
    ]
  },
  {
    "id": "S11",
    "date": "2027-01-15",
    "title": "Custom itinerary",
    "story": "A family of five asks for an Istanbul trip with multiple cities and a revised departure date.",
    "goal": "Reconstruct the accepted itinerary and the supplier commitments.",
    "questions": [
      "How does the agent create a day-by-day itinerary?",
      "How are several flights, hotels, transfers and meals combined?",
      "How are time zones and realistic connections checked?",
      "How are visa or insurance requirements communicated?",
      "How are changed quotations retained and accepted?",
      "Can the agent produce a branded itinerary and share the correct version?"
    ]
  },
  {
    "id": "S12",
    "date": "2027-01-16",
    "title": "Corporate travel",
    "story": "A contractor needs ten employees on different dates with one consolidated invoice.",
    "goal": "Link travellers to the authorising employer, project and invoice.",
    "questions": [
      "Who can place orders for a corporate customer?",
      "Where are the employer's approvals and purchase references recorded?",
      "How are travellers assigned to departments or projects?",
      "How are different baggage needs and departure dates managed?",
      "How are several bookings consolidated for invoicing?",
      "Who receives changes and monthly statements?"
    ]
  },
  {
    "id": "S13",
    "date": "2027-01-18",
    "title": "Domestic flight search",
    "story": "A traveller needs a return flight from Kuala Lumpur to Langkawi with checked baggage.",
    "goal": "Show comparable offers including restrictions and total cost.",
    "questions": [
      "Where does the agent enter airports, dates and passengers?",
      "How is the journey classified as domestic?",
      "Who supplies availability and how can that be verified?",
      "How are baggage, taxes and additional fees displayed?",
      "What fare restrictions must be explained?",
      "What happens if the supplier is temporarily unavailable?"
    ]
  },
  {
    "id": "S14",
    "date": "2027-01-19",
    "title": "Quotation and acceptance",
    "story": "The customer returns after the original fare has expired.",
    "goal": "Show which price the customer accepted and when.",
    "questions": [
      "How is the quotation created and numbered?",
      "How long is it valid and where is the deadline shown?",
      "Who can override a price?",
      "Where is availability and price rechecked?",
      "How is a price increase communicated before payment?",
      "How is acceptance of the exact revised offer recorded?"
    ]
  },
  {
    "id": "S15",
    "date": "2027-01-20",
    "title": "Reservation and PNR",
    "story": "An agent reserves flights for two travellers. The supplier response is delayed.",
    "goal": "Link the agency order to the supplier record without creating duplicate reservations.",
    "questions": [
      "Who creates the reservation and in which system?",
      "Which supplier or intermediary actually receives it?",
      "When is a PNR created and where is its record locator shown?",
      "Does the airline use a different reference from the agency?",
      "What ticketing deadline applies, if any?",
      "How does the agent check an uncertain result before trying again?"
    ]
  },
  {
    "id": "S16",
    "date": "2027-01-21",
    "title": "Ticket issuance",
    "story": "A paying customer expects a ticket for each traveller and flight.",
    "goal": "Verify ticket status independently of the reservation and payment.",
    "questions": [
      "Who has authority to issue a ticket?",
      "What conditions must be met before issue?",
      "Where are ticket numbers linked to each passenger and flight?",
      "How is current validity or a replacement ticket checked?",
      "What shows that all purchased segments are covered?",
      "Where does an unissued ticket appear for follow-up?"
    ]
  },
  {
    "id": "S17",
    "date": "2027-01-22",
    "title": "Document delivery",
    "story": "A customer has a payment receipt but cannot locate the itinerary or ticket.",
    "goal": "Distinguish documents, recipients and delivery evidence.",
    "questions": [
      "Which documents are generated automatically and which by hand?",
      "Which event causes each email or message to be sent?",
      "Who receives the invoice, ticket, receipt and itinerary?",
      "Where are sender, time, version and recipient role recorded?",
      "How does staff distinguish sending, delivery and acknowledgement?",
      "How does staff handle an incorrect address, bounce or resend?"
    ]
  },
  {
    "id": "S18",
    "date": "2027-01-23",
    "title": "Group departure",
    "story": "A coach is due to leave with 35 travellers and one person is absent.",
    "goal": "Identify a current manifest, assigned guide and escalation process.",
    "questions": [
      "Who creates the manifest and receives changes?",
      "How are room allocations and transport confirmed?",
      "Where are guide and coach details communicated?",
      "How is attendance checked and a missing traveller escalated?",
      "How are emergency contacts protected and used?",
      "Who checks supplier delivery and extra tour costs?"
    ]
  },
  {
    "id": "S19",
    "date": "2027-01-25",
    "title": "Payment instructions",
    "story": "A customer wants to pay outside the website. The payer is a relative.",
    "goal": "Identify who requested the money and which company should receive it.",
    "questions": [
      "Which channels are used for payment requests?",
      "Who sets the amount and supplies payment instructions?",
      "How is the receiving company or account identified?",
      "How is a third-party payer linked to the customer?",
      "How are cash receipts recorded and deposited?",
      "What details go to Finance for independent checking?"
    ]
  },
  {
    "id": "S20",
    "date": "2027-01-26",
    "title": "Shared QR payments",
    "story": "Two customers each pay RM1,500 to the same printed QR code within ten minutes.",
    "goal": "Match each bank credit once or leave it explicitly unallocated.",
    "questions": [
      "Is the QR code shared by customers or unique to each order?",
      "What reference can the payer enter?",
      "Who checks the actual bank credit independently of a screenshot?",
      "Which evidence distinguishes two equal payments made close together?",
      "Who assigns each credit to an order and marks it paid?",
      "How is reuse of one payment prevented or discovered?",
      "Where does an unidentified credit wait for investigation?"
    ]
  },
  {
    "id": "S21",
    "date": "2027-01-27",
    "title": "One payment, many tickets",
    "story": "A family pays RM6,000 for four passengers. Only three tickets appear.",
    "goal": "Show how the full amount is allocated and who follows up the missing ticket.",
    "questions": [
      "Which order or orders are covered by the receipt?",
      "How are individual passenger fares and service charges allocated?",
      "Where are each passenger's ticket and trip linked?",
      "How do staff recognise incomplete issuance?",
      "What happens if just one passenger cancels?",
      "How is any excess, shortfall or unresolved amount tracked?"
    ]
  },
  {
    "id": "S22",
    "date": "2027-01-28",
    "title": "Deposits and instalments",
    "story": "A RM4,500 package is paid in three instalments of RM500, RM2,000 and RM2,000.",
    "goal": "Rebuild the outstanding balance after each receipt and identify supplier exposure.",
    "questions": [
      "Where is the agreed price recorded?",
      "How is the initial deposit distinguished from later payments?",
      "How is each receipt matched without counting it twice?",
      "Who monitors due dates and sends reminders?",
      "Which supplier commitments precede final payment?",
      "How is an abandoned booking or forfeited deposit handled?"
    ]
  },
  {
    "id": "S23",
    "date": "2027-01-29",
    "title": "Supplier settlement",
    "story": "A customer has paid the agency. Finance must establish whether the issuer was also paid.",
    "goal": "Trace the amount due to the actual issuer and verify remittance separately.",
    "questions": [
      "Who issues the ticket and who owes the supplier money?",
      "Which supplier statement or invoice identifies the tickets?",
      "Is settlement direct, prepaid, on credit or through an intermediary?",
      "Which evidence shows remittance or use of a deposit balance?",
      "How are currency differences, adjustments and supplier credits handled?",
      "What is still due and who follows up?"
    ]
  },
  {
    "id": "S24",
    "date": "2027-01-30",
    "title": "Daily closing",
    "story": "Finance receives bank records, supplier statements and manual sales lists for one day.",
    "goal": "Reproduce a daily close by currency with differences clearly identified.",
    "questions": [
      "How are counts of bookings, tickets and unpaid orders obtained?",
      "Which manual receipts must be added to the day's records?",
      "How are fees, combined deposits and delayed settlement checked?",
      "How are supplier payments and unpaid obligations recorded?",
      "Where are unmatched receipts and pending refunds listed?",
      "Which amounts are hand-entered in the ledger and approved?",
      "Can a previous day be reproduced from retained records?"
    ]
  },
  {
    "id": "S25",
    "date": "2027-02-01",
    "title": "Paid but no ticket",
    "story": "A payment succeeds and the agent receives an error during ticketing.",
    "goal": "Trace the open case to fulfilment or a documented financial resolution.",
    "questions": [
      "How is successful payment distinguished from a decline?",
      "How is a missing ticket detected and who receives an alert?",
      "How is the supplier checked before any retry?",
      "What happens when the fare increases or the reservation expires?",
      "Who informs the customer and prevents another payment?",
      "What evidence closes the case after issue or refund?"
    ]
  },
  {
    "id": "S26",
    "date": "2027-02-02",
    "title": "Airline schedule change",
    "story": "An airline changes a departure that connects to another flight and airport transfer.",
    "goal": "Identify each affected service and the latest customer notice.",
    "questions": [
      "Where does the schedule change arrive?",
      "Who monitors the queue or mailbox?",
      "How are affected customers and connecting services identified?",
      "Who updates the itinerary and retains the prior version?",
      "Which notice is sent to travellers and suppliers?",
      "How is acknowledgement or lack of response followed up?"
    ]
  },
  {
    "id": "S27",
    "date": "2027-02-03",
    "title": "Cancellations and refunds",
    "story": "A customer cancels. The airline allows only a partial refund.",
    "goal": "Reconcile the original sale, penalties, supplier credit and customer refund.",
    "questions": [
      "Where is the cancellation request recorded?",
      "Who checks the fare rules and calculates penalties?",
      "Who authorises the cancellation and refund?",
      "When did the supplier credit the agency and for how much?",
      "When did the customer receive a refund and for how much?",
      "How are pending balances and accounting corrections tracked?"
    ]
  },
  {
    "id": "S28",
    "date": "2027-02-04",
    "title": "Reissue and disputes",
    "story": "A passenger changes dates and disputes the additional charge.",
    "goal": "Link old and replacement tickets, customer consent and dispute outcome.",
    "questions": [
      "How are old and new tickets linked?",
      "Who calculates any fare difference and service fee?",
      "Where is the customer's acceptance recorded?",
      "Who verifies payment or a credit for the difference?",
      "How is a complaint or card dispute assigned and evidenced?",
      "How is the final outcome communicated and posted?"
    ]
  },
  {
    "id": "S29",
    "date": "2027-02-05",
    "title": "Staff departure",
    "story": "A ticketing officer leaves during several open refund cases.",
    "goal": "Identify outstanding work, transfer responsibility and preserve history.",
    "questions": [
      "How are incomplete bookings and complaints found?",
      "Who can retrieve the departing employee's business emails?",
      "How is ownership of open cases reassigned?",
      "Who removes access and when?",
      "What happens to any shared accounts?",
      "How can earlier changes still be attributed to the person involved?"
    ]
  },
  {
    "id": "S30",
    "date": "2027-02-06",
    "title": "Website outage",
    "story": "Customers fly tomorrow and the website is unavailable. Use a discussion only.",
    "goal": "Establish a recovery path without disrupting the live service.",
    "questions": [
      "Who detects the outage and calls the provider?",
      "Where can staff retrieve supplier confirmations safely?",
      "How are customers contacted independently of the website?",
      "Where and when was the last successful backup made?",
      "Who can restore it and when was a restore last demonstrated?",
      "How are manual transactions reconciled after recovery?"
    ]
  },
  {
    "id": "S31",
    "date": "2027-02-08",
    "title": "Hosting and continuity",
    "story": "Management needs to renew the domain or change support providers.",
    "goal": "Identify accountable owners, renewal dates and recovery contacts.",
    "questions": [
      "Who is the registered domain holder and who controls renewals?",
      "Who controls hosting, email and billing accounts?",
      "Where are the application, databases and backups located?",
      "What contractual access or export rights does the agency have?",
      "Who controls recovery if the developer is unavailable?",
      "Which handover documents or contacts are missing?"
    ]
  },
  {
    "id": "S32",
    "date": "2027-02-09",
    "title": "Developer walkthrough",
    "story": "A supplier is asked to explain how the live release records a payment and sends an email.",
    "goal": "Compare documented behaviour with the observed release and identify unavailable evidence.",
    "questions": [
      "Who owns the source code and who can deploy it?",
      "What identifies the currently deployed version?",
      "How does the provider explain payment and ticket matching?",
      "What triggers outgoing messages and where is delivery recorded?",
      "How do reporting rules treat manual entries and later edits?",
      "What can be shown safely under the contract and recording approval?"
    ]
  },
  {
    "id": "S33",
    "date": "2027-02-10",
    "title": "Transaction replay",
    "story": "A manager needs to reconstruct a completed sale without the original agent.",
    "goal": "Trace the actual records from enquiry through fulfilment and compare them with the prototype.",
    "questions": [
      "Which original quote and acceptance can be retrieved?",
      "Where are the reservation, payment and issued tickets linked?",
      "Can staff show the exact itinerary sent at that time?",
      "Can changes be attributed to a person and time?",
      "What evidence links the supplier and bank entries?",
      "Which steps require several systems or remain unverified?"
    ]
  },
  {
    "id": "S34",
    "date": "2027-02-11",
    "title": "Independent reconciliation",
    "story": "A ledger amount differs from a daily total. Finance checks both directions.",
    "goal": "Quantify the unexplained difference without assuming who caused it.",
    "questions": [
      "Which legal entity, currency and dates does each report cover?",
      "Are totals gross sales, net bank receipts or supplier costs?",
      "Which entry can be traced back from ledger to ticket and receipt?",
      "Which sale can be followed forward to the bank and ledger?",
      "Which differences arise from timing, fees, refunds or manual entries?",
      "What balance remains unexplained and which evidence is needed?"
    ]
  },
  {
    "id": "S35",
    "date": "2027-02-12",
    "title": "Evidence review",
    "story": "A second reviewer checks an observation against the original recording.",
    "goal": "Confirm the exact evidence and preserve disagreement or correction.",
    "questions": [
      "Which recording and elapsed time support the observation?",
      "Who controlled the screen during that step?",
      "What was visible and what was only described?",
      "What does the presenter dispute or wish to clarify?",
      "Which additional document would resolve the question?",
      "Where is the correction stored without replacing the original?"
    ]
  },
  {
    "id": "S36",
    "date": "2027-02-13",
    "title": "Management decision",
    "story": "Management considers which processes to keep, document, repair or develop.",
    "goal": "Agree priorities, owners, target dates and a way to verify each improvement.",
    "questions": [
      "Which tasks meet the business need today?",
      "Which gaps require immediate operational follow-up?",
      "Which staff procedures or training would improve the outcome?",
      "Which changes need the current supplier or developer?",
      "Where could the prototype help and how would that be tested?",
      "Who owns each decision and when will progress be reviewed?"
    ]
  }
];

// Published chapters. Numbers refer to the stable session order in plan.js.
const chapters=[
 ['proposal','Assignment',[7,15,20]],
 ['background','Review benchmarks',[33]],
 ['purpose','Purpose and scope',[21,25,34]],
 ['systems','Current systems',[1,6,31,32]],
 ['method','Observation only',[35]],
 ['roles','Roles and permissions',[2,3,4,5,9,29]],
 ['scenarios','Booking scenarios',[]],
 ['criteria','15 success criteria',[]],
 ['finance','Financial reconciliation',[19,20,21,22,23,24,25,34]],
 ['continuity','Service continuity',[26,27,28,29,30,31,32]],
 ['prototype','Artisan demonstration',[14,15,16,17,25,33]],
 ['timeline','Session timeline',[]],
 ['deliverables','Reports and follow-up',[34,35,36]],
 ['approval','Management approval',[36]]
]
const copy=`
Contents|সূচিপত্র|Kandungan
Assignment|দায়িত্ব|Tugasan
Management has asked for a review of how the travel agency handles bookings, customer payments and supplier obligations.|ট্রাভেল এজেন্সি কীভাবে বুকিং, গ্রাহকের পেমেন্ট ও সরবরাহকারীর পাওনা সামলায় তা পর্যালোচনা করতে ব্যবস্থাপনা বলেছে।|Pengurusan meminta semakan cara agensi mengurus tempahan, bayaran pelanggan dan tanggungan kepada pembekal.
Previous work|আগের কাজ|Kerja terdahulu
The internal developer drew on experience managing travel technology to prepare these exercises.|অভ্যন্তরীণ ডেভেলপার ভ্রমণ প্রযুক্তি পরিচালনার অভিজ্ঞতা দিয়ে এই অনুশীলনগুলো তৈরি করেছেন।|Pembangun dalaman menyediakan latihan ini berdasarkan pengalaman mengurus teknologi pelancongan.
Earlier work linked payroll, accounting evidence and travel examples in a group management prototype.|আগের কাজে একটি গ্রুপ ব্যবস্থাপনার নমুনায় বেতন, হিসাবের প্রমাণ ও ভ্রমণের উদাহরণ যুক্ত করা হয়েছে।|Kerja terdahulu menghubungkan gaji, bukti perakaunan dan contoh perjalanan dalam prototaip pengurusan kumpulan.
Operations should demonstrate the current process before the team compares it with any proposed design.|প্রস্তাবিত নকশার সঙ্গে তুলনার আগে পরিচালনা দল বর্তমান প্রক্রিয়া দেখাবে।|Pasukan operasi perlu menunjukkan proses semasa sebelum membandingkannya dengan sebarang reka bentuk cadangan.
Purpose and scope|উদ্দেশ্য ও পরিধি|Tujuan dan skop
Start with a completed sale and ask a second employee to reconstruct it using only the records available to their role.|একটি সম্পন্ন বিক্রি বেছে অন্য কর্মীকে তাঁর অনুমতিপ্রাপ্ত নথি দিয়ে ঘটনাটি পুনর্গঠন করতে বলুন।|Mulakan dengan satu jualan selesai dan minta pekerja kedua membina semula urus niaga menggunakan rekod yang dibenarkan untuk peranannya.
Then trace a missing ticket, a partial payment and a refund to find where responsibility passes between teams.|এরপর নিখোঁজ টিকিট, আংশিক পেমেন্ট ও ফেরতের ঘটনা অনুসরণ করে দেখুন কখন দায়িত্ব বদলায়।|Kemudian jejaki tiket yang tiada, bayaran separa dan bayaran balik untuk mengenal pasti pertukaran tanggungjawab antara pasukan.
A sample can show how a case was handled but cannot establish that all records are complete.|একটি নমুনা দিয়ে সেই ঘটনা বোঝা যায়, সব নথির পূর্ণতা প্রমাণ হয় না।|Sampel boleh menunjukkan cara satu kes diurus tetapi tidak membuktikan semua rekod lengkap.
Current systems|বর্তমান সিস্টেম|Sistem semasa
Map the website, reservation service, email, payment channels, bank records and manual ledger.|ওয়েবসাইট, বুকিং সেবা, ইমেইল, পেমেন্ট মাধ্যম, ব্যাংক নথি ও হাতে লেখা খতিয়ানের সম্পর্ক দেখান।|Petakan laman web, perkhidmatan tempahan, e-mel, saluran bayaran, rekod bank dan lejar manual.
Use contracts, invoices or an authorised walkthrough to verify who controls the domain, hosting, source code and backups.|চুক্তি, বিল বা অনুমোদিত প্রদর্শন দিয়ে ডোমেইন, হোস্টিং, সোর্স কোড ও ব্যাকআপের নিয়ন্ত্রণ যাচাই করুন।|Gunakan kontrak, invois atau demonstrasi yang dibenarkan untuk mengesahkan kawalan domain, pengehosan, kod sumber dan sandaran.
Treat provider names and integrations as unconfirmed until supporting evidence is available.|প্রমাণ পাওয়ার আগে সেবাদাতার নাম ও সংযোগ অনিশ্চিত হিসেবে রাখুন।|Anggap nama penyedia dan integrasi belum disahkan sehingga ada bukti sokongan.
Record the menu, button, example input, returned result and elapsed video time for each step.|প্রতিটি ধাপের মেনু, বোতাম, নমুনা তথ্য, ফল ও ভিডিওর সময় লিখুন।|Catat menu, butang, input contoh, hasil dan masa rakaman bagi setiap langkah.
Roles and permissions|ভূমিকা ও অনুমতি|Peranan dan kebenaran
Compare what a traveller, partner agent and employee may see or change for the same booking.|একই বুকিংয়ে যাত্রী, অংশীদার ও কর্মী কী দেখতে বা বদলাতে পারেন তা তুলনা করুন।|Bandingkan apa yang boleh dilihat atau diubah oleh pengembara, ejen rakan niaga dan pekerja bagi tempahan yang sama.
Ask who may issue a ticket, approve a refund, export a report or revoke access.|টিকিট ইস্যু, ফেরত অনুমোদন, প্রতিবেদন রপ্তানি বা অধিকার বাতিল কে করতে পারেন জিজ্ঞেস করুন।|Tanya siapa boleh mengeluarkan tiket, meluluskan bayaran balik, mengeksport laporan atau menarik balik akses.
A visible button alone cannot establish permission.|বোতাম দেখা গেলেই অনুমতি প্রমাণ হয় না।|Butang yang kelihatan sahaja tidak membuktikan kebenaran.
Booking scenarios|বুকিংয়ের ঘটনাবলি|Senario tempahan
Choose a week to read each case and open its matching worksheet.|প্রতিটি ঘটনা পড়ে সংশ্লিষ্ট ফর্ম খুলতে সপ্তাহ বাছুন।|Pilih minggu untuk membaca setiap kes dan membuka lembaran kerjanya.
A reliable manual process can meet the objective.|নির্ভরযোগ্য হাতে করা প্রক্রিয়াও লক্ষ্য পূরণ করতে পারে।|Proses manual yang boleh dipercayai juga boleh memenuhi objektif.
Use insufficient evidence when a conclusion would require an unseen record.|সিদ্ধান্তে অদেখা নথির প্রয়োজন হলে অপর্যাপ্ত প্রমাণ বাছুন।|Pilih bukti tidak mencukupi apabila kesimpulan memerlukan rekod yang belum dilihat.
Financial reconciliation|আর্থিক হিসাব মেলানো|Penyesuaian kewangan
A receipt, a reservation and an issued ticket establish different facts.|রসিদ, বুকিং ও ইস্যু করা টিকিট আলাদা তথ্য প্রমাণ করে।|Resit, tempahan dan tiket yang dikeluarkan membuktikan perkara berbeza.
Finance checks each bank credit privately and allocates it once across the order, tickets and fees.|হিসাব বিভাগ গোপনে প্রতিটি ব্যাংক জমা যাচাই করে অর্ডার, টিকিট ও ফিতে একবারই বণ্টন করে।|Kewangan menyemak setiap kredit bank secara sulit dan mengagihkannya sekali antara pesanan, tiket dan fi.
For equal payments made close together, seek an independent reference and leave uncertain matches open.|একই অঙ্ক কাছাকাছি সময়ে এলে স্বতন্ত্র সূত্র খুঁজুন ও অনিশ্চিত মিল খোলা রাখুন।|Bagi bayaran sama nilai yang hampir serentak, cari rujukan bebas dan biarkan padanan meragukan terbuka.
Reconcile fees, timing and refunds before comparing the bank deposit with the ledger.|ব্যাংক জমা ও খতিয়ান তুলনার আগে ফি, সময় ও ফেরত মেলান।|Selaraskan fi, masa dan bayaran balik sebelum membandingkan deposit bank dengan lejar.
Verify supplier remittance separately against the supplier statement and ticket numbers.|সরবরাহকারীর বিবরণী ও টিকিট নম্বর দিয়ে তাঁকে পাঠানো টাকা আলাদা যাচাই করুন।|Sahkan kiriman wang kepada pembekal secara berasingan menggunakan penyata pembekal dan nombor tiket.
Service continuity|সেবা সচল রাখা|Kesinambungan perkhidmatan
If the website stops the day before departure, how can staff find confirmations and contact travellers?|যাত্রার আগের দিন সাইট বন্ধ হলে কর্মীরা কীভাবে নিশ্চিতকরণ খুঁজে যাত্রীদের যোগাযোগ করবেন?|Jika laman terhenti sehari sebelum berlepas, bagaimana pekerja mencari pengesahan dan menghubungi pengembara?
Request the last successful restore record and trace how offline transactions would be entered once after recovery.|শেষ সফল পুনরুদ্ধারের নথি চাইুন এবং পরে অফলাইন লেনদেন একবারই কীভাবে লেখা হবে দেখুন।|Minta rekod pemulihan terakhir yang berjaya dan jejaki cara transaksi luar talian dicatat sekali selepas pemulihan.
Discuss the outage without interrupting any service.|কোনো সেবা না থামিয়ে বিভ্রাট নিয়ে আলোচনা করুন।|Bincangkan gangguan tanpa menghentikan perkhidmatan.
Artisan demonstration|আর্টিসান প্রদর্শনী|Demonstrasi Artisan
Use the fictional replay to compare the offer, customer message, ticket, calendar and bank receipt.|নমুনা দিয়ে অফার, গ্রাহকের বার্তা, টিকিট, ক্যালেন্ডার ও ব্যাংকের রসিদ তুলনা করুন।|Gunakan simulasi rekaan untuk membandingkan tawaran, mesej pelanggan, tiket, kalendar dan resit bank.
A sample collection of RM2,920 less a fee of RM58.40 leaves an expected deposit of RM2,861.60.|নমুনায় RM2,920 থেকে RM58.40 ফি বাদ দিলে প্রত্যাশিত জমা RM2,861.60।|Contoh kutipan RM2,920 ditolak fi RM58.40 menghasilkan jangkaan deposit RM2,861.60.
Repeat with a declined payment and a paid order missing a ticket.|প্রত্যাখ্যাত পেমেন্ট ও পরিশোধিত অর্ডারে টিকিট না থাকার ঘটনা দিয়ে আবার দেখুন।|Ulang dengan bayaran ditolak dan pesanan berbayar tanpa tiket.
Booking replay|বুকিং পুনর্গঠন|Simulasi tempahan
Travel calendar|ভ্রমণ ক্যালেন্ডার|Kalendar perjalanan
Reports and follow-up|প্রতিবেদন ও পরবর্তী কাজ|Laporan dan susulan
Each finding should identify its supporting evidence, limitations, responsible role and next review date.|প্রতিটি ফলাফলে প্রমাণ, সীমাবদ্ধতা, দায়িত্ব ও পরের পর্যালোচনার তারিখ দিন।|Setiap dapatan perlu menyatakan bukti, batasan, peranan bertanggungjawab dan tarikh semakan seterusnya.
Management approval|ব্যবস্থাপনার অনুমোদন|Kelulusan pengurusan
Before starting, confirm the written mandate, proposed dates, authorised operators and recording arrangements.|শুরুর আগে লিখিত নির্দেশনা, প্রস্তাবিত তারিখ, অনুমোদিত কর্মী ও রেকর্ডিং ব্যবস্থা নিশ্চিত করুন।|Sebelum bermula, sahkan mandat bertulis, tarikh cadangan, pengendali yang dibenarkan dan aturan rakaman.
Record approval and conditions in a private company record.|অনুমোদন ও শর্ত কোম্পানির গোপন নথিতে লিখুন।|Catat kelulusan dan syarat dalam rekod sulit syarikat.
This public guide does not collect signatures or evidence.|এই প্রকাশ্য নির্দেশিকা স্বাক্ষর বা প্রমাণ সংগ্রহ করে না।|Panduan awam ini tidak mengumpul tandatangan atau bukti.
Related sessions|সংশ্লিষ্ট সেশন|Sesi berkaitan
Previous|আগের|Sebelumnya
Next|পরের|Seterusnya
Session guide|সেশন নির্দেশিকা|Panduan sesi
Workbook only|শুধু কার্যপুস্তিকা|Buku kerja sahaja
Show guide|নির্দেশিকা দেখুন|Tunjukkan panduan
Why this matters|কেন গুরুত্বপূর্ণ|Kepentingan
All scenarios|সব ঘটনা|Semua senario
Open workbook|কার্যপুস্তিকা খুলুন|Buka buku kerja
`.trim().split('\n').map(row=>row.split('|'))
phrases.push(...copy)

phrases.push(
 ['Proposal only','শুধু প্রস্তাব','Cadangan sahaja'],
 ['Split view','পাশাপাশি দেখুন','Paparan bersebelahan'],
 ['Matched session','সংশ্লিষ্ট সেশন','Sesi sepadan']
)

const primer = {
 combined:['Combined','সমন্বিত','Gabungan'],
 title:['Proposed Zoom audit of the current travel system','বর্তমান ভ্রমণ ব্যবস্থার প্রস্তাবিত জুম নিরীক্ষা','Cadangan audit sistem perjalanan semasa melalui Zoom'],
 lead:['Management has asked for a review of how the agency takes a booking, collects money, issues tickets and pays suppliers.','এজেন্সি কীভাবে বুকিং নেয়, টাকা সংগ্রহ করে, টিকিট দেয় ও সরবরাহকারীর পাওনা মেটায় তা পর্যালোচনা করতে ব্যবস্থাপনা বলেছে।','Pengurusan meminta semakan cara agensi menerima tempahan, mengutip bayaran, mengeluarkan tiket dan membayar pembekal.'],
 goal:['Our aim is to meet travel industry standards for traceable transactions, clear responsibilities and reliable service.','আমাদের লক্ষ্য লেনদেনের ইতিহাস, স্পষ্ট দায়িত্ব ও নির্ভরযোগ্য সেবায় ভ্রমণ খাতের মান অর্জন করা।','Matlamat kami ialah memenuhi piawaian industri pelancongan bagi kebolehkesanan transaksi, tanggungjawab yang jelas dan perkhidmatan yang boleh dipercayai.'],
 scope:['This internal review cannot certify compliance.','এই অভ্যন্তরীণ পর্যালোচনা সম্মতির সনদ দিতে পারে না।','Semakan dalaman ini tidak boleh mengesahkan pematuhan secara rasmi.'],
 process:['How the audit will work','নিরীক্ষা যেভাবে হবে','Cara audit dijalankan'],
 before:['Before each Zoom call, the operations lead sends one written task to an authorised operator.','প্রতি জুম কলের আগে পরিচালনা প্রধান অনুমোদিত কর্মীকে একটি লিখিত কাজ পাঠাবেন।','Sebelum setiap panggilan Zoom, ketua operasi menghantar satu tugasan bertulis kepada pengendali yang diberi kuasa.'],
 during:['The operator shares the screen from their office while the reviewer observes remotely without a login, system access or remote control.','কর্মী অফিস থেকে পর্দা দেখাবেন এবং পর্যালোচক লগইন, সিস্টেমে প্রবেশ বা দূরনিয়ন্ত্রণ ছাড়া দূর থেকে দেখবেন।','Pengendali berkongsi skrin dari pejabat sementara penyemak memerhati dari jauh tanpa log masuk, akses sistem atau kawalan jauh.'],
 safe:['Use a safe example and make no changes to live bookings or payments.','নিরাপদ উদাহরণ ব্যবহার করুন এবং আসল বুকিং বা পেমেন্টে কোনো পরিবর্তন করবেন না।','Gunakan contoh yang selamat dan jangan ubah tempahan atau bayaran sebenar.'],
 record:['Record only with approval and participant agreement, and keep recordings in restricted company storage.','অনুমোদন ও অংশগ্রহণকারীদের সম্মতি পেলে তবেই রেকর্ড করুন এবং কোম্পানির সীমিত প্রবেশাধিকারযুক্ত স্থানে রাখুন।','Rakam hanya dengan kelulusan dan persetujuan peserta, kemudian simpan rakaman dalam storan syarikat yang terhad.'],
 gap:['If a task happens outside the website or cannot be shown, document the manual steps or the unanswered question.','সাইটের বাইরে কাজ হলে বা দেখানো না গেলে হাতে করা ধাপ অথবা অমীমাংসিত প্রশ্ন লিখুন।','Jika tugas dibuat di luar laman atau tidak dapat ditunjukkan, catat langkah manual atau soalan yang belum terjawab.'],
 final:['Management will receive weekly findings and a final list of gaps, suggested changes, responsible roles and checks for completion.','ব্যবস্থাপনা প্রতি সপ্তাহে ফলাফল এবং শেষে ঘাটতি, প্রস্তাবিত পরিবর্তন, দায়িত্ব ও যাচাইয়ের তালিকা পাবে।','Pengurusan akan menerima dapatan mingguan serta senarai akhir jurang, cadangan perubahan, peranan bertanggungjawab dan semakan penyelesaian.'],
 start:['How to use this guide','নির্দেশিকা ব্যবহারের নিয়ম','Cara menggunakan panduan ini'],
 view:['Read the proposal, choose a date on the timeline or open a worksheet to practise.','প্রস্তাব পড়ুন, সময়সূচিতে তারিখ বাছুন অথবা অনুশীলনের জন্য কার্যপত্র খুলুন।','Baca cadangan, pilih tarikh pada garis masa atau buka lembaran kerja untuk latihan.'],
 together:['Choose Combined to keep the proposal beside the matching worksheet during a demonstration.','প্রদর্শনের সময় প্রস্তাব ও সংশ্লিষ্ট কার্যপত্র পাশাপাশি রাখতে সমন্বিত বাছুন।','Pilih Gabungan untuk melihat cadangan bersebelahan lembaran kerja yang sepadan semasa demonstrasi.'],
 warning:['Use fictional entries only on this public site and keep actual audit notes in an approved private record.','এই উন্মুক্ত সাইটে শুধু কাল্পনিক তথ্য দিন ও আসল নিরীক্ষার নোট অনুমোদিত ব্যক্তিগত নথিতে রাখুন।','Gunakan data rekaan sahaja di laman awam ini dan simpan nota audit sebenar dalam rekod sulit yang diluluskan.'],
 standards:['Review benchmarks','পর্যালোচনার মানদণ্ড','Penanda aras semakan'],
 bench:['Compare each demonstration with the agreed success criteria and the relevant supplier terms or internal procedure.','প্রতিটি প্রদর্শন সম্মত মাপকাঠি ও সংশ্লিষ্ট সরবরাহকারীর শর্ত বা অভ্যন্তরীণ প্রক্রিয়ার সঙ্গে মেলান।','Bandingkan setiap demonstrasi dengan kriteria kejayaan yang dipersetujui serta syarat pembekal atau prosedur dalaman yang berkaitan.'],
 decide:['Ask Finance to verify amounts independently and record any remaining uncertainty before recommending a change.','পরিবর্তন প্রস্তাবের আগে হিসাব বিভাগকে স্বতন্ত্রভাবে অঙ্ক যাচাই করতে বলুন ও বাকি অনিশ্চয়তা লিখুন।','Minta kewangan mengesahkan amaun secara bebas dan catat ketidakpastian sebelum mencadangkan perubahan.'],
 example:['Possible improvement in Artisan ERP','আর্টিসান ইআরপিতে সম্ভাব্য উন্নতি','Cadangan penambahbaikan dalam Artisan ERP'],
 demo:['Fictional example · Opens separately','কাল্পনিক উদাহরণ · আলাদা খুলবে','Contoh rekaan · Dibuka berasingan'],
 replay:['Replay a sample sale from the accepted quote to the ticket and payment evidence.','গৃহীত দর থেকে টিকিট ও পেমেন্টের প্রমাণ পর্যন্ত একটি নমুনা বিক্রি দেখুন।','Ikuti simulasi jualan daripada sebut harga yang diterima hingga tiket dan bukti bayaran.'],
 audit:['Check when a message or calendar update was sent and whether it reached the intended recipient.','বার্তা বা ক্যালেন্ডারের পরিবর্তন কখন পাঠানো হয়েছে এবং প্রাপক পেয়েছেন কি না দেখুন।','Semak masa mesej atau kemas kini kalendar dihantar dan sama ada penerima mendapatnya.'],
 pnr:['Compare the itinerary with the reservation before confirming what each passenger should receive.','প্রতিটি যাত্রীর পাওনা নিশ্চিত করার আগে বুকিংয়ের সঙ্গে সূচি মেলান।','Bandingkan jadual perjalanan dengan tempahan sebelum mengesahkan apa yang patut diterima setiap penumpang.'],
 calendar:['Put changes to departure times and transfers on the same trip calendar.','একই ভ্রমণ ক্যালেন্ডারে যাত্রার সময় ও যাতায়াতের পরিবর্তন রাখুন।','Paparkan perubahan waktu berlepas dan pengangkutan dalam kalendar perjalanan yang sama.'],
 money:['Compare the amount collected with the charges and supporting entries for one booking.','একটি বুকিংয়ের আদায় করা অর্থের সঙ্গে খরচ ও সংশ্লিষ্ট নথি মেলান।','Bandingkan kutipan dengan caj dan catatan sokongan bagi satu tempahan.'],
 guide:['Review how the sample separates booking, payment and delivery evidence before agreeing on changes.','পরিবর্তনে সম্মতির আগে নমুনায় বুকিং, পেমেন্ট ও নথি পৌঁছানোর প্রমাণ কীভাবে আলাদা রাখা হয় দেখুন।','Semak cara contoh membezakan bukti tempahan, bayaran dan penghantaran sebelum bersetuju dengan perubahan.'],
 logs:['Message and calendar log','বার্তা ও ক্যালেন্ডার ইতিহাস','Log mesej dan kalendar'],
 trip:['Passenger itinerary','যাত্রীর ভ্রমণসূচি','Jadual penumpang'],
 ledger:['Booking accounts','বুকিংয়ের হিসাব','Akaun tempahan'],
 reference:['Evidence guide','প্রমাণ নির্দেশিকা','Panduan bukti']
}
phrases.push(...Object.values(primer))

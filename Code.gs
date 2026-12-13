/**
 * Pravasolsavam 2027 – ONE sheet for the website and the Google Form.
 * Bound to the Google Sheet (Extensions > Apps Script). Two tabs are created automatically:
 *   All Entries    : MASTER LIST. One row per event entry, from BOTH the website and the Google Form.
 *   Registrations  : website only, one row per person (used for IDs and duplicate checks).
 * Google Form answers are copied into "All Entries" by onFormSubmit (set up once, see README)
 * and old responses by importFormResponses() (run once).
 */
var NOTIFY_EMAIL = "";                   // optional: email address to notify of each new website registration
var TZ = "Asia/Bahrain";
var AGE_DATE = new Date(2026, 11, 25);   // age is counted on 25 Dec 2026, same as the Google Form
var ALL_HEAD = ["Entry no","Source","Submitted (Bahrain)","Reg ID","Full name (as in CPR)","CPR number","Date of birth","Age on 25 Dec 2026","District","Mobile","Organisation","Guardian mobile","Event type","Event no","Event","Team name","Team size","Team members","Fee (BD)","Status","Fee paid","Notes","Key"];
var REG_HEAD = ["ID","Time (Bahrain)","Name","Mobile","District","Events","Fee (BD)"];

function sheet_(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(head);
    sh.getRange(1, 1, 1, head.length).setFontWeight("bold").setBackground("#f5c451");
    sh.setFrozenRows(1);
  }
  return sh;
}
function safe_(v) {                      // blocks spreadsheet formula injection
  v = (v === null || v === undefined) ? "" : String(v).trim().slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function ageOn_(d) {
  if (!(d instanceof Date) || isNaN(d)) return "";
  var a = AGE_DATE.getFullYear() - d.getFullYear();
  var m = d.getMonth() - AGE_DATE.getMonth();
  if (m > 0 || (m === 0 && d.getDate() > AGE_DATE.getDate())) a--;
  return a;
}
function nextNo_() {
  var props = PropertiesService.getScriptProperties();
  var n = Number(props.getProperty("entryNo") || 0) + 1;
  props.setProperty("entryNo", String(n));
  return n;
}
function addEntry_(o) {                  // appends one row to All Entries unless its Key already exists
  var all = sheet_("All Entries", ALL_HEAD);
  var last = all.getLastRow();
  if (o.key && last > 1) {
    var keys = all.getRange(2, ALL_HEAD.length, last - 1, 1).getValues();
    for (var i = 0; i < keys.length; i++) { if (keys[i][0] === o.key) return false; }
  }
  all.appendRow([nextNo_(), o.source, o.time, o.regId || "", safe_(o.name), safe_(o.cpr), o.dob || "", o.age,
    safe_(o.district), safe_(o.mobile), safe_(o.org), safe_(o.guardian), o.type || "", o.eno || "", safe_(o.event),
    safe_(o.team), o.tsize || "", safe_(o.members), o.fee === undefined ? "" : o.fee, "New", "", safe_(o.notes), o.key || ""]);
  return true;
}

/* ---------------- website ---------------- */
function doGet(e) {
  if (e && e.parameter && e.parameter.count) {
    return json_({ ok: true, count: Math.max(0, sheet_("All Entries", ALL_HEAD).getLastRow() - 1) });
  }
  return json_({ ok: true, msg: "Pravasolsavam registration endpoint is live" });
}
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var p = JSON.parse(e.postData.contents);
    if (!p || !p.name || !p.phone || !p.cpr || !p.district || !p.events || !p.events.length) {
      return json_({ ok: false, error: "missing fields" });
    }
    var reg = sheet_("Registrations", REG_HEAD);
    var evNames = p.events.map(function (x) { return x.n + ". " + x.name; }).join("; ");
    var phone = safe_(p.phone);

    var rows = reg.getLastRow() > 1 ? reg.getRange(2, 1, reg.getLastRow() - 1, 6).getValues() : [];
    for (var i = 0; i < rows.length; i++) {          // same person, same events: return the same ID
      if (String(rows[i][3]) === phone && String(rows[i][5]) === evNames) {
        return json_({ ok: true, id: rows[i][0], duplicate: true });
      }
    }
    var props = PropertiesService.getScriptProperties();
    var n = Number(props.getProperty("counter") || 0) + 1;
    props.setProperty("counter", String(n));
    var id = "PRV-" + ("0000" + n).slice(-4);
    var now = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd HH:mm:ss");
    reg.appendRow([id, now, safe_(p.name), phone, safe_(p.district), evNames, Number(p.fee) || 0]);

    p.events.forEach(function (x) {
      var t = x.team || {}, mem = t.members || [];
      addEntry_({ source: "Website", time: now, regId: id, name: p.name, cpr: p.cpr, dob: p.dob, age: Number(p.age) || "",
        district: p.district, mobile: phone, org: p.org, guardian: p.guardian, type: x.team ? "Group" : "Individual",
        eno: x.n, event: x.name, team: t.name, tsize: mem.length || "", members: mem.join(", "), fee: x.team ? 3 : 1 });
    });
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, "New Pravasolsavam registration " + id,
        p.name + " (" + p.district + ")\n" + evNames + "\nMobile: +" + p.phone + "\nFee: BD " + p.fee);
    }
    return json_({ ok: true, id: id });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------------- Google Form ---------------- */
// Finds each answer by its question title, so it keeps working if you reorder or add questions.
function formRow_(headers, values) {
  var o = { source: "Google Form", notes: [] }, used = {};
  function take(i) { used[i] = true; }
  for (var i = 1; i < headers.length; i++) {
    var h = String(headers[i]).toLowerCase(), v = values[i];
    if (v === "" || v === null || v === undefined) continue;
    if (/full name|^name/.test(h)) { o.name = v; take(i); }
    else if (/cpr number|^cpr/.test(h)) { o.cpr = v; take(i); }
    else if (/birth|dob/.test(h)) { o.dobRaw = v; take(i); }
    else if (/district/.test(h)) { o.district = v; take(i); }
    else if (/mobile|phone|whatsapp/.test(h)) { o.mobile = v; take(i); }
    else if (/event type/.test(h)) { o.type = v; take(i); }
    else if (/team name|group name|troupe/.test(h)) { o.team = v; take(i); }
    else if (/member/.test(h)) { o.members = String(v).replace(/\n+/g, ", "); take(i); }
    else if (/organi[sz]ation|association name/.test(h)) { o.org = v; take(i); }
    else if (/age confirmation|confirm/.test(h)) { take(i); }
    else if (/event|item|competition|programme|category/.test(h) && !o.event) { o.event = v; take(i); }
  }
  for (var j = 1; j < headers.length; j++) {            // anything not recognised goes to Notes
    var val = values[j];
    if (!used[j] && val !== "" && val !== null && val !== undefined) o.notes.push(headers[j] + ": " + val);
  }
  o.notes = o.notes.join(" | ");
  var ts = values[0];
  o.time = ts instanceof Date ? Utilities.formatDate(ts, TZ, "yyyy-MM-dd HH:mm:ss") : String(ts);
  var d = o.dobRaw instanceof Date ? o.dobRaw : new Date(o.dobRaw);
  if (d instanceof Date && !isNaN(d)) { o.dob = Utilities.formatDate(d, TZ, "yyyy-MM-dd"); o.age = ageOn_(d); }
  else { o.dob = o.dobRaw || ""; o.age = ""; }
  if (o.type && /group/i.test(o.type)) o.tsize = o.members ? o.members.split(",").length : "";
  o.fee = /group/i.test(o.type || "") ? 3 : 1;
  o.key = "FORM|" + o.time + "|" + String(o.mobile || "");
  return o;
}
// Run automatically for every new Google Form response (create the trigger once, see README).
function onFormSubmit(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var sh = e.range.getSheet();
    var headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    var values = sh.getRange(e.range.getRow(), 1, 1, headers.length).getValues()[0];
    addEntry_(formRow_(headers, values));
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
// Run ONCE by hand to copy the responses already received into All Entries. Safe to run again (no duplicates).
function importFormResponses() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), n = 0;
  ss.getSheets().forEach(function (sh) {
    if (!/^form responses/i.test(sh.getName()) || sh.getLastRow() < 2) return;
    var vals = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
    for (var r = 1; r < vals.length; r++) { if (addEntry_(formRow_(vals[0], vals[r]))) n++; }
  });
  Logger.log("Imported " + n + " form responses");
  return n;
}

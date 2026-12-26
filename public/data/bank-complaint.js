"use strict";

const byId = id => document.getElementById(id);
const form = byId("case");
const payments = byId("payments");
const draft = byId("draft");
const fields = name => form.elements.namedItem(name).value.trim();
const formatDate = value => value ? new Date(value + "T12:00:00").toLocaleDateString("en-GB", {dateStyle:"long"}) : "";
const pounds = pence => (pence / 100).toLocaleString("en-GB", {style:"currency", currency:"GBP"});
const pence = input => Math.round(Number(input.value) * 100);
const requests = {
  transfer: "Please assess my right to reimbursement under the bank transfer scam rules. Explain which payment system was used, when you notified the receiving bank and what it recovered. If you relied on a warning, please show me its exact wording and when I saw it.",
  unauthorised: "For any payments I’ve marked as unauthorised, please explain what you believe shows my consent. Please check your records and explain how you applied the refund deadline under the Payment Services Regulations 2017.",
  debit: "Please check whether you can raise a chargeback for my debit card purchase, confirm the deadline and tell me what evidence you need.",
  credit: "Please consider chargeback for my credit card purchase and confirm the deadline. Separately, please assess whether Section 75 of the Consumer Credit Act applies and explain your decision.",
  direct: "Please check the Direct Debit instruction and apply the Direct Debit Guarantee to any collection made in error. Please confirm what you have done to prevent a repeat.",
  other: "Please identify the payment method and explain what refund or recovery options apply."
};
const hints = {
  transfer:"Bank transfer reimbursement and efforts to recover the money",
  unauthorised:"Evidence of your consent and the refund deadline",
  debit:"Debit card chargeback and time limits",
  credit:"Credit card chargeback and Section 75",
  direct:"The Direct Debit Guarantee",
  other:"The payment method and options for getting your money back"
};
let previousLetter = "";

function listPayments() {
  return Array.from(payments.children, row => {
    const get = name => row.querySelector('[name="' + name + '"]');
    const paid = pence(get("paid"));
    const returned = pence(get("returned"));
    const kind = get("kind");
    get("returned").setCustomValidity(returned > paid ? "The refund can’t be more than the payment." : "");
    return { kind:kind.value, label:kind.selectedOptions[0].text, recipient:get("recipient").value.trim(), date:formatDate(get("date").value), paid, returned };
  });
}
function summary() {
  const rows = listPayments();
  const balance = rows.reduce((total, row) => total + row.paid - row.returned, 0);
  const kinds = [...new Set(rows.map(row => row.kind).filter(Boolean))];
  return { rows, balance, kinds };
}
function refresh() {
  const {rows, balance, kinds} = summary();
  byId("total").textContent = rows.some(r => r.returned > r.paid) ? "Check refunds" : pounds(balance);
  byId("approach").textContent = kinds.map(k => hints[k]).join(". ") || "Select a payment type to see what the letter will cover.";
  byId("feedback").textContent = "";
  if (previousLetter) {
    byId("status").textContent = "Your details changed. Update the letter before saving it.";
    byId("ready").querySelectorAll("button").forEach(b => b.disabled = true);
  }
}
function addPayment(focus) {
  payments.append(byId("payment").content.cloneNode(true));
  const added = payments.lastElementChild;
  added.querySelector("button").onclick = () => {
    added.remove();
    updateNumbers();
    refresh();
    byId("add").focus();
  };
  updateNumbers();
  refresh();
  if (focus) added.querySelector("select").focus();
}
function updateNumbers() {
  Array.from(payments.children).forEach((row,index) => {
    row.querySelector("legend").textContent = "Payment " + (index + 1);
    row.querySelector("button").hidden = payments.children.length === 1;
  });
}
function paymentLines(rows) {
  return rows.map((r,i) => [
    "Payment " + (i + 1), r.date, r.recipient, r.label || "", pounds(r.paid),
    r.returned ? pounds(r.returned) + " already refunded" : ""
  ].filter(Boolean).join(" · ")).join("\n");
}
function references() {
  return [
    fields("reference") && "Bank claim reference " + fields("reference"),
    fields("crn") && "Police Scotland crime reference " + fields("crn")
  ].filter(Boolean).join("\n");
}
function privateRecord() {
  const {rows, balance} = summary();
  return [
    "My private call record", [fields("customer"),fields("bank")].filter(Boolean).join(" · "),
    references(), fields("reported") && "First reported to the bank on " + formatDate(fields("reported")),
    paymentLines(rows.filter(r => r.paid || r.recipient || r.kind || r.date)), "Amount not refunded " + pounds(balance), fields("story"), fields("reply"),
    fields("notes"), fields("sent") && "Complaint sent on " + formatDate(fields("sent")),
    fields("complaintRef") && "Complaint reference " + fields("complaintRef"),
    fields("final") && "Final response dated " + formatDate(fields("final")),
    "You normally have six months from the date the bank sends its final response to contact the Financial Ombudsman Service on 0800 023 4567. It covers Scotland and is free to use. Free help in Scotland is on 0808 164 6000 (Advice Direct Scotland)."
  ].filter(Boolean).join("\n\n");
}
form.oninput = event => {
  if (!event.target.closest("section:last-of-type")) refresh();
};
form.onsubmit = event => {
  event.preventDefault();
  const {rows, balance, kinds} = summary();
  for (const el of form.querySelectorAll("[required]")) {
    if (!el.value.trim()) {
      el.focus();
      byId("feedback").textContent = "Complete the missing details first.";
      return;
    }
  }
  if (previousLetter && draft.value !== previousLetter && !confirm("Replace the changes you made in the letter with a new draft?")) return;
  const paragraphs = [
    "Formal complaint about my scam claim",
    new Date().toLocaleDateString("en-GB", {dateStyle:"long"}),
    "Dear " + fields("bank") + " complaints team,",
    references(),
    "I am making a formal complaint about how you handled the following payments. I first reported this to you on " + formatDate(fields("reported")) + ".",
    paymentLines(rows), fields("story"),
    "Your response so far\n" + fields("reply"),
    "Why I am complaining\n" + fields("reason"),
    fields("evidence") && "Evidence I can provide\n" + fields("evidence"),
    fields("impact") && "Other circumstances to consider\n" + fields("impact"),
    ...kinds.map(k => requests[k]),
    balance > 0 && "I am asking you to refund the outstanding " + pounds(balance) + " and correct any interest or charges caused by these payments.",
    "Please review my original report and any call recordings. Confirm the date you logged my complaint, the complaint reference and when I can expect your final response. Please explain your decision in writing, including the rules and evidence you relied on.",
    "I live in Scotland. If we can’t settle this, I will take it to the Financial Ombudsman Service and I reserve my right to raise a claim in the sheriff court.",
    "Yours faithfully,\n" + fields("customer")
  ];
  previousLetter = paragraphs.filter(Boolean).join("\n\n");
  draft.value = previousLetter;
  byId("instructions").textContent = "Check the dates, amounts and names before sending this to your bank.";
  byId("ready").hidden = false;
  byId("ready").querySelectorAll("button").forEach(b => b.disabled = false);
  byId("notes").hidden = true;
  byId("status").textContent = "";
  byId("build").textContent = "Update my letter";
  byId("previewTitle").focus();
  byId("result").scrollIntoView({block:"start"});
};
byId("add").onclick = () => addPayment(true);
byId("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(draft.value);
    byId("status").textContent = "Letter copied. Paste it into your bank’s secure message service.";
  } catch {
    draft.focus();
    draft.select();
    byId("status").textContent = "Your letter is selected. Choose Copy on your device.";
  }
};
function printDocument(text) {
  byId("sheet").textContent = text;
  window.print();
}
window.onbeforeprint = () => {
  if (!byId("sheet").textContent) {
    byId("sheet").textContent = previousLetter && !byId("print").disabled ? draft.value : "Create or update your bank letter before printing.";
  }
};
window.onafterprint = () => { byId("sheet").textContent = ""; };
function downloadDocument(name, text) {
  // RTF uses signed UTF-16 code units for characters outside ASCII.
  function escapeRtf(s) {
    return s.replace(/[\\{}]|[^ -~]/g, ch => {
      if (ch === "\n") return "\\line ";
      if ("\\{}".includes(ch)) return "\\" + ch;
      return "\\u" + ((ch.charCodeAt(0) << 16) >> 16) + "?";
    });
  }
  const paragraphs = text.split(/\n\n+/).map((part, i) =>
    "{\\pard\\sa200\\sl310\\slmult1 " + (i === 0 ? "\\b\\fs34\\cf1 " : "\\fs24 ") + escapeRtf(part) + "\\par}"
  );
  const content = "{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Arial;}}{\\colortbl;\\red7\\green41\\blue65;}\\paperw11907\\paperh16840\\margl1247\\margr1247\\margt1247\\margb1247\\f0\\uc1 " + paragraphs.join("") + "}";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], {type:"application/rtf"}));
  a.download = name + ".rtf";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
byId("print").onclick = () => printDocument(draft.value);
byId("save").onclick = () => downloadDocument("Bank complaint",draft.value);
function outputRecord(print) {
  for (const input of payments.querySelectorAll("input:invalid")) {
    if (!input.validity.valueMissing || input.validity.badInput) { input.reportValidity(); return; }
  }
  if (print) printDocument(privateRecord());
  else downloadDocument("Private call record", privateRecord());
}
byId("saveNotes").onclick = () => outputRecord(false);
byId("printNotes").onclick = () => outputRecord(true);
byId("clear").onclick = () => {
  if (!confirm("Clear all your payment details, notes and letter from this page?")) return;
  form.reset();
  payments.replaceChildren();
  draft.value = previousLetter = "";
  byId("sheet").textContent = "";
  byId("ready").hidden = true;
  byId("notes").hidden = false;
  byId("status").textContent = "";
  byId("build").textContent = "Create my letter";
  byId("instructions").textContent = "Enter your details to create a letter.";
  addPayment(true);
};
addPayment(false);

const SUPABASE_URL = "https://bxctpijinhlqiwymszkz.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_i1xMsgAhzFV84FLWxN_7eA_JZo4RGaK";
const supabaseClient = supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);
const clientForm = document.getElementById("clientForm");
const saveButton = document.getElementById("saveButton");
const message = document.getElementById("message");
clientForm.addEventListener("submit", saveClient);
async function saveClient(event) {
event.preventDefault();
const clientName =
document.getElementById("clientName").value.trim();
const email =
document.getElementById("email").value.trim();
const phone =
document.getElementById("phone").value.trim();
const company =
document.getElementById("company").value.trim();
const notes =
document.getElementById("notes").value.trim();
message.textContent = "";
saveButton.disabled = true;
saveButton.textContent = "Saving...";
const { error } = await supabaseClient
.from("clients")
.insert([
{
client_name: clientName,
email: email,
phone: phone,
company: company,
notes: notes || null
}
]);
if (error) {
console.error("Supabase insert error:", error);
message.textContent =
"Could not save client details. Please try again.";
saveButton.disabled = false;
saveButton.textContent = "Save Client";
return;
}
message.textContent =
"Client details saved successfully.";
clientForm.reset();
saveButton.disabled = false;
saveButton.textContent = "Save Client";
}
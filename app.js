const title = document.getElementById("title");
const message = document.getElementById("message");
const btnText = document.getElementById("btnText");
const btnColor = document.getElementById("btnColor");

const generateBtn = document.getElementById("generateBtn");
const exportBtn = document.getElementById("exportBtn");

const previewTitle = document.getElementById("previewTitle");
const previewMessage = document.getElementById("previewMessage");
const previewBtn = document.getElementById("previewBtn");

generateBtn.addEventListener("click", () => {

    previewTitle.textContent = title.value || "Your Email Title";
    previewMessage.textContent = message.value || "Your email content will appear here...";
    previewBtn.textContent = btnText.value || "Click Here";

    previewBtn.style.background = btnColor.value;

});

exportBtn.addEventListener("click", () => {

    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Email Template</title>
</head>
<body style="font-family:Arial; padding:20px; background:#f4f4f4;">

<div style="max-width:600px;margin:auto;background:#fff;padding:20px;border-radius:10px;">

    <h2 style="color:#111;">${title.value || ""}</h2>

    <p style="color:#444; line-height:1.6;">
        ${message.value || ""}
    </p>

    <a href="#" 
       style="display:inline-block;padding:12px 18px;background:${btnColor.value};color:#fff;text-decoration:none;border-radius:6px;">
       ${btnText.value || "Click Here"}
    </a>

</div>

</body>
</html>
    `;

    const blob = new Blob([html], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "email-template.html";
    link.click();

});
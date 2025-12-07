const generateBtn = document.getElementById("btn");
const clearBtn = document.getElementById("btn-clear");
const downloadBtn = document.getElementById("btn-download");
const input = document.getElementById("txtccode");
const barcode = document.getElementById("barcode");

// Generate barcode
generateBtn.addEventListener('click', function() {
    const value = input.value.trim();
    if(value) {
        JsBarcode("#barcode", value, {
            format: "CODE128",
            lineColor: "#2575fc",
            width: 2,
            height: 100,
            displayValue: true,
            fontSize: 18
        });
    } else {
        alert("Please enter a code to generate the barcode!");
    }
});

// Clear input and barcode
clearBtn.addEventListener('click', function() {
    input.value = "";
    barcode.innerHTML = "";
});

// Download barcode as PNG
downloadBtn.addEventListener('click', function() {
    const svgData = new XMLSerializer().serializeToString(barcode);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const svgBlob = new Blob([svgData], {type:"image/svg+xml;charset=utf-8"});
    const url = URL.createObjectURL(svgBlob);

    img.onload = function() {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const imgURI = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
        
        const link = document.createElement("a");
        link.download = "barcode.png";
        link.href = imgURI;
        link.click();
    };

    img.src = url;
});

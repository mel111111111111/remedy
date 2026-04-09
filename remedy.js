// Function for Button 1 (Daftar)
document.getElementById("button1").onclick = function() {
    var nama = document.getElementById("name").value.trim();
    var kelas = document.getElementById("grade").value.trim();
    
    var waktu = "";
    var radios = document.getElementsByName("timework");
    
    var cca = "";
    var checkboxes = document.getElementsByName("sports");

    // Validation
    if (nama === ""){
        nama = "(Nama harus diisi)";
    }
    if (kelas === ""){
        kelas = "(Kelas harus diisi)";
    }

    // Checkbox Loop
    for (var i = 0; i < checkboxes.length; i++){
        if (checkboxes[i].checked){
            cca = checkboxes[i].value;
            break;
        }
    }

    // Radio Loop
    for (var i = 0; i < radios.length; i++){
        if (radios[i].checked){
            waktu = radios[i].value;
            break;
        }
    }

    // Prepare Result
    var resultshow = "Nama: " + nama + "\nKelas: " + kelas + "\nExtrakurrikuler: " + cca + "\nJadwal: " + waktu;

    // Show the box and the text
    var displayBox = document.getElementById("result");
    displayBox.innerText = resultshow;
    displayBox.style.display = "block";
}

// Function for Button 2 (Reset)
document.getElementById("button2").onclick = function() {
    // Clear the message box
    var displayBox = document.getElementById("result");
    displayBox.innerText = "Form telah direset. Silakan isi ulang data pendaftaran.";
    displayBox.style.display = "block";

    // Clear Text Inputs
    document.getElementById("name").value = "";
    document.getElementById("grade").value = "";

    // Uncheck everything
    var cb = document.getElementsByName("sports");
    for (var i = 0; i < cb.length; i++) cb[i].checked = false;

    var rd = document.getElementsByName("timework");
    for (var i = 0; i < rd.length; i++) rd[i].checked = false;
}
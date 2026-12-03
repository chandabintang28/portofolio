// ===================================
// MENGAMBIL ELEMEN HTML
// ===================================

const profilePicture = document.getElementById("profile-picture");
const profilePhoto = document.getElementById("profile-photo");

const profilePhotoInput = document.getElementById(
    "profile-photo-input"
);

const resetProfilePhoto = document.getElementById(
    "reset-profile-photo"
);

const savedProfilePhotoKey = "chanda-bintang-profile-photo";


// ===================================
// MENAMPILKAN FOTO PROFIL
// ===================================

function showProfilePhoto(photoData) {
    profilePhoto.src = photoData;
    profilePicture.classList.add("has-photo");
}


// ===================================
// MEMUAT FOTO YANG TERSIMPAN
// ===================================

try {
    const savedProfilePhoto = localStorage.getItem(
        savedProfilePhotoKey
    );

    if (savedProfilePhoto) {
        showProfilePhoto(savedProfilePhoto);
    }

} catch (error) {
    console.error("Foto profil tidak dapat dimuat.");
}


// ===================================
// MENGGANTI FOTO PROFIL
// ===================================

profilePhotoInput.addEventListener("change", function () {

    const selectedFile = profilePhotoInput.files[0];

    if (!selectedFile) {
        return;
    }

    // Memastikan file yang dipilih adalah gambar
    if (!selectedFile.type.startsWith("image/")) {
        alert("Pilih file gambar untuk foto profil.");
        profilePhotoInput.value = "";
        return;
    }

    // Ukuran foto maksimal 3 MB
    if (selectedFile.size > 3 * 1024 * 1024) {
        alert("Ukuran foto maksimal 3 MB.");
        profilePhotoInput.value = "";
        return;
    }

    const reader = new FileReader();

    reader.addEventListener("load", function () {

        const newPhoto = new Image();

        newPhoto.addEventListener("load", function () {

            // Menampilkan foto baru
            showProfilePhoto(reader.result);

            // Menyimpan foto di browser
            try {
                localStorage.setItem(
                    savedProfilePhotoKey,
                    reader.result
                );

            } catch (error) {
                alert(
                    "Foto berhasil diganti, tetapi tidak dapat disimpan."
                );
            }

        });

        newPhoto.addEventListener("error", function () {
            alert("File tersebut tidak dapat dibuka sebagai gambar.");
        });

        newPhoto.src = reader.result;
    });

    reader.addEventListener("error", function () {
        alert("Foto gagal dibaca. Silakan coba file lain.");
    });

    reader.readAsDataURL(selectedFile);
});


// ===================================
// MENGEMBALIKAN IKON PROFIL
// ===================================

resetProfilePhoto.addEventListener("click", function () {

    profilePhoto.removeAttribute("src");

    profilePicture.classList.remove("has-photo");

    profilePhotoInput.value = "";

    try {
        localStorage.removeItem(savedProfilePhotoKey);

    } catch (error) {
        alert("Foto tersimpan di browser tidak dapat dihapus.");
    }
});
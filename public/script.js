
// Get HTML Elements

const fileInput = document.getElementById("file-input");
const browseBtn = document.getElementById("browse-btn");
const fileList = document.getElementById("file-list");
const searchInput = document.getElementById("search-input");
const uploadSection = document.querySelector(".upload-section");


// Store Uploaded Files

let uploadedFiles = [];

let selectedCategory = "all";


// Browse Files Button

browseBtn.addEventListener("click", function() {
    fileInput.click();
});


// File Selection

fileInput.addEventListener("change", function() {

    const files = fileInput.files;

    addFiles(files);

    fileInput.value = "";

});


// Add Files

function addFiles(files) {

    for (let i = 0; i < files.length; i++) {

        const file = files[i];

        const fileData = {
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            type: getFileCategory(file),
            file: file,
            date: new Date()
        };

        uploadedFiles.push(fileData);

    }

    displayFiles();
    updateStatistics();

}


// Identify File Category

function getFileCategory(file) {

    const type = file.type;

    if (type.startsWith("image/")) {
        return "image";
    }

    if (type.startsWith("video/")) {
        return "video";
    }

    if (
        type.startsWith("application/pdf") ||
        type.startsWith("text/") ||
        type.includes("word") ||
        type.includes("excel") ||
        type.includes("powerpoint")
    ) {
        return "document";
    }

    return "other";

}


// Format File Size

function formatFileSize(size) {

    if (size < 1024) {
        return size + " B";
    }

    if (size < 1024 * 1024) {
        return (size / 1024).toFixed(2) + " KB";
    }

    return (size / (1024 * 1024)).toFixed(2) + " MB";

}


// Display Files

function displayFiles() {

    fileList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredFiles = uploadedFiles.filter(function(file) {

        const matchesSearch = file.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            file.type === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    if (filteredFiles.length === 0) {

        fileList.innerHTML = `
            <tr>
                <td colspan="5" class="empty-message">
                    No files found.
                </td>
            </tr>
        `;

        return;

    }


    filteredFiles.forEach(function(file) {

        const row = document.createElement("tr");

        const date = file.date.toLocaleDateString();

        row.innerHTML = `
            <td class="file-name">${escapeHTML(file.name)}</td>

            <td>${formatFileSize(file.size)}</td>

            <td>
                <span class="file-type">
                    ${file.type}
                </span>
            </td>

            <td>${date}</td>

            <td>
                <button
                    class="action-btn download-btn"
                    onclick="downloadFile('${file.id}')"
                    title="Download">
                    ↓
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteFile('${file.id}')"
                    title="Delete">
                    ×
                </button>
            </td>
        `;

        fileList.appendChild(row);

    });

}


// Prevent HTML Injection Through File Names

function escapeHTML(text) {

    return text.replace(/[&<>"']/g, function(char) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[char];

    });

}


// Download File

function downloadFile(id) {

    const selectedFile = uploadedFiles.find(function(file) {
        return file.id == id;
    });

    if (!selectedFile) {
        return;
    }

    const url = URL.createObjectURL(selectedFile.file);

    const link = document.createElement("a");

    link.href = url;
    link.download = selectedFile.name;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

}


// Delete File

function deleteFile(id) {

    const confirmDelete = confirm("Are you sure you want to delete this file?");

    if (!confirmDelete) {
        return;
    }

    uploadedFiles = uploadedFiles.filter(function(file) {
        return file.id != id;
    });

    displayFiles();
    updateStatistics();

}


// Update Statistics

function updateStatistics() {

    const totalFiles = uploadedFiles.length;

    const totalImages = uploadedFiles.filter(function(file) {
        return file.type === "image";
    }).length;

    const totalDocuments = uploadedFiles.filter(function(file) {
        return file.type === "document";
    }).length;

    const totalVideos = uploadedFiles.filter(function(file) {
        return file.type === "video";
    }).length;


    document.getElementById("total-files").innerText = totalFiles;

    document.getElementById("total-images").innerText = totalImages;

    document.getElementById("total-documents").innerText = totalDocuments;

    document.getElementById("total-videos").innerText = totalVideos;


    // Calculate Storage

    let totalSize = 0;

    uploadedFiles.forEach(function(file) {
        totalSize += file.size;
    });

    const totalMB = totalSize / (1024 * 1024);

    document.getElementById("storage-text").innerText =
        totalMB.toFixed(2) + " MB";


    // Demo Storage Limit: 100 MB

    let percentage = (totalSize / (100 * 1024 * 1024)) * 100;

    if (percentage > 100) {
        percentage = 100;
    }

    document.getElementById("storage-progress").style.width =
        percentage + "%";

}


// Search Files

searchInput.addEventListener("input", function() {

    displayFiles();

});


// Category Filter

const categoryLinks = document.querySelectorAll(".nav-link");

categoryLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        categoryLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        displayFiles();

    });

});


// Drag and Drop

uploadSection.addEventListener("dragover", function(event) {

    event.preventDefault();

    uploadSection.classList.add("drag-over");

});


uploadSection.addEventListener("dragleave", function(event) {

    event.preventDefault();

    uploadSection.classList.remove("drag-over");

});


uploadSection.addEventListener("drop", function(event) {

    event.preventDefault();

    uploadSection.classList.remove("drag-over");

    const files = event.dataTransfer.files;

    addFiles(files);

});


// Initial Display

displayFiles();
updateStatistics();

console.log("LocalDrop Frontend is Ready!");


// ======================================
// ARTISANCONNECT - JAVASCRIPT
// ======================================


// LOAD SAVED DATA

let artisan = JSON.parse(
    localStorage.getItem("artisan")
) || null;

let products = JSON.parse(
    localStorage.getItem("products")
) || [];


// ======================================
// 1. ARTISAN REGISTRATION
// ======================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const savedName = document.getElementById("artisanName");
    const savedBusiness = document.getElementById("businessName");
    const savedLocation = document.getElementById("location");
    const savedLanguage = document.getElementById("language");

    if (artisan) {
        savedName.value = artisan.name;
        savedBusiness.value = artisan.business;
        savedLocation.value = artisan.location;
        savedLanguage.value = artisan.language;
    }

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        artisan = {
            name: savedName.value.trim(),
            business: savedBusiness.value.trim(),
            location: savedLocation.value.trim(),
            language: savedLanguage.value
        };

        localStorage.setItem(
            "artisan",
            JSON.stringify(artisan)
        );

        document.getElementById("registerMessage").textContent =
            "Registration successful! Welcome to ArtisanConnect.";

        window.location.href = "dashboard.html";

    });
}


// ======================================
// 2. DASHBOARD
// ======================================

const welcomeName = document.getElementById("welcomeName");

if (welcomeName) {

    welcomeName.textContent =
        artisan ? artisan.name : "Artisan";

    document.getElementById("productCount").textContent =
        products.length;

}


// ======================================
// 3. PRODUCT IMAGE PREVIEW
// ======================================

let imageData = "";

const imageInput = document.getElementById("productImage");

if (imageInput) {

    imageInput.addEventListener("change", function() {

        const file = this.files[0];

        const preview = document.getElementById("imagePreview");

        imageData = "";

        preview.style.display = "none";

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            this.value = "";
            return;
        }

        if (file.size > 1024 * 1024) {
            alert("Please choose an image smaller than 1 MB.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {

            imageData = event.target.result;

            preview.src = imageData;
            preview.style.display = "block";

        };

        reader.readAsDataURL(file);

    });

}


// ======================================
// 4. BASIC DESCRIPTION GENERATOR
// ======================================

const generateButton = document.getElementById("generateButton");

if (generateButton) {

    generateButton.addEventListener("click", function() {

        const name = document.getElementById("productName").value.trim();

        const category = document.getElementById("category").value;

        const description = document.getElementById("description");

        if (name === "") {
            alert("Please enter the product name first.");
            return;
        }

        description.value =
            "Discover this beautiful " + name +
            ", carefully crafted by skilled artisans. " +
            "This handmade product belongs to the " +
            category +
            " category and reflects traditional craftsmanship and creativity.";

    });

}


// ======================================
// 5. VOICE INPUT
// ======================================

const voiceButton = document.getElementById("voiceButton");

if (voiceButton) {

    voiceButton.addEventListener("click", function() {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            alert("Voice recognition is not supported in this browser. Try a supported browser.");

            return;

        }

        const recognition = new SpeechRecognition();

        const languageCodes = {
            English: "en-IN",
            Tamil: "ta-IN",
            Hindi: "hi-IN",
            Telugu: "te-IN",
            Malayalam: "ml-IN"
        };

        recognition.lang =
            languageCodes[artisan?.language || "English"];

        recognition.interimResults = false;

        recognition.onstart = function() {

            document.getElementById("productMessage").textContent =
                "Listening... Please speak now.";

        };

        recognition.onresult = function(event) {

            const spokenText =
                event.results[0][0].transcript;

            const description =
                document.getElementById("description");

            description.value +=
                (description.value ? " " : "") + spokenText;

            document.getElementById("productMessage").textContent =
                "Voice input added successfully.";

        };

        recognition.onerror = function() {

            document.getElementById("productMessage").textContent =
                "Voice input could not be completed. Please try again.";

        };

        recognition.start();

    });

}


// ======================================
// 6. ADD PRODUCT
// ======================================

const productForm = document.getElementById("productForm");

if (productForm) {

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!imageData) {

            alert("Please upload a product image.");

            return;

        }

        const product = {

            id: Date.now(),

            name: document.getElementById("productName").value.trim(),

            category: document.getElementById("category").value,

            price: document.getElementById("price").value,

            description: document.getElementById("description").value.trim(),

            image: imageData

        };

        products.push(product);

        try {

            localStorage.setItem(
                "products",
                JSON.stringify(products)
            );

        } catch (error) {

            products.pop();

            alert("Browser storage is full. Please use a smaller image or remove some products.");

            return;

        }

        alert("Product added successfully!");

        window.location.href = "catalog.html";

    });

}


// ======================================
// 7. DISPLAY PRODUCTS
// ======================================

function displayProducts() {

    const catalog =
        document.getElementById("productList");

    const marketplace =
        document.getElementById("marketplaceList");

    if (!catalog && !marketplace) return;

    if (catalog) catalog.innerHTML = "";

    if (marketplace) marketplace.innerHTML = "";

    if (products.length === 0) {

        if (catalog) {
            catalog.textContent = "No products added yet.";
        }

        if (marketplace) {
            marketplace.textContent = "No products available yet.";
        }

        return;

    }

    products.forEach(function(product) {

        // CREATE PRODUCT CARD

        const card = document.createElement("div");

        card.className = "product-card";

        const img = document.createElement("img");

        img.src = product.image;
        img.alt = product.name;

        const info = document.createElement("div");

        info.className = "product-info";

        const title = document.createElement("h3");

        title.textContent = product.name;

        const category = document.createElement("p");

        category.textContent = product.category;

        const price = document.createElement("p");

        price.className = "product-price";

        price.textContent = "₹" + product.price;

        const description = document.createElement("p");

        description.textContent = product.description;

        info.append(
            title,
            category,
            price,
            description
        );

        card.append(img, info);


        // DISPLAY IN MY CATALOG

        if (catalog) {

            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-btn";

            deleteButton.textContent = "Delete Product";

            deleteButton.addEventListener("click", function() {

                deleteProduct(product.id);

            });

            info.appendChild(deleteButton);

            catalog.appendChild(card);

        }


        // DISPLAY IN MARKETPLACE

        if (marketplace) {

            const marketCard = card.cloneNode(true);

            marketplace.appendChild(marketCard);

        }

    });

}


// ======================================
// 8. DELETE PRODUCT
// ======================================

function deleteProduct(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    products = products.filter(function(product) {

        return product.id !== id;

    });

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

    displayProducts();

}


// ======================================
// 9. INITIALIZE PRODUCT DISPLAY
// ======================================

displayProducts();

// Create the map
const map = L.map("map").setView([22.5937, 78.9629], 5);

// Add map tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Store markers here
let markers = [];

// Function to display institutions
function showInstitutions(institutions) {

    // Remove old markers
    markers.forEach(marker => map.removeLayer(marker));

    markers = [];

    institutions.forEach(institution => {

        const marker = L.circleMarker(
            [institution.latitude, institution.longitude],
            {
                radius: 8,
                color: "green",
                fillColor: "green",
                fillOpacity: 0.8
            }
        ).addTo(map);

        marker.bindTooltip(institution.name);

        marker.on("click", () => {
            window.open(institution.website, "_blank");
        });

        markers.push(marker);

    });

}

// Read JSON
fetch("data/institutions.json")
.then(response => response.json())
.then(data => {

    // Initially show everything
    showInstitutions(data);

    // Dropdown
    const dropdown = document.getElementById("organisation");

    dropdown.addEventListener("change", function () {

        const selected = this.value;

        if (selected === "") {

            showInstitutions(data);

            return;

        }

        const filtered = data.filter(function(institution){

            return institution.organisation === selected;

        });

        showInstitutions(filtered);

    });

});
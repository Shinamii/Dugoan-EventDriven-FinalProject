// Click any empty image box to add your own picture.
var boxes = document.querySelectorAll('.placeholder');
var picker = document.createElement('input');
picker.type = 'file';
picker.accept = 'image/*';
var chosenBox = null;

boxes.forEach(function (box) {
  box.addEventListener('click', function () {
    chosenBox = box;
    picker.click();
  });
});

picker.addEventListener('change', function () {
  var file = picker.files[0];
  if (!file || !chosenBox) return;
  var reader = new FileReader();
  reader.onload = function () {
    chosenBox.innerHTML = '<img src="' + reader.result + '" alt="">';
    picker.value = '';
  };
  reader.readAsDataURL(file);
});

var mapElement = document.getElementById('experience-map');
if (mapElement) {
  var statusElement = document.getElementById('map-status');
  var searchForm = document.getElementById('place-search');
  var searchInput = document.getElementById('place-search-input');
  var places = [
    { name: 'Northern Bukidnon State College', latitude: 8.359620, longitude: 124.868080 },
    { name: 'Jollibee Manolo Fortich', latitude: 8.3673813, longitude: 124.8653005 },
    { name: 'Manolo Fortich Police Station', latitude: 8.36954, longitude: 124.86806 },
    { name: 'Manolo Fortich Fire Station', latitude: 8.36935, longitude: 124.86795 },
    { name: 'Our Lady of the Immaculate Conception Church (Manolo Fortich Parish Church)', latitude: 8.36833, longitude: 124.86556 },
    { name: 'Manolo Fortich Municipal Hall', latitude: 8.371730, longitude: 124.856430 },
    { name: 'Pizzakid Manolo Fortich', latitude: 8.357463, longitude: 124.865266 },
    { name: 'Del Monte Golf Course', latitude: 8.377820, longitude: 124.837210 },
    { name: 'Manolo Fortich Centennial Plaza', latitude: 8.367500, longitude: 124.865600 },
    { name: 'My Home', latitude: 8.348083, longitude: 124.820861 },
    { name: 'Damilag Barangay Hall', latitude: 8.352538, longitude: 124.812672 },
    { name: 'DEARBC Homes', latitude: 8.348830, longitude: 124.811070 },
    { name: 'Pine Coop Store', latitude: 8.322544, longitude: 124.810063 }
  ];

  if (!window.L) {
    statusElement.textContent = 'The map could not load. Check your internet connection and refresh the page.';
    console.error('Leaflet did not load; the Experience map cannot be initialized.');
  } else {
    var map = L.map(mapElement, { scrollWheelZoom: false });
    var markers = [];
    var placeOptions = document.createDocumentFragment();

    L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Tiles: <a href="https://www.openstreetmap.de/">OpenStreetMap.de</a>'
    }).addTo(map);

    places.forEach(function (place) {
      var option = document.createElement('option');
      option.value = place.name;
      option.textContent = place.name;
      placeOptions.appendChild(option);

      var marker = L.marker([place.latitude, place.longitude])
        .addTo(map)
        .bindPopup('<strong>' + place.name + '</strong>');
      marker.on('click', function () {
        searchInput.value = place.name;
        map.flyTo([place.latitude, place.longitude], 17);
        statusElement.textContent = 'Showing ' + place.name + '.';
      });
      markers.push({ place: place, marker: marker });
    });

    searchInput.appendChild(placeOptions);
    map.fitBounds(markers.map(function (entry) {
      return [entry.place.latitude, entry.place.longitude];
    }), { padding: [28, 28] });
    statusElement.textContent = places.length + ' places on the map.';

    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var query = searchInput.value.trim().toLocaleLowerCase();
      if (!query) {
        statusElement.textContent = 'Choose a pinned location from the dropdown.';
        searchInput.focus();
        return;
      }

      var result = markers.find(function (entry) {
        return entry.place.name.toLocaleLowerCase() === query;
      }) || markers.find(function (entry) {
        return entry.place.name.toLocaleLowerCase().indexOf(query) !== -1;
      });

      if (!result) {
        statusElement.textContent = 'No matching place found. Try a place name from the suggestions.';
        return;
      }

      map.flyTo([result.place.latitude, result.place.longitude], 17);
      result.marker.openPopup();
      statusElement.textContent = 'Showing ' + result.place.name + '.';
    });
  }
}

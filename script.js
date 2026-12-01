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

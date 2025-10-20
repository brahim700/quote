var elementInHtml = document.getElementById("qoutes");

var friQoute = "“You only live once, but if you do it right, once is enough.” ― Mae West";
var secQoute = "“If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.” ― J.K. Rowling";
var thirQoute = "“If you tell the truth, you don't have to remember anything.” ― Mark Twain";
var fouQoute = "“A friend is someone who knows all about you and still loves you.” ― Elbert Hubbard";
var fivQoute = "“Always forgive your enemies; nothing annoys them so much.” ― Oscar Wilde";
var sixQoute = "“Be yourself; everyone else is already taken.” ― Oscar Wilde";

var arr = [friQoute, secQoute, thirQoute, fouQoute, fivQoute, sixQoute];
var index = -1;

function getIndex() {
  var indexArr;
  do {
    indexArr = Math.floor(Math.random() * arr.length);
  } while (indexArr === index);
  index = indexArr;
  return arr[indexArr];
}

function display() {
 ;
  elementInHtml.innerHTML = `<p class="fs-1">${ getIndex()}</p>`;
}

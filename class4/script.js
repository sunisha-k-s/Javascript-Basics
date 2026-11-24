//DOM
//Document Object Model
//Tree of nodes/elemnts created by the browser
//javascript can be used to read/write/manipulate to the DOM
//object oriented presentation
//DOM manipulation in js
//1)DOM Access the Elements---->console.log----->
//**Using an element by th id
//**ClassNAme
//**tagName
//**custom CSS selector(query selector)
var head1=document.getElementById('head1');
head1.style.color='red';
head1.style.backgroundColor='lightblue';
//head1.innerText='Heading changed......!'
head1.textContent='Heading changed......!'

let group=document.getElementById('grp1');
group.innerHTML=`<p>I am a paragraph</p>`;

let photo=document.getElementById('photo');
photo.innerHTML=`<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6vHEZ8eAjgpByChdJ1rTfiJGwmwV_4Z4ka8hQIQlMJo38I-mBkoN0R5Y&s=10">`

var child=document.getElementsByClassName('lichild');
console.log(child);

child[0].textContent='grape';
child[2].style.backgroundColor='yellow';


var par=document.getElementsByTagName('p');
par[1].style.fontFamily='calibri';
par[2].style.backgroundColor='green';

var query1=document.querySelector('input[type=date]');
query1.style.backgroundColor='lightgreen';

var query1=document.querySelector('.lichild');
query1.style.backgroundColor='brown'
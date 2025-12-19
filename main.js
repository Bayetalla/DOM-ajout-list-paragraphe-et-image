const elementdiv1 = document.getElementsByClassName("div1")[0];
const elementdiv10 = document.getElementsByClassName("div1")[1];
const elementdivcenter = document.getElementById("div-center");

const list1 = document.createElement("li");
list1.textContent = "liste 1";
elementdiv1.appendChild(list1);

const list2 = document.createElement("li");
list2.textContent = "liste 2";
elementdiv1.appendChild(list2);

const p1 = document.createElement("p");
p1.textContent = "paragraphe 1";
p1.style.color = "red";
elementdivcenter.appendChild(p1);

const p2 = document.createElement("p");
p2.textContent = "paragraphe 2";
p2.style.color = "blue";
elementdivcenter.appendChild(p2);

const p3 = document.createElement("p");
p3.textContent = "paragraphe 3";
p3.style.color = "green";
elementdivcenter.appendChild(p3);

const p4 = document.createElement("p");
p4.textContent = "paragraphe 4";
p4.style.color = "yellow";
elementdivcenter.appendChild(p4);

const image1 = document.createElement("img");
image1.src = "images/image1.jpg";
image1.alt = "image 1";
image1.style.width = "300px";
image1.style.height = "300px";
elementdiv10.appendChild(image1);

const image2 = document.createElement("img");
image2.src = "images/image2.jpg";
image2.alt = "image 2";
image2.style.width = "300px";
image2.style.height = "300px";

elementdiv10.appendChild(image2);

const image3 = document.createElement("img");
image3.src = "images/image3.jpg";
image3.alt = "image 3";
image3.style.width = "300px";
image3.style.height = "300px";

elementdiv10.appendChild(image3);

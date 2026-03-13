// =================
// JavaScript demo
// =================

// Thông báo khi tìm kiếm

const search = document.querySelector(".search input");

search.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        alert("Bạn tìm: " + search.value);

    }

});
/* ============================= */
/* ===== cm truyện ===== */
/* ============================= */
function addComment(){
let name=document.getElementById("nameInput").value;
let text=document.getElementById("commentInput").value;

if(name==""||text=="") return;

let comment=document.createElement("div");
comment.className="comment";

comment.innerHTML=`
<div class="comment-name">${name}</div>
<div class="comment-text">${text}</div>
`;

document.getElementById("commentList").prepend(comment);

document.getElementById("commentInput").value="";
};
// popup chương
let listBtn = document.getElementById("listBtn");
let chapterList = document.getElementById("chapterList");

if(listBtn && chapterList){

listBtn.onclick = function(){

if(chapterList.style.display === "block"){

chapterList.style.display = "none";

}else{

chapterList.style.display = "block";

}

};

}

// ============================
// LẤY FILE HIỆN TẠI
// ============================

let path = window.location.pathname.split("/").pop();

// ví dụ: chapter2botruyen2.html
let match = path.match(/(chapter\d+botruyen)(\d+)\.html/);

let baseName = "";
let currentChapter = 1;

if(match){
baseName = match[1];
currentChapter = parseInt(match[2]);
}


// ============================
// SỐ CHƯƠNG TỪNG TRUYỆN
// ============================

let totalChapters = 0;

switch(baseName){

case "chapter1botruyen":
totalChapters = 2;   // Sắp Xuất Ngũ
break;

case "chapter2botruyen":
totalChapters = 2;   // Friendzone
break;

case "chapter3botruyen":
totalChapters = 2;   // Dandadan
break;

case "chapter4botruyen":
totalChapters = 2;   // Bậc Thầy Thiết Kế Điền Trang
break;

case "chapter5botruyen":
totalChapters = 2;   // Vùng Đất Sương Mù
break;
}


// ============================
// NÚT CHƯƠNG TRƯỚC
// ============================

let prevBtn = document.getElementById("prevBtn");

if(prevBtn){
prevBtn.onclick = function(){

if(currentChapter > 1){

window.location.href = baseName + (currentChapter - 1) + ".html";

}

};
}


// ============================
// NÚT CHƯƠNG SAU
// ============================

let nextBtn = document.getElementById("nextBtn");

if(nextBtn){
nextBtn.onclick = function(){

if(currentChapter < totalChapters){

window.location.href = baseName + (currentChapter + 1) + ".html";

}

};
}


// ============================
// CHUYỂN CHƯƠNG BẰNG PHÍM
// ============================

document.addEventListener("keydown", function(e){

if(e.key === "ArrowLeft"){

if(currentChapter > 1){

window.location.href = baseName + (currentChapter - 1) + ".html";

}

}

if(e.key === "ArrowRight"){

if(currentChapter < totalChapters){

window.location.href = baseName + (currentChapter + 1) + ".html";

}

}

});

// ===== LỌC THỂ LOẠI =====

const filterButtons = document.querySelectorAll(".dropdown-content a");
const mangas = document.querySelectorAll(".manga-link");

filterButtons.forEach(btn => {

btn.addEventListener("click", function(e){

let genre = this.dataset.filter;

// nếu không phải trang index → chuyển về index
if(!window.location.pathname.includes("index.html")){
    window.location.href = "index.html?genre=" + genre;
    return;
}

e.preventDefault();

// lọc truyện
mangas.forEach(manga => {

let mangaGenres = manga.dataset.genre;

if(genre === "all" || mangaGenres.includes(genre)){
manga.style.display = "block";
}else{
manga.style.display = "none";
}

});

});

});

const container = document.getElementById("chapterImages");

if(container){

const manga = container.dataset.manga;
const chapter = container.dataset.chapter;
const pages = container.dataset.pages;

for(let i = 1; i <= pages; i++){

const img = document.createElement("img");

img.src = `./manga/${manga}/${chapter}/${i}.jpg`;

container.appendChild(img);

}

}
// ============================
// TÌM TRUYỆN
// ============================

const searchInput = document.getElementById("searchInput");
const manga = document.querySelectorAll(".manga-link");

if(searchInput){

searchInput.addEventListener("keyup", function(){

let keyword = searchInput.value.toLowerCase();

mangas.forEach(function(manga){

let title = manga.querySelector(".manga-title").textContent.toLowerCase();

if(title.includes(keyword)){
manga.style.display = "block";
}else{
manga.style.display = "none";
}

});

});

}
const searchInpu = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("focus", function () {
        if (!window.location.pathname.includes("index.html")) {
            window.location.href = "index.html";
        }
    });
}
const genreSelect = document.getElementById("genreSelect");

if (genreSelect) {
    genreSelect.addEventListener("change", function () {

        let genre = genreSelect.value;

        window.location.href = "index.html?genre=" + genre;

    });
}
const filterButton = document.querySelectorAll(".dropdown-content a");
const mang = document.querySelectorAll(".manga-link");

filterButtons.forEach(btn => {

btn.addEventListener("click", function(e){

let genre = this.dataset.filter;

// nếu không phải trang index → chuyển về index
if(!window.location.pathname.includes("index.html")){
    window.location.href = "index.html?genre=" + genre;
    return;
}

e.preventDefault();

// lọc truyện
mangas.forEach(manga => {

let mangaGenres = manga.dataset.genre;

if(genre === "all" || mangaGenres.includes(genre)){
manga.style.display = "block";
}else{
manga.style.display = "none";
}

});

});

});
/* ===== LOGIN REGISTER ===== */

function openLogin(){

closeAuth()

document.getElementById("loginBox").style.display="block"

}

function openRegister(){

closeAuth()

document.getElementById("registerBox").style.display="block"

}

function closeAuth(){

document.getElementById("loginBox").style.display="none"

document.getElementById("registerBox").style.display="none"

}


/* REGISTER */

function register(){

let user=document.getElementById("regUser").value
let pass=document.getElementById("regPass").value

if(user=="" || pass==""){

alert("Nhập đầy đủ thông tin")
return

}

localStorage.setItem("user_"+user,pass)

alert("Đăng ký thành công")

closeAuth()

}


/* LOGIN */

function login(){

let user=document.getElementById("loginUser").value
let pass=document.getElementById("loginPass").value

let saved=localStorage.getItem("user_"+user)

if(saved==pass){

localStorage.setItem("loggedUser",user)

alert("Đăng nhập thành công")

showUser()

closeAuth()

}else{

alert("Sai tài khoản hoặc mật khẩu")

}

}


/* HIỆN USER */

function showUser(){

let user=localStorage.getItem("loggedUser")

if(user){

document.getElementById("menuAccount").innerHTML=
`👤 ${user} | <a href="#" onclick="logout()">Đăng xuất</a>`

}

}

function logout(){

localStorage.removeItem("loggedUser")

location.reload()

}

showUser()
// ===== THEO DÕI TRUYỆN =====

function followManga(title,img,link){

let follows = JSON.parse(localStorage.getItem("followList")) || []

let exists = follows.find(m => m.title === title)

if(!exists){

follows.push({
title:title,
img:img,
link:link
})

localStorage.setItem("followList",JSON.stringify(follows))

alert("Đã theo dõi truyện")

}else{

alert("Truyện đã được theo dõi")

}

} 
function saveHistory(title, img, link){

let history = JSON.parse(localStorage.getItem("comicHistory")) || [];

let comic = {
title: title,
img: img,
link: link
};

history = history.filter(item => item.title !== title);

history.unshift(comic);

history = history.slice(0, 20);

localStorage.setItem("comicHistory", JSON.stringify(history));

}
function toggleMenu(){
    document.querySelector(".menu").classList.toggle("show");
    }

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
    menu.classList.toggle("show");
});
function toggleSearch(){
    const search = document.querySelector(".search");
    search.classList.toggle("show");
}
const searchBox = document.querySelector(".search-box");
const searchBtn = document.getElementById("searchBtn");

searchBtn.onclick = function(){
searchBox.classList.toggle("active");
}
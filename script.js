const photos = [
  ["janvi-photo-01.jpeg","A beautiful memory"],["janvi-photo-02.jpeg","A little traditional charm"],
  ["janvi-photo-03.jpeg","A favourite portrait"],["janvi-photo-04.jpeg","A moment of gratitude"],
  ["janvi-photo-05.jpeg","A simple, lovely moment"],["janvi-photo-06.jpeg","Everyday memories"],
  ["janvi-photo-07.jpeg","A bright little moment"],["janvi-photo-08.jpeg","Festive memories"],
  ["janvi-photo-09.jpeg","A special day"],["janvi-photo-10.jpeg","A memory to keep"],
  ["janvi-photo-11.jpeg","A little photo diary"],["janvi-photo-12.jpeg","Golden moments"],
  ["janvi-photo-13.jpeg","A day to remember"],["janvi-photo-14.jpeg","A favourite look"],
  ["janvi-photo-15.jpeg","With love"]
];
const gallery = document.getElementById("galleryGrid");
photos.slice(0, 6).forEach(([src, caption], index) => {
  const item = document.createElement("button");
  item.className = "gallery-item";
  item.type = "button";
  item.innerHTML = `<img src="images/${src}" alt="${caption}" loading="lazy"><span>${String(index+1).padStart(2,"0")} &nbsp; / &nbsp; ${caption}</span>`;
  item.addEventListener("click", () => openLightbox(`images/${src}`, caption));
  gallery.appendChild(item);
});
const lightbox = document.getElementById("lightbox");
function openLightbox(src, caption) {
  document.getElementById("lightboxImage").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
}
document.getElementById("closeLightbox").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));

const form=document.getElementById("postForm");
const blogGrid=document.getElementById("blogGrid");
function renderSavedPosts(){
  let posts=[];
  try{posts=JSON.parse(localStorage.getItem("janvisWorldPosts")||"[]")}catch(e){}
  posts.forEach((post,i)=>{
    const card=document.createElement("article");card.className="blog-card";
    const number=document.createElement("div");number.className="blog-number";number.textContent=`NEW NOTE / ${String(i+1).padStart(2,"0")}`;
    const title=document.createElement("h3");title.textContent=post.title;
    const body=document.createElement("p");body.textContent=post.body;
    const tag=document.createElement("span");tag.className="read-time";tag.textContent=post.date;
    card.append(number,title,body,tag);blogGrid.prepend(card);
  });
}
renderSavedPosts();
form.addEventListener("submit",e=>{
  e.preventDefault();
  const title=document.getElementById("postTitle").value.trim();
  const body=document.getElementById("postText").value.trim();
  if(!title||!body)return;
  let posts=[];try{posts=JSON.parse(localStorage.getItem("janvisWorldPosts")||"[]")}catch(e){}
  posts.unshift({title,body,date:new Date().toLocaleDateString()});
  localStorage.setItem("janvisWorldPosts",JSON.stringify(posts.slice(0,20)));
  form.reset();
  blogGrid.querySelectorAll(".user-post").forEach(el=>el.remove());
  const card=document.createElement("article");card.className="blog-card user-post";
  const n=document.createElement("div");n.className="blog-number";n.textContent="NEW NOTE";
  const h=document.createElement("h3");h.textContent=title;
  const p=document.createElement("p");p.textContent=body;
  const t=document.createElement("span");t.className="read-time";t.textContent=new Date().toLocaleDateString();
  card.append(n,h,p,t);blogGrid.prepend(card);
  alert("Your note is saved in this browser.");
});
// Memory Library: a second browsable view of the photo collection.
const libraryGrid = document.getElementById("libraryGrid");
if (libraryGrid) {
  photos.forEach(([src, caption], index) => {
    const item = document.createElement("button");
    item.className = "gallery-item";
    item.type = "button";
    item.innerHTML = `<img src="images/${src}" alt="${caption}" loading="lazy"><span>${String(index+1).padStart(2,"0")} &nbsp; / &nbsp; ${caption}</span>`;
    item.addEventListener("click", () => openLightbox(`images/${src}`, caption));
    libraryGrid.appendChild(item);
  });
  document.getElementById("photoCount").textContent = `${photos.length} MEMORIES`;
}

// Friends' wishes are stored locally in this browser, not shared across the public website.
const wishForm = document.getElementById("wishForm");
const wishList = document.getElementById("wishList");
function renderWishes() {
  let wishes = [];
  try { wishes = JSON.parse(localStorage.getItem("janvisWorldWishes") || "[]"); } catch(e) {}
  wishList.innerHTML = "";
  wishes.slice(0, 6).forEach(wish => {
    const card = document.createElement("article");
    card.className = "wish-note";
    const name = document.createElement("strong"); name.textContent = wish.name;
    const message = document.createElement("p"); message.textContent = wish.message;
    card.append(name, message); wishList.appendChild(card);
  });
}
if (wishForm) {
  renderWishes();
  wishForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("wishName").value.trim();
    const message = document.getElementById("wishMessage").value.trim();
    if (!name || !message) return;
    let wishes = [];
    try { wishes = JSON.parse(localStorage.getItem("janvisWorldWishes") || "[]"); } catch(e) {}
    wishes.unshift({name, message});
    localStorage.setItem("janvisWorldWishes", JSON.stringify(wishes.slice(0, 20)));
    wishForm.reset(); renderWishes();
    alert("Wish saved in this browser.");
  });
}

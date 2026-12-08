const PRODUCTS=[{"id": "serum", "name": "Hydra Glow Serum", "category": "Skincare", "price": 24.99, "desc": "Lightweight daily serum concept for a fresh, hydrated-looking routine.", "image": "assets/products/serum.svg"}, {"id": "cream", "name": "Daily Moisture Cream", "category": "Skincare", "price": 21.99, "desc": "Smooth face cream concept designed for an everyday moisturizing routine.", "image": "assets/products/cream.svg"}, {"id": "lip", "name": "Velvet Lip Color", "category": "Cosmetics", "price": 14.99, "desc": "Modern lip color concept with a polished beauty presentation.", "image": "assets/products/lip.svg"}, {"id": "palette", "name": "Soft Tone Palette", "category": "Cosmetics", "price": 29.99, "desc": "Versatile makeup palette concept for everyday looks and creative styling.", "image": "assets/products/palette.svg"}, {"id": "hair", "name": "Hair Repair Mask", "category": "Hair Care", "price": 26.99, "desc": "Nourishing hair care concept for a complete personal care collection.", "image": "assets/products/hair.svg"}, {"id": "body", "name": "Silky Body Lotion", "category": "Body Care", "price": 18.99, "desc": "Everyday body care concept with a clean and premium presentation.", "image": "assets/products/body.svg"}, {"id": "brush", "name": "Precision Brush Set", "category": "Accessories", "price": 31.99, "desc": "Beauty brush set concept for organized makeup application.", "image": "assets/products/brush.svg"}, {"id": "bag", "name": "Beauty Organizer Bag", "category": "Accessories", "price": 22.99, "desc": "Compact beauty organizer concept for essentials at home or while traveling.", "image": "assets/products/bag.svg"}];
let currentFilter="All",currentSort="featured";
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);

function render(){
  let list=PRODUCTS.filter(p=>currentFilter==="All"||p.category===currentFilter);
  if(currentSort==="low") list.sort((a,b)=>a.price-b.price);
  if(currentSort==="high") list.sort((a,b)=>b.price-a.price);
  if(currentSort==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
  $("productGrid").innerHTML=list.map(p=>`
  <article class="card">
    <img src="${p.image}" alt="${p.name}">
    <div class="card-body">
      <div class="card-top"><h3>${p.name}</h3><b>${money(p.price)}*</b></div>
      <div class="cat">${p.category}</div>
      <p>${p.desc}</p>
      <button class="view" data-id="${p.id}">View Product</button>
    </div>
  </article>`).join("");
}

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active"); currentFilter=btn.dataset.filter; render();
}));

$("sort").addEventListener("change",e=>{currentSort=e.target.value;render();});

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");
  if(!b) return;
  const p=PRODUCTS.find(x=>x.id===b.dataset.id);
  $("mimg").src=p.image; $("mimg").alt=p.name; $("mcat").textContent=p.category;
  $("mname").textContent=p.name; $("mprice").textContent=money(p.price)+"*"; $("mdesc").textContent=p.desc;
  $("modal").classList.add("open"); $("overlay").classList.add("show");
});

function closeModal(){$("modal").classList.remove("open");$("overlay").classList.remove("show");}
$("closeModal").onclick=closeModal; $("overlay").onclick=closeModal; $("mcontact").onclick=closeModal;
$("contactForm").onsubmit=e=>{e.preventDefault();alert("Demo inquiry submitted. Connect your official secure contact workflow before commercial use.");};
render();